import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import testimonialsData from "../../data/testimonials";
import useReducedMotion from "../../hooks/useReducedMotion";

const AUTOPLAY_MS = 5500;

/**
 * Clean editorial Draggable Testimonials Carousel.
 */
export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const total = testimonialsData.length;

  const goTo = useCallback(
    (nextIndex) => {
      const normalized = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || total <= 1) return undefined;
    const timer = setInterval(handleNext, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, total, handleNext]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -55) handleNext();
    else if (info.offset.x > 55) handlePrev();
  };

  const current = testimonialsData[activeIndex];

  return (
    <section
      id="testimonials"
      className="border-b border-neutral-200/80 bg-white py-24 sm:py-32"
    >
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            label="ENDORSEMENTS"
            title="Trusted by partners"
            mutedTitle="who build at scale."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-[#111111]"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-[#111111]"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          data-cursor="DRAG"
          className="relative overflow-hidden rounded-sm border border-zinc-300 bg-zinc-50 p-6 sm:p-10 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-8 top-4 select-none font-display text-[7rem] font-bold leading-none text-neutral-200 sm:text-[9rem]"
          >
            “
          </span>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              drag={prefersReducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 32 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -32 }
              }
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <FiStar
                      key={idx}
                      className="h-4 w-4 fill-[#FF6B1A] text-[#FF6B1A]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  PROJECT // {current.project}
                </span>
              </div>

              <blockquote className="max-w-4xl font-display text-xl font-medium leading-relaxed text-[#0A0A0A] sm:text-2xl lg:text-[1.6rem]">
                “{current.quote}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-neutral-200 pt-6">
                <div>
                  <p className="font-display text-base font-medium text-[#111111]">
                    {current.name}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                    {current.role} — <span className="text-[#FF6B1A]">{current.company}</span>
                  </p>
                </div>

                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                  0{activeIndex + 1} / 0{total}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            role="tablist"
            aria-label="Testimonial slides"
            className="mt-7 flex items-center gap-2"
          >
            {testimonialsData.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-label={`View endorsement from ${item.name}`}
                  onClick={() => goTo(idx)}
                  className="group flex min-h-[44px] items-center px-1 py-2"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-10 bg-[#111111]"
                        : "w-5 bg-neutral-300 group-hover:bg-neutral-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
