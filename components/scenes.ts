import { gsap, part, parts, ScrollTrigger, type SceneMode } from "@/components/motion";

export type SceneSetup = (scope: HTMLElement, mode: SceneMode, wide: boolean) => void | (() => void);

const vw = (amount: number) => () => (window.innerWidth * amount) / 100;
const vh = (amount: number) => () => (window.innerHeight * amount) / 100;

// A stage that does not fit the viewport must not stick: its lower content
// would stay out of reach until the scene ends.
function stageFits(stage: HTMLElement | null) {
  if (!stage) return false;
  const style = getComputedStyle(stage);
  const inner = stage.firstElementChild as HTMLElement | null;
  const needed =
    (inner?.offsetHeight ?? stage.scrollHeight) +
    parseFloat(style.paddingTop) +
    parseFloat(style.paddingBottom);
  return needed <= window.innerHeight - 8;
}

function unstick(scope: HTMLElement) {
  scope.dataset.stage = "flow";
  ScrollTrigger.refresh();
  return () => {
    delete scope.dataset.stage;
  };
}

function armPrinciple(item: HTMLElement, lift: number) {
  gsap.set(part(item, ".mindset-rule"), { scaleX: 0, transformOrigin: "left center" });
  gsap.set(part(item, ".mindset-num > span"), { yPercent: 110 });
  gsap.set(part(item, ".mindset-principle-title > span"), { yPercent: 110 });
  gsap.set(part(item, ".mindset-principle-copy"), { opacity: 0, y: lift });
}

