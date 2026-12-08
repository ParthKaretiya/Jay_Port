import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCheckSquare, FiDownload } from "react-icons/fi";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Magnetic from "../ui/Magnetic";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp, maskReveal, parallax, staggerChildren } from "../../utils/animations";
import useReducedMotion from "../../hooks/useReducedMotion";
import siteData from "../../data/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * Light-editorial About & Credibility Section.
 */
export function About() {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const badgeRef = useRef(null);
  const bioRef = useRef(null);
  const skillsGridRef = useRef(null);
  const chipsWrapRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const cleanups = [];

    cleanups.push(
      maskReveal(portraitWrapRef.current, { scope: sectionRef, direction: "bottom", duration: 1.0 })
    );
    cleanups.push(
      parallax(badgeRef.current, { scope: sectionRef, trigger: portraitWrapRef.current, yPercent: -14 })
    );
    cleanups.push(
      fadeUp(bioRef.current?.querySelectorAll("[data-bio-item]"), {
        scope: sectionRef,
        trigger: bioRef.current,
        stagger: 0.1,
      })
    );
    cleanups.push(
      staggerChildren(chipsWrapRef.current, "[data-chip]", {
        scope: sectionRef,
        stagger: 0.04,
        y: 14,
      })
    );

    const barCtx = gsap.context(() => {
      const bars = skillsGridRef.current?.querySelectorAll("[data-skill-fill]");
      if (!bars || !bars.length) return;

      if (prefersReducedMotion) {
        gsap.set(bars, { scaleX: 1 });
        return;
      }

      gsap.fromTo(
        bars,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsGridRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, sectionRef);

    cleanups.push(barCtx);
    return () => cleanups.forEach((ctx) => ctx?.revert());
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-x-clip border-b border-zinc-300 bg-white py-24 sm:py-32"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Sticky Framed Portrait + Floating Experience Badge */}
          <div className="relative pb-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-sm border border-zinc-300 bg-zinc-50 p-2.5">
                <div
                  ref={portraitWrapRef}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#0B0E14]"
                >
                  {!imgError ? (
                    <img
                      src={siteData.about.portraitUrl}
                      alt={`${siteData.fullName} — ${siteData.title}`}
                      onError={() => setImgError(true)}
                      loading="lazy"
                      width={800}
                      height={1000}
                      className="h-full w-full object-cover object-[50%_42%] transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-[#0F2027] via-[#1B2B34] to-[#0F171E] p-6 text-white">
                      <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                        <span>FIG. 01 // PORTRAIT</span>
                        <span>{siteData.monogram}</span>
                      </div>

                      <svg
                        viewBox="0 0 200 240"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-56 w-48 opacity-90"
                        aria-hidden="true"
                      >
                        <circle cx="100" cy="76" r="34" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
                        <path d="M64 70C64 46 80 32 100 32C120 32 136 46 136 70" stroke="#FF6B1A" strokeWidth="2.5" />
                        <path d="M56 70H144" stroke="#FF6B1A" strokeWidth="2.5" />
                        <path d="M36 210C36 160 62 132 100 132C138 132 164 160 164 210" stroke="#60A5FA" strokeWidth="1.5" />
                      </svg>

                      <div className="w-full border-t border-white/10 pt-3 text-center">
                        <p className="font-display text-lg font-medium text-white">
                          {siteData.fullName}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                          {siteData.city}, {siteData.country}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div
                ref={badgeRef}
                className="absolute bottom-2 right-4 z-20 rounded-sm border border-[#0A0A0A] bg-white px-5 py-3.5 sm:-right-4"
              >
                <div className="font-display text-3xl font-semibold leading-none text-[#0A0A0A]">
                  1<span className="text-[#FF5A00]">+</span>1
                </div>
                <div className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600">
                  Yrs Civil · Diamond
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Bio, Signature, Resume CTA, Skills */}
          <div ref={bioRef} className="lg:col-span-7">
            <SectionHeading
              label="ABOUT"
              title="Civil Engineering rigor."
              mutedTitle="Family Diamond heritage."
            />

            <div className="mt-7 space-y-4">
              {siteData.about.paragraphs.map((para, index) => (
                <p
                  key={index}
                  data-bio-item
                  className="text-sm leading-relaxed text-zinc-600 sm:text-[15px]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div
              data-bio-item
              className="mt-8 flex flex-wrap items-center justify-between gap-6 border-y border-dashed border-neutral-200 py-6"
            >
              <div>
                <svg
                  width="170"
                  height="40"
                  viewBox="0 0 175 42"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label={`${siteData.name} signature`}
                  className="text-[#111111]"
                >
                  <path
                    d="M8 28C16 14 22 6 24 24C25 32 14 37 10 32M30 26C36 16 42 18 44 26C47 16 54 18 56 26C62 12 72 8 70 28C74 20 84 18 88 26C95 16 106 16 112 26C118 18 128 18 134 25C142 18 154 20 166 22"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  {siteData.fullName} — Civil Engineer &amp; Business Partner
                </p>
              </div>

              <Magnetic>
                <Button href={siteData.about.resumeUrl} download variant="primary" size="md">
                  <FiDownload className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </Button>
              </Magnetic>
            </div>

            {/* Technical Proficiency Bars */}
            <div ref={skillsGridRef} className="mt-9">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  Core Engineering Proficiency
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  IS-CODE &amp; BIM
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {siteData.about.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-sm border border-zinc-300 bg-zinc-50 p-3.5"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#0A0A0A]">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs font-medium text-zinc-700">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden bg-zinc-200">
                      <div
                        data-skill-fill
                        className="h-full origin-left bg-[#0A0A0A] will-change-transform"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Software Chips */}
            <div ref={chipsWrapRef} className="mt-8">
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                Software &amp; Toolset
              </span>
              <div className="flex flex-wrap gap-2">
                {siteData.about.softwareChips.map((tool) => (
                  <span
                    key={tool}
                    data-chip
                    className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5 font-mono text-xs text-neutral-700 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#111111]"
                  >
                    <FiCheckSquare className="h-3.5 w-3.5 text-[#FF6B1A]" aria-hidden="true" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
