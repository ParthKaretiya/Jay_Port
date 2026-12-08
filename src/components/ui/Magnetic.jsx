import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import useMediaQuery from "../../hooks/useMediaQuery";
import useReducedMotion from "../../hooks/useReducedMotion";

/**
 * Magnetic wrapper that subtly attracts its child toward the pointer using GSAP.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function Magnetic({
  children,
  strength = 0.3,
  className = "",
}) {
  const wrapperRef = useRef(null);
  const isTouch = useMediaQuery("(pointer: coarse)");
  const prefersReducedMotion = useReducedMotion();
  const isDisabled = isTouch || prefersReducedMotion;

  useEffect(() => {
    const el = wrapperRef.current;
    if (isDisabled || !el) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const handleMouseMove = (event) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);

      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [isDisabled, strength]);

  return (
    <div ref={wrapperRef} className={`inline-flex ${className}`}>
      {children}
    </div>
  );
}

export default Magnetic;
