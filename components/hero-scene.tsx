"use client";

import { useEffect, type ReactNode } from "react";

// Instagram / iOS in-app browsers change the visual viewport while scrolling.
// Lock the hero to the first measured height so the metal figure does not
// suddenly scale when the chrome collapses or expands.
function lockHeroHeight(force = false) {
  const root = document.documentElement;
  const next = Math.round(window.innerHeight);
  if (next <= 0) return;
  const prev = Number.parseFloat(root.style.getPropertyValue("--hero-height")) || 0;
  if (force || !prev || Math.abs(next - prev) > 140) {
    root.style.setProperty("--hero-height", `${next}px`);
  }
}

export function HeroScene({ children, after }: { children: ReactNode; after?: ReactNode }) {
  useEffect(() => {
    lockHeroHeight(true);

    const onOrient = () => {
      window.setTimeout(() => lockHeroHeight(true), 250);
    };

    window.addEventListener("orientationchange", onOrient);
    return () => window.removeEventListener("orientationchange", onOrient);
  }, []);

  return (
    <section className="hero-story" id="top">
      <div className="hero">{children}</div>
      {after}
    </section>
  );
}
