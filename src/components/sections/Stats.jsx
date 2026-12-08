import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../ui/Container";
import useReducedMotion from "../../hooks/useReducedMotion";
import siteData from "../../data/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean 4-column Stats Counter Bar with hairline dividers.
 */
export function Stats() {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (prefersReducedMotion) {
      siteData.stats.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (el) {
          el.textContent = stat.decimals
            ? stat.value.toFixed(stat.decimals)
            : String(stat.value);
        }
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      siteData.stats.forEach((stat, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = stat.decimals
              ? counter.val.toFixed(stat.decimals)
              : String(Math.round(counter.val));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      aria-label="Key Engineering Statistics"
      className="border-b border-zinc-300 bg-zinc-50"
    >
      <Container>
        <div className="grid grid-cols-1 divide-y divide-zinc-300 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteData.stats.map((stat, index) => (
            <div key={stat.id} className="px-4 py-10 sm:px-8 sm:py-12">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                0{index + 1} // METRIC
              </span>

              <div className="mt-3 flex items-baseline gap-1 font-display text-5xl font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                <span ref={(el) => (numberRefs.current[index] = el)}>
                  {prefersReducedMotion
                    ? stat.decimals
                      ? stat.value.toFixed(stat.decimals)
                      : stat.value
                    : "0"}
                </span>
                <span className="text-[#FF5A00]">{stat.suffix}</span>
              </div>

              <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Stats;
