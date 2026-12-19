import { gsap, part, parts, ScrollTrigger } from "@/components/motion";

/*
 * Mobile scroll storytelling, Projects → Footer.
 * Every beat is scrubbed to scroll position, so it pauses, settles and
 * reverses with the reader. Opening states are explicit (set → to), and each
 * range ends while its content is still in view, including at the page end.
 */
export type StorySetup = (scope: HTMLElement) => void;

const SCRUB = 0.4;
const vw = (amount: number) => () => (window.innerWidth * amount) / 100;

function scrubbed(trigger: Element, start: string, end: string, endTrigger?: Element | null) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger,
      start,
      end,
      endTrigger: endTrigger ?? undefined,
      scrub: SCRUB,
      invalidateOnRefresh: true,
    },
  });
}

// Eyebrow beacon, then heading lines rise through their masks.
// Line offsets are resolved in CSS from --reveal, so re-wrapped lines stay in sync.
function heading(tl: gsap.core.Timeline, scope: Element, at = 0) {
  const eyebrow = part(scope, ".eyebrow");
  const dot = eyebrow && part(eyebrow, ".eyebrow-dot");
  const title = part(scope, ".display-title");
  if (eyebrow) {
    gsap.set(eyebrow, { opacity: 0, x: -28 });
    tl.to(eyebrow, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, at);
  }
  if (dot) {
    gsap.set(dot, { scale: 0 });
    tl.to(dot, { scale: 1, duration: 0.35, ease: "back.out(3)" }, at + 0.12);
  }
  if (title) {
    gsap.set(title, { "--reveal": 0 });
    tl.to(title, { "--reveal": 1.6, duration: 1.3 }, at + 0.15);
  }
}

// Link, label, a rule drawn toward the indicator, then the indicator turns in.
function disclosureBar(tl: gsap.core.Timeline, bar: Element, at = 0) {
  const links = parts(bar, ".work-links > li, .work-private");
  const toggle = part(bar, ".disclosure-toggle");
  if (!toggle) return;
  const label = part(toggle, ".disclosure-label");
  const line = part(toggle, ".disclosure-line");
  const icon = part(toggle, ".disclosure-icon");

  gsap.set(links, { opacity: 0, x: -20 });
  gsap.set(label, { opacity: 0, x: -16 });
  gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(icon, { opacity: 0, rotate: -90, scale: 0.6 });

  tl.to(links, { opacity: 1, x: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, at)
    .to(label, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, at + 0.15)
    .to(line, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, at + 0.22)
    .to(icon, { opacity: 1, rotate: 0, scale: 1, duration: 0.45, ease: "power2.out" }, at + 0.6);
}

/*
 * A project chapter: the rule is drawn, the index sweeps in along it while
 * its digits rise, then category, title, introduction and the disclosure
 * control follow. As the chapter leaves, its index recedes and hands focus
 * to the next one.
 */
function chapter(piece: HTMLElement, index: number) {
  const reverse = index % 2 === 1;
  const rule = part(piece, ".work-rule");
  const number = part(piece, ".work-index");
  const digits = parts(piece, ".work-index > span");
  const category = part(piece, ".work-body > .work-category");
  const title = part(piece, ".work-title > span");
  const intro = part(piece, ".work-intro");
  const lines = intro ? parts(intro, ":scope > p") : [];
  const bar = part(piece, ".disclosure-bar");

  gsap.set(rule, { scaleX: 0, transformOrigin: reverse ? "right center" : "left center" });
  gsap.set(digits, { yPercent: 105 });
  gsap.set(category, { opacity: 0, x: reverse ? -24 : 24 });
  gsap.set(title, { yPercent: 112, rotate: reverse ? -2.5 : 2.5, transformOrigin: "left bottom" });
  gsap.set(lines, { opacity: 0, y: 22 });

  scrubbed(piece, "top 92%", "top 52%")
    .to(rule, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, 0)
    .fromTo(number, { x: vw(reverse ? -10 : 16) }, { x: 0, duration: 0.9, ease: "power3.out" }, 0.05)
    .to(digits, { yPercent: 0, duration: 0.6, stagger: 0.14, ease: "power3.out" }, 0.12)
    .to(category, { opacity: 1, x: 0, duration: 0.55, ease: "power2.out" }, 0.3)
    .to(title, { yPercent: 0, rotate: 0, duration: 0.75, ease: "power3.out" }, 0.4);

  if (intro) {
    const follow = scrubbed(intro, "top 94%", bar ? "top 80%" : "bottom 70%", bar);
    follow.to(lines, { opacity: 1, y: 0, duration: 0.55, stagger: 0.2, ease: "power2.out" }, 0);
    if (bar) disclosureBar(follow, bar, 0.45);
  }

  gsap.to(number, {
    opacity: 0.22,
    yPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: piece, start: "bottom 38%", end: "bottom top", scrub: SCRUB },
  });
}

