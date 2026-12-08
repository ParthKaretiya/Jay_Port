import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import Button from "../ui/Button";
import Container from "../ui/Container";
import LazyImage from "../ui/LazyImage";
import { useSmoothScroll } from "../layout/SmoothScroll";
import useReducedMotion from "../../hooks/useReducedMotion";

/**
 * Clean editorial Project Detail Modal (light-mode sheet with crisp high-contrast dark cards).
 */
export function ProjectDetailModal({ project, projects = [], onClose, onSelectProject }) {
  const { stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;

    stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && project.images?.length) {
        if (event.key === "ArrowRight") {
          setLightboxIndex((prev) => (prev + 1) % project.images.length);
        } else if (event.key === "ArrowLeft") {
          setLightboxIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [project, lightboxIndex, onClose, stop, start]);

  if (!project) return null;

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects.length > 1 ? projects[(currentIdx + 1) % projects.length] : null;
  const gallery = project.images?.length ? project.images : [project.coverImage];

  const handleSwipeEnd = (_, info) => {
    if (info.offset.x < -60) {
      setLightboxIndex((prev) => (prev + 1) % gallery.length);
    } else if (info.offset.x > 60) {
      setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.28 }}
      className="fixed inset-0 z-[70] overflow-y-auto bg-white"
      data-lenis-prevent
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        <Container className="flex h-[68px] items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF6B1A]">
              {project.category} // {project.year}
            </span>
            <h2 className="truncate font-display text-lg font-semibold text-[#111111] sm:text-xl">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="hidden min-h-[40px] items-center gap-2 rounded-md border border-neutral-200 px-3.5 py-2 text-xs font-medium text-neutral-600 transition-colors hover:border-[#111111] hover:text-[#111111] sm:inline-flex"
              >
                <span>Next Project</span>
                <FiArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-[#111111]"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </div>

      <Container className="py-10 sm:py-14">
        <motion.div
          key={project.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl border border-neutral-200">
            <LazyImage
              src={project.coverImage}
              alt={project.title}
              category={project.category}
              code={project.id.toUpperCase()}
              accentColor={project.palette?.accent}
              className="h-full w-full"
            />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="rounded-xl border border-neutral-200 bg-[#F7F7F6] p-6">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF6B1A]">
                  Project Specifications
                </h3>

                <dl className="mt-4 divide-y divide-neutral-200 text-sm">
                  {[
                    ["Location", project.location],
                    ["Year", project.year],
                    ["Built-Up / Span", project.area],
                    ["Role", project.role],
                    ["Client", project.client],
                    ["Duration", project.duration],
                    ...(project.costRange ? [["Est. Value", project.costRange]] : []),
                  ].map(([dt, dd]) => (
                    <div key={dt} className="flex flex-col gap-1 py-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                        {dt}
                      </dt>
                      <dd className="font-medium text-[#111111]">{dd}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 border-t border-neutral-200 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                    Software &amp; Standards
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[11px] text-[#111111]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-10 lg:col-span-8">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#111111]">
                  Overview
                </h3>
                <p className="mt-3 text-base leading-relaxed text-neutral-600">
                  {project.description}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  { step: "01 // CHALLENGE", body: project.challenges },
                  { step: "02 // SOLUTION", body: project.solution },
                  { step: "03 // RESULT", body: project.result },
                ].map((block) => (
                  <div
                    key={block.step}
                    className="rounded-xl border border-neutral-200 bg-[#F7F7F6] p-5"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF6B1A]">
                      {block.step}
                    </span>
                    <p className="mt-3 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      {block.body}
                    </p>
                  </div>
                ))}
              </div>

              {project.beforeAfter && (
                <div className="rounded-xl border border-neutral-200 bg-[#F7F7F6] p-5 sm:p-6">
                  <h4 className="mb-4 font-display text-lg font-medium text-[#111111]">
                    Before &amp; After Structural Retrofitting
                  </h4>
                  <BeforeAfterSlider
                    beforeImage={project.beforeAfter.beforeImage}
                    afterImage={project.beforeAfter.afterImage}
                    beforeLabel={project.beforeAfter.beforeLabel}
                    afterLabel={project.beforeAfter.afterLabel}
                    title={project.title}
                    category={project.category}
                  />
                </div>
              )}

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="font-display text-lg font-medium text-[#111111]">
                    Site &amp; Engineering Plates
                  </h4>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                    Click to expand
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {gallery.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      data-cursor="OPEN"
                      className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-neutral-200 text-left transition-colors hover:border-[#111111]"
                    >
                      <LazyImage
                        src={imgSrc}
                        alt={`${project.title} plate ${idx + 1}`}
                        category={project.category}
                        code={`PLT-0${idx + 1}`}
                        accentColor={project.palette?.accent}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-[#111111] opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <FiMaximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {nextProject && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                      Continue Exploring
                    </span>
                    <p className="mt-1 font-display text-xl font-medium text-[#111111]">
                      {nextProject.title}
                    </p>
                  </div>

                  <Button onClick={() => onSelectProject(nextProject)} variant="primary" size="md">
                    <span>Next Project</span>
                    <FiArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </Container>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/70 text-white hover:border-white"
            >
              <FiX className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length)
              }
              aria-label="Previous image"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/70 text-white hover:border-white sm:left-6"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={lightboxIndex}
              drag={prefersReducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleSwipeEnd}
              className="relative aspect-[16/10] w-full max-w-4xl cursor-grab overflow-hidden rounded-xl border border-white/20 active:cursor-grabbing"
            >
              <LazyImage
                src={gallery[lightboxIndex]}
                alt={`${project.title} full view ${lightboxIndex + 1}`}
                category={project.category}
                code={`PLT-0${lightboxIndex + 1}`}
                accentColor={project.palette?.accent}
                className="h-full w-full"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => setLightboxIndex((prev) => (prev + 1) % gallery.length)}
              aria-label="Next image"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-black/70 text-white hover:border-white sm:right-6"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>

            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.16em] text-neutral-300">
              {lightboxIndex + 1} / {gallery.length} · Swipe or use arrow keys
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default ProjectDetailModal;