function revealPrinciple(tl: gsap.core.Timeline, item: HTMLElement, at: number) {
  tl.to(part(item, ".mindset-rule"), { scaleX: 1, duration: 0.85, ease: "power2.inOut" }, at)
    .to(part(item, ".mindset-num > span"), { yPercent: 0, duration: 0.7, ease: "power3.out" }, at + 0.12)
    .to(part(item, ".mindset-principle-title > span"), { yPercent: 0, duration: 0.8, ease: "power3.out" }, at + 0.22)
    .to(
      part(item, ".mindset-principle-copy"),
      { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" },
      at + 0.42,
    );
}

/*
 * About — the engineering mindset.
 * 0–25% heading, 25–45% principle 01, 45–80% principles 02–04 with a moving
 * focus, 80–100% the composition resolves into the closing statement.
 *
 * Opening states are set explicitly (set → to). Staggered .from() would leave
 * later beats fully visible until their tween starts — wrong for scrub scenes.
 */
const about: SceneSetup = (scope, mode) => {
  let cinematic = mode === "cinematic";
  let restore: (() => void) | undefined;
  if (cinematic && !stageFits(part(scope, ".mindset-stage"))) {
    restore = unstick(scope);
    cinematic = false;
  }

  const eyebrow = part(scope, ".mindset-head .eyebrow");
  const lines = parts(scope, ".mindset-line > span");
  const copy = parts(scope, ".mindset-copy > p");
  const items = parts(scope, ".mindset-principle");
  const rail = part(scope, ".mindset-rail-fill");
  const accent = part(scope, ".mindset-accent");
  const statement = part(scope, ".mindset-statement > span");
  const drift = cinematic ? [-10, 8, -6] : [-5, 4, -3];

  gsap.set(eyebrow, { opacity: 0, x: -32 });
  lines.forEach((line, i) => gsap.set(line, { yPercent: 110, x: vw(drift[i] ?? 0)() }));
  gsap.set(copy, { opacity: 0, y: cinematic ? 48 : 28 });
  items.forEach((item) => armPrinciple(item, cinematic ? 22 : 14));
  gsap.set(rail, { scaleY: 0, transformOrigin: "top center" });
  gsap.set(accent, { scaleY: 0, transformOrigin: "top center" });
  gsap.set(statement, { yPercent: 110 });

  const enterLines = (tl: gsap.core.Timeline, at: number, duration: number) =>
    tl
      .to(eyebrow, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" }, at)
      .to(
        lines,
        {
          yPercent: 0,
          x: 0,
          duration,
          ease: "power3.out",
          stagger: duration * 0.2,
        },
        at + 0.12,
      );

  if (cinematic) {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });

    enterLines(tl, 0, 1.8);
    tl.to(copy, { opacity: 1, y: 0, duration: 1.1, stagger: 0.4, ease: "power2.out" }, 1.5);

    const beats = [3.0, 4.6, 6.1, 7.6];
    tl.to(rail, { scaleY: 1, duration: 6.2, ease: "none" }, 3.0);
    items.forEach((item, index) => {
      const at = beats[index] ?? 3 + index * 1.5;
      if (index > 0) {
        tl.to(items[index - 1], { opacity: 0.32, duration: 0.55 }, at).to(
          part(items[index - 1], ".mindset-num"),
          { color: "rgba(243,241,234,0.28)", duration: 0.55 },
          at,
        );
      }
      revealPrinciple(tl, item, at);
      tl.fromTo(
        part(item, ".mindset-num"),
        { scale: 0.92 },
        { scale: 1, duration: 0.55, ease: "power2.out", transformOrigin: "left center" },
        at + 0.12,
      );
    });

    tl.to(items, { opacity: 1, duration: 0.7, stagger: 0.06 }, 9.0)
      .to(parts(scope, ".mindset-num"), { color: "#ff3b1d", duration: 0.5, stagger: 0.05 }, 9.0)
      .to(accent, { scaleY: 1, duration: 0.8, ease: "power2.inOut" }, 9.0)
      .to(statement, { yPercent: 0, duration: 1.15, ease: "power3.out" }, 9.25)
      .to({}, { duration: 0.35 }, 10.5);

    gsap.to(part(scope, ".mindset-grid"), {
      y: () => -vh(6)(),
      opacity: 0.55,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "bottom bottom",
        end: "bottom 35%",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    });
    return;
  }

  const scrub = 0.35;
  const head = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: part(scope, ".mindset-head"),
      start: "top 90%",
      end: "top 35%",
      scrub,
      invalidateOnRefresh: true,
    },
  });
  enterLines(head, 0, 1.1);
  head.to(copy, { opacity: 1, y: 0, duration: 0.9, stagger: 0.28, ease: "power2.out" }, 0.95);

  const list = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: part(scope, ".mindset-principles"),
      start: "top 88%",
      end: "bottom 55%",
      scrub,
    },
  });
  list.to(rail, { scaleY: 1, duration: items.length, ease: "none" }, 0);
  items.forEach((item, index) => revealPrinciple(list, item, index));

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: part(scope, ".mindset-close"),
        start: "top 92%",
        end: "top 55%",
        scrub,
      },
    })
    .to(accent, { scaleY: 1, duration: 0.7, ease: "power2.inOut" }, 0)
    .to(statement, { yPercent: 0, duration: 1, ease: "power3.out" }, 0.2);

  return restore;
};

/*
 * SYRTAK — identity → context → contribution → evidence.
 * Typography-first: outline wordmark builds into solid type, then the
 * case-study body discloses chapter by chapter.
 */