const work: StorySetup = (scope) => {
  const head = part(scope, ".section-head");
  if (head) {
    const notes = parts(head, ".section-notes > p");
    gsap.set(notes, { opacity: 0, y: 26 });
    const tl = scrubbed(head, "top 88%", "bottom 50%");
    heading(tl, head);
    tl.to(notes, { opacity: 1, y: 0, duration: 0.6, stagger: 0.25, ease: "power2.out" }, 0.9);
  }

  const featureBar = part(scope, ".feature-scene > .disclosure-bar");
  if (featureBar) disclosureBar(scrubbed(featureBar, "top 96%", "top 70%"), featureBar);

  parts(scope, ".work-piece").forEach(chapter);

  const extra = part(scope, ".additional-work");
  if (!extra) return;
  const extraTitle = part(extra, ".additional-title");
  if (extraTitle) {
    gsap.set(extraTitle, { opacity: 0, x: -30 });
    scrubbed(extraTitle, "top 94%", "top 70%").to(extraTitle, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power2.out",
    });
  }

  // Cards are cut open top-down, then their contents settle in reading order.
  parts(extra, ":scope > ul > li").forEach((card) => {
    const label = part(card, ".work-category");
    const copy = parts(card, ":scope > :not(.work-category)");
    gsap.set(card, { clipPath: "inset(0% 0% 100% 0%)", y: 28 });
    gsap.set(label, { opacity: 0, x: -18 });
    gsap.set(copy, { opacity: 0, y: 14 });
    scrubbed(card, "top 94%", "top 56%")
      .to(card, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.8, ease: "power2.inOut" }, 0)
      .to(label, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, 0.35)
      .to(copy, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 0.45);
  });
};

/*
 * Services alternate direction: each divider is drawn from the side its
 * title enters from, the number rises into place, and the line in the
 * reading zone takes the accent.
 */
const services: StorySetup = (scope) => {
  const head = part(scope, ".section-head");
  if (head) {
    const lead = part(head, ".section-lead");
    gsap.set(lead, { opacity: 0, y: 22 });
    const tl = scrubbed(head, "top 88%", "bottom 55%");
    heading(tl, head);
    tl.to(lead, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.9);
  }

  parts(scope, ".service-line").forEach((line, index) => {
    const reverse = index % 2 === 1;
    const number = part(line, ".principle-index");
    const title = part(line, ".principle-title");
    const copy = part(line, ".principle-copy");
    const capabilities = parts(line, ".capability-list > li");

    gsap.set(line, { "--rule": 0 });
    gsap.set(number, { opacity: 0, y: 34, scale: 1.4, transformOrigin: "left top" });
    gsap.set(title, { opacity: 0, x: reverse ? 36 : -36 });
    gsap.set(copy, { opacity: 0, y: 14 });
    gsap.set(capabilities, { opacity: 0, x: reverse ? 14 : -14 });

    scrubbed(line, "top 90%", "top 50%")
      .to(line, { "--rule": 1, duration: 0.8, ease: "power2.inOut" }, 0)
      .to(number, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, 0.1)
      .to(title, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.25)
      .to(copy, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.5)
      .to(capabilities, { opacity: 1, x: 0, duration: 0.35, stagger: 0.06, ease: "power2.out" }, 0.65);

    ScrollTrigger.create({
      trigger: line,
      start: "top 62%",
      end: "bottom 38%",
      toggleClass: "is-current",
    });
  });

  const tools = part(scope, ".tools");
  if (!tools) return;
  const toolsTitle = part(tools, ".tools-title");
  const note = part(tools, ".section-note");
  const groups = parts(tools, ".tool-groups > div");
  gsap.set(tools, { "--rule": 0 });
  gsap.set(toolsTitle, { opacity: 0, x: -30 });
  gsap.set(note, { opacity: 0, y: 16 });
  const tl = scrubbed(tools, "top 90%", "bottom 75%")
    .to(tools, { "--rule": 1, duration: 0.8, ease: "power2.inOut" }, 0)
    .to(toolsTitle, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0.15)
    .to(note, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.4);
  groups.forEach((group, index) => {
    const term = part(group, "dt");
    const detail = part(group, "dd");
    gsap.set(term, { opacity: 0, x: -20 });
    gsap.set(detail, { opacity: 0, y: 12 });
    const at = 0.6 + index * 0.2;
    tl.to(term, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, at).to(
      detail,
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
      at + 0.1,
    );
  });
};

