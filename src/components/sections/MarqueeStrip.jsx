import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import siteData from "../../data/site";
import useReducedMotion from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean light-mode technical marquee strip reacting subtly to scroll velocity.
 */
export function MarqueeStrip({ items = siteData.marqueeItems }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const track = trackRef.current;
    if (!track) return undefined;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      const clampVelocity = gsap.utils.clamp(-4, 4);

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocityFactor = clampVelocity(self.getVelocity() / 450);
          const targetScale =
            velocityFactor >= 0 ? 1 + velocityFactor : -1 + velocityFactor;

          gsap.to(tween, { timeScale: targetScale, duration: 0.25, overwrite: "auto" });
          gsap.to(tween, {
            timeScale: self.direction >= 0 ? 1 : -1,
            duration: 0.9,
            delay: 0.15,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="border-b border-neutral-200 bg-[#F7F7F6] py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
          {items.map((item) => (
            <span key={item} className="inline-flex items-center gap-2.5">
              <span className="h-1 w-1 rounded-full bg-[#FF6B1A]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Engineering Capabilities"
      className="relative overflow-hidden border-b border-neutral-200 bg-[#F7F7F6] py-3.5 select-none"
    >
      <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} aria-hidden={dup === 1} className="flex items-center">
            {items.map((item, idx) => (
              <span
                key={`${dup}-${item}-${idx}`}
                className="inline-flex items-center gap-5 px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500"
              >
                <span className="h-1 w-1 rounded-full bg-[#FF6B1A]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
