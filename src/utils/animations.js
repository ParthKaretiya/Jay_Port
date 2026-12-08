import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveal elements by sliding upward and fading in on scroll.
 * Always returns a gsap.Context so callers can run `ctx.revert()` on unmount.
 */
export function fadeUp(targets, options = {}) {
  const {
    scope,
    trigger,
    start = "top 85%",
    y = 36,
    duration = 0.85,
    stagger = 0.1,
    delay = 0,
    ease = "power3.out",
    once = true,
  } = options;

  return gsap.context(() => {
    const elements = gsap.utils.toArray(targets);
    if (!elements.length) return;

    if (prefersReduced()) {
      gsap.set(elements, { y: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      elements,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease,
        force3D: true,
        scrollTrigger: {
          trigger: trigger || elements[0],
          start,
          once,
        },
      }
    );
  }, scope);
}

/**
 * Masked line-by-line text reveal (elements should sit inside an overflow-hidden wrapper).
 */
export function lineReveal(lines, options = {}) {
  const {
    scope,
    trigger,
    start = "top 85%",
    duration = 0.9,
    stagger = 0.1,
    ease = "power3.out",
    once = true,
  } = options;

  return gsap.context(() => {
    const elements = gsap.utils.toArray(lines);
    if (!elements.length) return;

    if (prefersReduced()) {
      gsap.set(elements, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      elements,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        ease,
        force3D: true,
        scrollTrigger: {
          trigger: trigger || elements[0],
          start,
          once,
        },
      }
    );
  }, scope);
}

/**
 * Architectural clip-path mask reveal for portraits, project cards, and media frames.
 */
export function maskReveal(target, options = {}) {
  const {
    scope,
    trigger,
    start = "top 82%",
    direction = "bottom", // "bottom" | "left" | "right"
    duration = 1.05,
    ease = "expo.out",
    once = true,
  } = options;

  const initialClip = {
    bottom: "inset(100% 0% 0% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  };

  return gsap.context(() => {
    const elements = gsap.utils.toArray(target);
    if (!elements.length) return;

    if (prefersReduced()) {
      gsap.set(elements, { clipPath: "inset(0% 0% 0% 0%)", scale: 1 });
      return;
    }

    gsap.fromTo(
      elements,
      { clipPath: initialClip[direction] || initialClip.bottom, scale: 1.06 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration,
        ease,
        scrollTrigger: {
          trigger: trigger || elements[0],
          start,
          once,
        },
      }
    );
  }, scope);
}

/**
 * Scrubbed vertical parallax motion tied to scroll position.
 */
export function parallax(target, options = {}) {
  const {
    scope,
    trigger,
    yPercent = -14,
    start = "top bottom",
    end = "bottom top",
    scrub = true,
  } = options;

  return gsap.context(() => {
    const elements = gsap.utils.toArray(target);
    if (!elements.length || prefersReduced()) return;

    gsap.fromTo(
      elements,
      { yPercent: -yPercent * 0.5 },
      {
        yPercent: yPercent * 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: trigger || elements[0],
          start,
          end,
          scrub,
        },
      }
    );
  }, scope);
}

/**
 * Staggered reveal for card grids, checklists, and chip lists.
 */
export function staggerChildren(container, childSelector, options = {}) {
  const {
    scope,
    start = "top 84%",
    y = 28,
    duration = 0.75,
    stagger = 0.08,
    ease = "power3.out",
    once = true,
  } = options;

  return gsap.context(() => {
    const parent =
      typeof container === "string" ? document.querySelector(container) : container;
    if (!parent) return;

    const children = parent.querySelectorAll(childSelector);
    if (!children.length) return;

    if (prefersReduced()) {
      gsap.set(children, { y: 0, opacity: 1 });
      return;
    }

    gsap.fromTo(
      children,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease,
        force3D: true,
        scrollTrigger: {
          trigger: parent,
          start,
          once,
        },
      }
    );
  }, scope);
}
