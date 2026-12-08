import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import useMediaQuery from "../../hooks/useMediaQuery";
import useReducedMotion from "../../hooks/useReducedMotion";

/**
 * Minimalist editorial custom cursor:
 * - Small ink dot + lagging outer ring
 * - Expands to display dark pill label ("VIEW", "DRAG", "OPEN") on [data-cursor] elements
 */
export function CustomCursor() {
  const isTouch = useMediaQuery("(pointer: coarse)");
  const prefersReducedMotion = useReducedMotion();
  const isDisabled = isTouch || prefersReducedMotion;

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isDisabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.26, ease: "power3.out" });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.26, ease: "power3.out" });

    const handleMouseMove = (event) => {
      if (!isVisible) setIsVisible(true);
      moveDotX(event.clientX);
      moveDotY(event.clientY);
      moveRingX(event.clientX);
      moveRingY(event.clientY);
    };

    const handleMouseOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const cursorEl = target.closest("[data-cursor]");
      if (cursorEl) {
        setCursorLabel(cursorEl.getAttribute("data-cursor") || "");
        setIsInteractive(true);
        return;
      }

      const interactiveEl = target.closest("a, button, [role='button'], input, textarea, select");
      if (interactiveEl) {
        setCursorLabel("");
        setIsInteractive(true);
        return;
      }

      setCursorLabel("");
      setIsInteractive(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setCursorLabel("");
      setIsInteractive(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isDisabled, isVisible]);

  if (isDisabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[95] transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ease-machinery ${
          hasLabel
            ? "h-14 w-14 border-[#111111] bg-[#111111] text-white shadow-lg"
            : isInteractive
            ? "h-10 w-10 border-[#111111]/60 bg-[#111111]/5"
            : "h-7 w-7 border-neutral-400/50 bg-transparent"
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white">
            {cursorLabel}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#FF6B1A] transition-transform duration-200 ease-machinery ${
          hasLabel ? "h-1.5 w-1.5 scale-0" : isInteractive ? "h-1.5 w-1.5 scale-125" : "h-1.5 w-1.5 scale-100"
        }`}
      />
    </div>
  );
}

export default CustomCursor;
