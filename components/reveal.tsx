"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

// Only add an entrance to content arriving from below. There is no hidden
// "waiting" state, including during hydration, restored scroll or a fast jump.
export function ScrollReveals() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll('main [data-reveal]:not([data-reveal="sequence"] *)');
    const marquee = document.querySelector(".marquee");
    let delayedBatches = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    const observer = new IntersectionObserver((entries) => {
      // Sample only at crossings, not on every frame or wheel event.
      const now = performance.now();
      const y = window.scrollY;
      // Two late deliveries during scrolling suggest little frame budget
      // remains. Keep the headings, but skip secondary compositing work.
      if (y !== lastY && now - entries[0].time > 4) delayedBatches++;
      // Bypass staggers when crossing a viewport faster than a copy reveal.
      const rushing = Math.abs(y - lastY) * 550 > window.innerHeight * (now - lastTime);
      lastY = y;
      lastTime = now;
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        if (target === marquee) {
          target.classList.toggle("is-offscreen", !isIntersecting);
          continue;
        }
        if (!isIntersecting && boundingClientRect.bottom > 0) continue;
        observer.unobserve(target);
        if (
          !rushing &&
          !motion.matches &&
          // Mobile story sections are choreographed by scroll-linked timelines instead.
          !target.closest("[data-story]") &&
          isIntersecting &&
          (delayedBatches < 2 || target.matches("h2, .experience-intro")) &&
          boundingClientRect.top >= (rootBounds?.height ?? window.innerHeight) * 0.7 &&
          !target.matches(":focus-within")
        ) {
          target.classList.add("is-entering");
        }
      }
    });
    targets.forEach((target) => observer.observe(target));
    if (marquee) observer.observe(marquee);

    const finish = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        event.target.closest("[data-reveal]")?.classList.remove("is-entering");
      }
    };
    const breakpoint = window.matchMedia("(max-width: 767px)");
    const settle = () => {
      targets.forEach((target) => target.classList.remove("is-entering"));
    };
    document.addEventListener("focusin", finish);
    breakpoint.addEventListener("change", settle);
    motion.addEventListener("change", settle);
    return () => {
      observer.disconnect();
      marquee?.classList.remove("is-offscreen");
      settle();
      document.removeEventListener("focusin", finish);
      breakpoint.removeEventListener("change", settle);
      motion.removeEventListener("change", settle);
    };
  }, []);

  return null;
}

type HeadingProps = {
  text: string;
  className: string;
};

export function RevealHeading({ text, className }: HeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [lines, setLines] = useState<string[] | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !("ResizeObserver" in window)) return;

    // Read native wrapping after fonts load and on width changes only. The
    // temporary probe inherits this heading's typography without affecting flow.
    let previousWidth = 0;
    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (!width || previousWidth === width) return;
      previousWidth = width;
      element.classList.remove("is-entering");
      const probe = document.createElement("span");
      probe.className = "line-probe";
      const node = document.createTextNode(text);
      probe.append(node);
      element.append(probe);
      const range = document.createRange();
      const next: string[] = [];
      let lastTop = -Infinity;
      for (const match of text.matchAll(/\S+/g)) {
        range.setStart(node, match.index);
        range.setEnd(node, match.index + match[0].length);
        const top = range.getBoundingClientRect().top;
        if (top > lastTop + 2) {
          next.push(match[0]);
          lastTop = top;
        } else {
          next[next.length - 1] += ` ${match[0]}`;
        }
      }
      probe.remove();
      setLines((current) => current?.join("\n") === next.join("\n") ? current : next);
    });
    let active = true;
    document.fonts.ready.then(() => {
      if (active) resize.observe(element);
    });
    return () => {
      active = false;
      resize.disconnect();
    };
  }, [text]);

  return (
    <h2 ref={ref} className={`display-title ${className}`} data-reveal>
      {(lines ?? [text]).map((line, index) => (
        <span className="line-mask" key={index}>
          <span
            className="line-inner"
            style={{ "--line-index": index } as CSSProperties}
          >
            {index ? " " : ""}{line}
          </span>
        </span>
      ))}
    </h2>
  );
}
