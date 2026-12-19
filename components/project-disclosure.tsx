"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, scheduleRefresh } from "@/components/motion";

const EXPLORE = "Explore project details";
const LESS = "Show less";
// Clearance under the fixed navigation; matches the SmoothScroll anchor offset.
const NAV_CLEARANCE = 88;

type Props = {
  id: string;
  titleId: string;
  lead?: ReactNode;
  children: ReactNode;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Where supported, collapsed details stay reachable through find-in-page
// and fragment links; elsewhere this is a plain `hidden`.
function conceal(panel: HTMLElement) {
  if ("onbeforematch" in document.body) panel.setAttribute("hidden", "until-found");
  else panel.hidden = true;
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Toggle({
  label,
  className,
  ...props
}: {
  label: string;
  className: string;
  ref?: Ref<HTMLButtonElement>;
  onClick: () => void;
  "aria-expanded": boolean;
  "aria-controls": string;
  "aria-describedby": string;
  "data-touched"?: true;
}) {
  return (
    <button type="button" className={className} {...props}>
      <span className="disclosure-rule" aria-hidden="true" />
      <span className="disclosure-label">
        <span key={label}>{label}</span>
      </span>
      <span className="disclosure-line" aria-hidden="true" />
      <span className="disclosure-icon" aria-hidden="true" />
    </button>
  );
}

export function ProjectDisclosure({ id, titleId, lead, children }: Props) {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const pending = useRef<gsap.core.Tween | null>(null);
  const run = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (panel.hidden) conceal(panel);

    // The browser has already revealed the panel for a find-in-page match.
    const onMatch = () => {
      run.current++;
      motion.current?.kill();
      gsap.set(panel, { clearProps: "height,overflow" });
      setOpen(true);
      scheduleRefresh();
    };
    // Nested <details> change the document height too.
    const onToggle = () => scheduleRefresh();
    panel.addEventListener("beforematch", onMatch);
    panel.addEventListener("toggle", onToggle, true);
    return () => {
      panel.removeEventListener("beforematch", onMatch);
      panel.removeEventListener("toggle", onToggle, true);
      motion.current?.kill();
      pending.current?.kill();
    };
  }, []);

  const items = (panel: HTMLElement) => Array.from(panel.firstElementChild?.children ?? []);

  const expand = () => {
    const panel = panelRef.current;
    if (!panel) return;
    run.current++;
    pending.current?.kill();
    motion.current?.kill();
    setOpen(true);
    setTouched(true);

    const from = panel.hidden ? 0 : panel.getBoundingClientRect().height;
    panel.hidden = false;
    gsap.set(panel, { height: "auto" });
    const to = panel.offsetHeight;
    // Measure every scroll scene against the expanded layout before it animates open.
    ScrollTrigger.refresh();

    const content = items(panel);
    if (prefersReducedMotion()) {
      gsap.set(panel, { clearProps: "height,overflow" });
      gsap.set(content, { clearProps: "opacity,transform" });
      return;
    }

    if (from === 0) gsap.set(content, { opacity: 0, y: 28 });
    motion.current = gsap
      .timeline({
        onComplete: () => {
          gsap.set(panel, { clearProps: "height,overflow" });
          scheduleRefresh();
        },
      })
      .fromTo(
        panel,
        { height: from, overflow: "hidden" },
        { height: to, duration: gsap.utils.clamp(0.55, 1.05, 0.4 + to / 2400), ease: "power3.inOut" },
        0,
      )
      .to(
        content,
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: Math.min(0.08, 0.48 / Math.max(content.length, 1)),
          clearProps: "opacity,transform",
        },
        0.14,
      );
  };

  const close = (panel: HTMLElement) => {
    const content = items(panel);
    const height = panel.getBoundingClientRect().height;
    // Measure the collapsed layout first, so the sections below settle while the panel closes.
    conceal(panel);
    ScrollTrigger.refresh();

    if (prefersReducedMotion()) {
      gsap.set(content, { clearProps: "opacity,transform" });
      return;
    }

    panel.hidden = false;
    motion.current = gsap
      .timeline({
        onComplete: () => {
          conceal(panel);
          gsap.set(panel, { clearProps: "height,overflow" });
          gsap.set(content, { clearProps: "opacity,transform" });
          scheduleRefresh();
        },
      })
      .to(
        content,
        { opacity: 0, y: -14, duration: 0.3, ease: "power2.in", stagger: { each: 0.03, from: "end" } },
        0,
      )
      .fromTo(
        panel,
        { height, overflow: "hidden" },
        { height: 0, duration: gsap.utils.clamp(0.45, 0.9, 0.35 + height / 3000), ease: "power3.inOut" },
        0.08,
      );
  };

  const collapse = (fromEnd: boolean) => {
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!panel || !toggle || panel.hidden) return;
    const current = ++run.current;
    pending.current?.kill();
    motion.current?.kill();
    setOpen(false);
    if (fromEnd) toggle.focus({ preventScroll: true });

    // Collapsing while the header is above the viewport would drop the reader
    // into a later project; bring the header back first.
    const top = toggle.getBoundingClientRect().top;
    if (top >= NAV_CLEARANCE) {
      close(panel);
      return;
    }

    const target = Math.max(0, window.scrollY + top - window.innerHeight * 0.4);
    let done = false;
    const finish = () => {
      if (done || current !== run.current) return;
      done = true;
      pending.current?.kill();
      close(panel);
    };

    if (prefersReducedMotion() || !lenis) {
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo(0, target);
      finish();
      return;
    }

    const duration = gsap.utils.clamp(0.55, 1.2, 0.45 + Math.abs(window.scrollY - target) / 3000);
    lenis.scrollTo(target, { duration, easing: easeInOutCubic, force: true, onComplete: finish });
    // Input during the scroll can cancel it without calling onComplete.
    pending.current = gsap.delayedCall(duration + 0.15, finish);
  };

  const shared = {
    "aria-controls": id,
    "aria-describedby": titleId,
    ...(touched ? { "data-touched": true as const } : {}),
  };

  return (
    <>
      <div className="disclosure-bar">
        {lead}
        <Toggle
          ref={toggleRef}
          className="disclosure-toggle"
          label={open ? LESS : EXPLORE}
          aria-expanded={open}
          onClick={() => (open ? collapse(false) : expand())}
          {...shared}
        />
      </div>
      <div ref={panelRef} id={id} className="disclosure-panel" hidden>
        <div className="disclosure-content">
          {children}
          <Toggle
            className="disclosure-toggle disclosure-close"
            label={LESS}
            aria-expanded={open}
            onClick={() => collapse(true)}
            {...shared}
          />
        </div>
      </div>
    </>
  );
}
