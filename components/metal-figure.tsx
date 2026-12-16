"use client";

import { useEffect, useRef } from "react";

const PLAYBACK_RATE = 1.45;

export function MetalFigure() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    let unveiled = false;

    const readyToShow = () =>
      motion.matches || document.documentElement.classList.contains("is-revealed");

    const start = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.playbackRate = PLAYBACK_RATE;

      // Keep the figure parked until the intro curtain reveals the hero,
      // so the metal human entrance plays from the beginning instead of popping in mid-loop.
      if (!readyToShow()) {
        video.pause();
        if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
          video.currentTime = 0;
        }
        return;
      }

      if (motion.matches || document.hidden || !inView) {
        video.pause();
        return;
      }

      if (!unveiled) {
        unveiled = true;
        if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
          video.currentTime = 0;
        }
      }

      if (video.paused && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        video.play().catch(() => {});
      }
    };

    const visibility =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            start();
          })
        : null;
    visibility?.observe(video);

    const rootWatch = new MutationObserver(start);
    rootWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    start();
    video.addEventListener("loadeddata", start);
    video.addEventListener("canplay", start);
    video.addEventListener("canplaythrough", start);
    video.addEventListener("stalled", start);
    video.addEventListener("suspend", start);
    video.addEventListener("waiting", start);
    window.addEventListener("resize", start);
    window.addEventListener("focus", start);
    document.addEventListener("visibilitychange", start);
    document.addEventListener("pointerdown", start, { once: true });
    motion.addEventListener("change", start);

    return () => {
      visibility?.disconnect();
      rootWatch.disconnect();
      video.removeEventListener("loadeddata", start);
      video.removeEventListener("canplay", start);
      video.removeEventListener("canplaythrough", start);
      video.removeEventListener("stalled", start);
      video.removeEventListener("suspend", start);
      video.removeEventListener("waiting", start);
      window.removeEventListener("resize", start);
      window.removeEventListener("focus", start);
      document.removeEventListener("visibilitychange", start);
      document.removeEventListener("pointerdown", start);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="hero-figure" aria-hidden="true">
      <div className="hero-figure-motion">
        <video
          ref={videoRef}
          className="hero-figure-video"
          muted
          loop
          playsInline
          poster="/metal-human/metal-human.jpg"
          preload="auto"
        >
          <source src="/metal-human/metal-human-web.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
