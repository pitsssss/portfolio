"use client";

import { useEffect, useRef } from "react";

// Fast enough that the head motion is obvious on first paint, especially mobile.
const PLAYBACK_RATE = 1.9;
const INTRO_RATE = 2.35;
const INTRO_BURST_MS = 3200;

export function MetalFigure() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const shell = shellRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    let unveiled = false;
    let introTimer = 0;
    let playTimer = 0;

    const revealed = () =>
      motion.matches || document.documentElement.classList.contains("is-revealed");

    const armVideo = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("muted", "");
      video.playbackRate = unveiled ? PLAYBACK_RATE : INTRO_RATE;
    };

    const playNow = () => {
      armVideo();
      if (motion.matches || document.hidden || !inView || !revealed()) {
        video.pause();
        return;
      }

      if (!unveiled) {
        unveiled = true;
        video.playbackRate = INTRO_RATE;
        try {
          if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
            video.currentTime = 0;
          }
        } catch {
          // iOS can reject seeks before the media pipeline is ready.
        }
        window.clearTimeout(introTimer);
        introTimer = window.setTimeout(() => {
          if (!motion.matches) video.playbackRate = PLAYBACK_RATE;
        }, INTRO_BURST_MS);
      }

      const attempt = video.play();
      if (attempt) {
        attempt.catch(() => {
          // Retry shortly; Instagram / Safari often need a second kick.
          window.clearTimeout(playTimer);
          playTimer = window.setTimeout(() => {
            video.play().catch(() => {});
          }, 180);
        });
      }
    };

    const onRevealGesture = () => {
      if (revealed()) playNow();
    };

    const visibility =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting || entry.intersectionRatio > 0.05;
              if (inView) playNow();
              else if (!document.documentElement.classList.contains("is-locked")) {
                video.pause();
              }
            },
            { threshold: [0, 0.05, 0.2] },
          )
        : null;
    visibility?.observe(video);

    const rootWatch = new MutationObserver(() => {
      if (revealed()) playNow();
    });
    rootWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const markSettled = (event: AnimationEvent) => {
      const node = shellRef.current;
      if (!node || event.target !== node || event.animationName !== "figure-fade") return;
      node.classList.add("is-settled");
    };
    shell?.addEventListener("animationend", markSettled);

    armVideo();
    if (!revealed()) {
      video.pause();
      try {
        if (video.readyState >= HTMLMediaElement.HAVE_METADATA) video.currentTime = 0;
      } catch {
        // ignore
      }
    } else {
      playNow();
    }

    video.addEventListener("loadeddata", playNow);
    video.addEventListener("canplay", playNow);
    video.addEventListener("canplaythrough", playNow);
    video.addEventListener("stalled", playNow);
    video.addEventListener("suspend", playNow);
    video.addEventListener("waiting", playNow);
    window.addEventListener("focus", playNow);
    document.addEventListener("visibilitychange", playNow);
    document.addEventListener("touchstart", onRevealGesture, { passive: true });
    document.addEventListener("pointerdown", onRevealGesture);
    motion.addEventListener("change", playNow);

    return () => {
      visibility?.disconnect();
      rootWatch.disconnect();
      window.clearTimeout(introTimer);
      window.clearTimeout(playTimer);
      shell?.removeEventListener("animationend", markSettled);
      video.removeEventListener("loadeddata", playNow);
      video.removeEventListener("canplay", playNow);
      video.removeEventListener("canplaythrough", playNow);
      video.removeEventListener("stalled", playNow);
      video.removeEventListener("suspend", playNow);
      video.removeEventListener("waiting", playNow);
      window.removeEventListener("focus", playNow);
      document.removeEventListener("visibilitychange", playNow);
      document.removeEventListener("touchstart", onRevealGesture);
      document.removeEventListener("pointerdown", onRevealGesture);
      motion.removeEventListener("change", playNow);
    };
  }, []);

  return (
    <div ref={shellRef} className="hero-figure" aria-hidden="true">
      <div className="hero-figure-motion">
        <video
          ref={videoRef}
          className="hero-figure-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/metal-human/metal-human.jpg"
        >
          <source src="/metal-human/metal-human-web.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
