import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile toolbars resize the viewport while scrolling; scene heights use svh.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

export type SceneMode = "cinematic" | "compact";

// Must match the sticky-stage media queries in globals.css.
export const MEDIA = {
  cinematic: "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  compact:
    "(prefers-reduced-motion: no-preference) and (max-width: 1023px), (prefers-reduced-motion: no-preference) and (max-height: 699px)",
  wide: "(min-width: 1024px)",
} as const;

export function parts<T extends Element = HTMLElement>(scope: Element, selector: string) {
  return Array.from(scope.querySelectorAll<T>(selector));
}

export function part<T extends Element = HTMLElement>(scope: Element, selector: string) {
  return scope.querySelector<T>(selector);
}
