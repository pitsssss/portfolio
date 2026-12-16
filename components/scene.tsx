"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { gsap, MEDIA } from "@/components/motion";
import { SCENES, type SceneName } from "@/components/scenes";

type SceneProps = HTMLAttributes<HTMLElement> & {
  name: SceneName;
  as?: "section" | "article";
  children?: ReactNode;
};

// Content is rendered in its resolved state. Timelines only add their
// opening states once they exist, so a failed setup leaves everything readable.
export function Scene({ name, as = "section", children, ...props }: SceneProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const scope = ref.current;
    if (!scope) return;
    const media = gsap.matchMedia(scope);
    media.add(MEDIA, (context) => {
      const { cinematic, compact, wide } = context.conditions as Record<keyof typeof MEDIA, boolean>;
      if (!cinematic && !compact) return;
      try {
        return SCENES[name](scope, cinematic ? "cinematic" : "compact", wide);
      } catch (error) {
        console.error(`Scene "${name}" failed to start`, error);
        queueMicrotask(() => context.revert());
      }
    });
    return () => media.revert();
  }, [name]);

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };

  if (as === "article") {
    return (
      <article ref={setRef} data-scene={name} {...props}>
        {children}
      </article>
    );
  }

  return (
    <section ref={setRef} data-scene={name} {...props}>
      {children}
    </section>
  );
}