const syrtak: SceneSetup = (scope, mode, wide) => {
  let cinematic = mode === "cinematic";
  let restore: (() => void) | undefined;
  if (cinematic && !stageFits(part(scope, ".feature-stage"))) {
    restore = unstick(scope);
    cinematic = false;
  }

  const rise = part(scope, ".feature-rise");
  const scan = part(scope, ".feature-scan");
  const wipe = part(scope, ".feature-wipe");
  const wipeInner = part(scope, ".feature-wipe-inner");
  const rule = part(scope, ".feature-top-rule");
  const index = part(scope, ".feature-index > span");
  const category = part(scope, ".feature-top .work-category");
  const subtitle = part(scope, ".feature-subtitle > span");
  const statement = part(scope, ".feature-statement > span");
  const scrub = cinematic ? 0.5 : 0.35;

  gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(index, { yPercent: 110 });
  gsap.set(category, { opacity: 0, x: 40 });
  gsap.set(subtitle, { yPercent: 110 });
  gsap.set(statement, { yPercent: 110 });

  const stage = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: cinematic
      ? {
          trigger: part(scope, ".feature-intro"),
          start: "top top",
          end: "bottom bottom",
          scrub,
          invalidateOnRefresh: true,
        }
      : {
          trigger: part(scope, ".feature-stage"),
          start: "top 88%",
          end: "top 20%",
          scrub,
          invalidateOnRefresh: true,
        },
  });

  stage
    .to(rule, { scaleX: 1, duration: 1.2, ease: "power2.inOut" }, 0)
    .to(index, { yPercent: 0, duration: 1.05, ease: "power3.out" }, 0.2)
    .to(category, { opacity: 1, x: 0, duration: 1, ease: "power2.out" }, 0.45);

  if (cinematic) {
    gsap.set(rise, { yPercent: 105, x: vw(8)(), scale: 1.06 });
    gsap.set(wipe, { xPercent: -100 });
    gsap.set(wipeInner, { xPercent: 100 });
    gsap.set(scan, { opacity: 0, x: 0 });

    const wipeAt = 3.8;
    stage
      .to(rise, { yPercent: 0, x: 0, scale: 1, duration: 2.4, ease: "power3.out" }, 0.55)
      .to(scan, { opacity: 1, duration: 0.25 }, wipeAt - 0.12)
      .to(wipe, { xPercent: 0, duration: 2.6, ease: "none" }, wipeAt)
      .to(wipeInner, { xPercent: 0, duration: 2.6, ease: "none" }, wipeAt)
      .to(scan, { x: () => rise?.offsetWidth ?? 0, duration: 2.6, ease: "none" }, wipeAt)
      .to(scan, { opacity: 0, duration: 0.35 }, wipeAt + 2.55)
      .to(subtitle, { yPercent: 0, duration: 1.05, ease: "power3.out" }, wipeAt + 1.5)
      .to(statement, { yPercent: 0, duration: 1.25, ease: "power3.out" }, wipeAt + 2.0)
      .to({}, { duration: 0.5 }, 8.6);

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: part(scope, ".feature-intro"),
          start: "bottom bottom",
          end: "bottom top",
          scrub,
          invalidateOnRefresh: true,
        },
      })
      .to(part(scope, ".feature-title"), { y: () => -vh(12)(), scale: 0.92, transformOrigin: "left center" }, 0)
      .to(part(scope, ".feature-top"), { opacity: 0.28 }, 0)
      .to(part(scope, ".feature-lede"), { opacity: 0.4, y: () => -vh(4)() }, 0);
  } else {
    const solid = part(scope, ".feature-wipe .feature-word");
    const outline = part(scope, ".feature-outline");
    if (outline) gsap.set(outline, { autoAlpha: 0 });
    if (scan) gsap.set(scan, { autoAlpha: 0 });
    gsap.set(solid, { yPercent: 110 });
    stage
      .to(solid, { yPercent: 0, duration: 1.6, ease: "power3.out" }, 0.5)
      .to(subtitle, { yPercent: 0, duration: 0.9, ease: "power3.out" }, 1.5)
      .to(statement, { yPercent: 0, duration: 1, ease: "power3.out" }, 1.9);
  }

  const context = part(scope, ".feature-context");
  const contextLabel = part(context!, ".feature-chapter-label");
  const contextDesc = part(context!, ".feature-description");
  const overview = parts(context!, ".feature-overview p");
  gsap.set(contextLabel, { opacity: 0, x: -28 });
  gsap.set(contextDesc, { opacity: 0.06, y: cinematic ? 72 : 32 });
  gsap.set(overview, { opacity: 0.06, y: cinematic ? 48 : 22 });

  gsap
    .timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: context,
        start: "top 88%",
        end: cinematic ? "top 22%" : "top 38%",
        scrub,
      },
    })
    .to(contextLabel, { opacity: 1, x: 0, duration: 0.65 }, 0)
    .to(contextDesc, { opacity: 1, y: 0, duration: 1.5 }, 0.08)
    .to(overview, { opacity: 1, y: 0, duration: 1.05, stagger: 0.32 }, 0.55);

  const ledger = part(scope, ".feature-ledger");
  const ledgerItems = parts(scope, ".feature-ledger-item");
  const columns = ledger
    ? Math.max(1, getComputedStyle(ledger).gridTemplateColumns.split(" ").filter(Boolean).length)
    : 1;

  ledgerItems.forEach((item) => {
    gsap.set(part(item, ".feature-ledger-rule"), { scaleX: 0, transformOrigin: "left center" });
    gsap.set(part(item, ".feature-ledger-num > span"), { yPercent: 110 });
    gsap.set(part(item, ".feature-ledger-title"), { opacity: 0, x: cinematic ? 56 : 22 });
    gsap.set(part(item, ".feature-ledger-copy"), { opacity: 0, y: 16 });
  });

  const evidenceTl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ledger,
      start: "top 86%",
      end: "bottom 70%",
      scrub,
    },
  });
  ledgerItems.forEach((item, index) => {
    const at = Math.floor(index / columns) * 0.85 + (index % columns) * 0.22;
    evidenceTl
      .to(part(item, ".feature-ledger-rule"), { scaleX: 1, duration: 0.85, ease: "power2.inOut" }, at)
      .to(part(item, ".feature-ledger-num > span"), { yPercent: 0, duration: 0.55, ease: "power3.out" }, at + 0.12)
      .to(part(item, ".feature-ledger-title"), { opacity: 1, x: 0, duration: 0.75, ease: "power3.out" }, at + 0.22)
      .to(part(item, ".feature-ledger-copy"), { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" }, at + 0.36);
  });

  const evidence = part(scope, ".feature-evidence");
  const factRules = parts(evidence!, ".feature-fact-rule");
  const techItems = parts(evidence!, ".work-tech li");
  const techBlock = part(evidence!, ".work-tech");
  const notes = parts(evidence!, ".feature-notes, .work-links");
  gsap.set(factRules, { scaleX: 0, transformOrigin: "left center" });
  if (cinematic) gsap.set(techItems, { opacity: 0, y: 20 });
  else gsap.set(techBlock, { opacity: 0, y: 18 });
  gsap.set(notes, { opacity: 0, y: 24 });

  const proof = gsap
    .timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: evidence,
        start: "top 88%",
        end: "top 28%",
        scrub,
      },
    })
    .to(factRules, { scaleX: 1, duration: 0.9, stagger: 0.18, ease: "power2.inOut" }, 0);
  if (cinematic) {
    proof.to(techItems, { opacity: 1, y: 0, duration: 0.45, stagger: 0.04 }, 0.35);
  } else {
    proof.to(techBlock, { opacity: 1, y: 0, duration: 0.75 }, 0.35);
  }
  proof.to(notes, { opacity: 1, y: 0, duration: 0.8, stagger: 0.18 }, 1.0);

  if (wide) {
    const body = part(scope, ".feature-body");
    const fill = part(scope, ".feature-progress-fill");
    gsap.set(fill, { scaleY: 0, transformOrigin: "top center" });
    gsap.to(fill, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: body, start: "top 55%", end: "bottom 55%", scrub: 0.3 },
    });
    parts<HTMLAnchorElement>(scope, ".feature-chapters a").forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      ScrollTrigger.create({
        trigger: (href.length > 1 && scope.querySelector(href)) || part(scope, ".feature-intro"),
        start: "top 55%",
        end: "bottom 55%",
        toggleClass: { targets: link, className: "is-active" },
      });
    });
  }

  return restore;
};

export const SCENES = { about, syrtak } satisfies Record<string, SceneSetup>;
export type SceneName = keyof typeof SCENES;
