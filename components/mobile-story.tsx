"use client";

import { useEffect } from "react";
import { gsap, STORY_MEDIA } from "@/components/motion";
import { STORIES } from "@/components/stories";

// Content is rendered in its resolved state. A section only receives
// [data-story] and its opening states while its timelines are running, so a
// failed setup, a wider viewport or reduced motion leaves it readable.
export function MobileStory() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(STORY_MEDIA, () => {
      const active = STORIES.flatMap(([selector, setup]) => {
        const scope = document.querySelector<HTMLElement>(selector);
        if (!scope) return [];
        const context = gsap.context(() => {}, scope);
        scope.dataset.story = "";
        try {
          context.add(() => setup(scope));
        } catch (error) {
          console.error(`Story "${selector}" failed to start`, error);
          context.revert();
          delete scope.dataset.story;
          return [];
        }
        return [{ scope, context }];
      });

      return () => {
        active.forEach(({ scope, context }) => {
          context.revert();
          delete scope.dataset.story;
        });
      };
    });
    return () => media.revert();
  }, []);

  return null;
}