/*
 * Experience → CV: heading, supporting line, then the download card is cut
 * open along its frame and its label and metadata settle inside it.
 */
const experience: StorySetup = (scope) => {
  const intro = part(scope, ".experience-intro");
  if (!intro) return;
  const lead = part(intro, ".experience-lead");
  const card = part(intro, ".cv-release");
  const label = card && part(card, ".cv-release-label");
  const meta = card ? parts(card, ".cv-release-meta > span") : [];
  // The frame keeps room for the focus outline once open.
  const open = "inset(-8px -8px -8px -8px)";
  const shut = () => `inset(-8px ${(card?.offsetWidth ?? 0) + 8}px -8px -8px)`;

  gsap.set(lead, { opacity: 0, y: 22 });
  gsap.set(label, { opacity: 0, x: -22 });
  gsap.set(meta, { opacity: 0, y: 8 });

  const tl = scrubbed(intro, "top 86%", "bottom 62%");
  heading(tl, intro);
  tl.to(lead, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.9);
  if (card) tl.fromTo(card, { clipPath: shut }, { clipPath: open, duration: 0.8, ease: "power2.inOut" }, 1.3);
  tl.to(label, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 1.6).to(
    meta,
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.12, ease: "power2.out" },
    1.8,
  );
};

/*
 * Closing: the invitation lands with the widest typographic sweep, the email
 * action follows its arrow's direction, and the footer is drawn and signed.
 */
const contact: StorySetup = (scope) => {
  const title = part(scope, ".contact-title");
  const eyebrow = part(scope, ":scope > .eyebrow");
  if (title) {
    const leads = parts(scope, ".contact-lead");
    gsap.set(leads, { opacity: 0, y: 22 });
    const tl = scrubbed(eyebrow ?? title, "top 90%", "clamp(bottom 50%)", title);
    heading(tl, scope);
    tl.to(leads, { opacity: 1, y: 0, duration: 0.6, stagger: 0.3, ease: "power2.out" }, 1.1);
  }

  const email = part(scope, ".email-link");
  if (email) {
    const [label, arrow] = parts(email, ":scope > span");
    const note = part(scope, ".contact-note");
    gsap.set(label, { opacity: 0, x: -30 });
    gsap.set(arrow, { opacity: 0, x: -14, y: 14 });
    gsap.set(note, { opacity: 0, y: 14 });
    scrubbed(email, "top 94%", "clamp(top 62%)", note)
      .to(label, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, 0)
      .to(arrow, { opacity: 1, x: 0, y: 0, duration: 0.5, ease: "power3.out" }, 0.3)
      .to(note, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.55);
  }

  const bar = part(scope, ".footer-bar");
  if (!bar) return;
  const signature = part(bar, ".signature");
  const role = part(bar, ".signature-role");
  const signatureNote = part(bar, ".signature-note");
  const labels = parts(bar, ".footer-label");
  const links = parts(bar, ".social-list > li");
  const end = part(bar, ".footer-end");

  gsap.set(bar, { "--rule": 0 });
  gsap.set(signature, { clipPath: "inset(0% 0% 100% 0%)", yPercent: 35 });
  gsap.set(role, { opacity: 0, x: -20 });
  gsap.set(signatureNote, { opacity: 0, y: 12 });
  gsap.set(labels, { opacity: 0 });
  gsap.set(links, { opacity: 0, x: -14 });
  gsap.set(end, { opacity: 0 });

  scrubbed(bar, "top 96%", "clamp(top 30%)")
    .to(bar, { "--rule": 1, duration: 0.8, ease: "power2.inOut" }, 0)
    .to(signature, { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, duration: 0.7, ease: "power3.out" }, 0.2)
    .to(role, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 0.45)
    .to(signatureNote, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.6)
    .to(labels, { opacity: 1, duration: 0.4, stagger: 0.1 }, 0.75)
    .to(links, { opacity: 1, x: 0, duration: 0.35, stagger: 0.06, ease: "power2.out" }, 0.8)
    .to(end, { opacity: 1, duration: 0.4 }, 1.2);
};

export const STORIES: [selector: string, setup: StorySetup][] = [
  ["#work", work],
  ["#services", services],
  ["#experience", experience],
  ["#contact", contact],
];
