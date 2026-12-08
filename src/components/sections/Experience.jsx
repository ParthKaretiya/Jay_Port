import React, { Suspense, lazy, useState } from "react";
import { FiAward, FiBookOpen, FiBriefcase, FiCheck, FiHexagon, FiMapPin } from "react-icons/fi";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import DiamondFallback from "../three/DiamondFallback";
import timelineData from "../../data/timeline";
import useIsLowEnd from "../../hooks/useIsLowEnd";
import useReducedMotion from "../../hooks/useReducedMotion";

const DiamondScene = lazy(() => import("../three/DiamondScene"));

function CertificationBadge({ cert }) {
  const [flipped, setFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      onClick={() => setFlipped((prev) => !prev)}
      aria-pressed={flipped}
      className="group relative h-44 w-full text-left focus-visible:outline-none [perspective:1000px]"
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 ease-machinery [transform-style:preserve-3d] ${
          !prefersReducedMotion && flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className="absolute inset-0 flex flex-col justify-between rounded-sm border border-zinc-300 bg-white p-5 transition-colors group-hover:border-[#0A0A0A] [backface-visibility:hidden]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5A00]">
              {cert.code}
            </span>
            <FiAward className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          </div>

          <div>
            <h4 className="font-display text-base font-medium leading-snug text-[#0A0A0A]">
              {cert.title}
            </h4>
            <p className="mt-1 font-mono text-[11px] text-zinc-500">{cert.issuer}</p>
          </div>

          <div className="flex items-center justify-between border-t border-dashed border-zinc-200 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
            <span>{cert.year}</span>
            <span>Hover / Tap</span>
          </div>
        </div>

        <div
          className={`absolute inset-0 flex flex-col justify-between rounded-sm border border-[#0A0A0A] bg-[#0A0A0A] p-5 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] ${
            prefersReducedMotion && flipped ? "!transform-none z-10" : ""
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5A00]">
            <span>Verified Credential</span>
            <span>{cert.year}</span>
          </div>

          <p className="text-xs leading-relaxed text-zinc-200">{cert.credentialNote}</p>

          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            {cert.issuer}
          </span>
        </div>
      </div>
    </button>
  );
}

/**
 * Experience, Education, Interactive 3D Diamond Showcase & Certifications Section.
 */
export function Experience() {
  const isLowEnd = useIsLowEnd();
  const [diamondHovered, setDiamondHovered] = useState(false);

  return (
    <section
      id="experience"
      className="border-b border-zinc-300 bg-[#FAFAFA] py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label="EXPERIENCE & CREDENTIALS"
          title="Civil Engineering career."
          mutedTitle="Family Diamond Business."
          subtitle="Two separate commitments: 1 year of Civil Engineering (following his B.E. from L.D. College of Engineering, 2026) and an independent family Diamond Business with his father, Mr. Ashokbhai Karetiya."
        />

        {/* Featured 3D Diamond Experience Showcase */}
        <div className="mt-12 grid items-center gap-8 rounded-sm border border-zinc-300 bg-white p-6 lg:grid-cols-12 lg:p-8">
          {/* Interactive 3D Brilliant-Cut Diamond Stage */}
          <div className="relative h-[260px] overflow-hidden rounded-sm border border-zinc-300 bg-[#F5F5F4] sm:h-[300px] lg:col-span-5">
            <div className="pointer-events-none absolute left-4 right-4 top-3 z-20 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              <span>DIAMOND OPS // 3D CUT</span>
              <span className={diamondHovered ? "text-[#FF5A00]" : "text-[#0A0A0A]"}>
                {isLowEnd
                  ? "IOR 2.417"
                  : diamondHovered
                  ? "PRISM ACTIVE"
                  : "HOVER TO INSPECT"}
              </span>
            </div>

            {isLowEnd ? (
              <DiamondFallback />
            ) : (
              <Suspense fallback={<DiamondFallback />}>
                <DiamondScene onHoverChange={setDiamondHovered} />
              </Suspense>
            )}

            <div className="pointer-events-none absolute inset-x-4 bottom-3 z-20 flex items-center justify-between border-t border-zinc-300 pt-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
              <span>BHAVNAGAR · JASDAN · AMRELI · SURAT</span>
              <span>IOR 2.417</span>
            </div>
          </div>

          {/* Diamond Industry Narrative & Metrics */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A00]">
              <FiHexagon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>FAMILY DIAMOND BUSINESS · WITH MR. ASHOKBHAI KARETIYA</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A0A0A]">
              Independent diamond trading &amp; quality grading across Saurashtra and Surat.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Separate from his Civil Engineering profession, Jay runs the family Diamond
              Business alongside his father,{" "}
              <strong className="font-semibold text-[#0A0A0A]">
                Mr. Ashokbhai Karetiya
              </strong>
              , managing 4Cs assortment, 10x loupe inspection, jangad movement, and B2B
              wholesale trade across{" "}
              <strong className="font-medium text-[#0A0A0A]">
                Bhavnagar, Jasdan, Amreli, and Surat
              </strong>
              .
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "4 Hubs", v: "Bhavnagar–Surat" },
                { k: "4Cs", v: "Cut & Clarity QA" },
                { k: "10x", v: "Loupe Inspection" },
                { k: "100%", v: "Jangad & Vault Ops" },
              ].map((stat) => (
                <div
                  key={stat.k}
                  className="rounded-sm border border-zinc-200 bg-zinc-50 px-3 py-2.5"
                >
                  <div className="font-display text-lg font-semibold text-[#0A0A0A]">
                    {stat.k}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Career Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 border-b border-dashed border-zinc-300 pb-3">
              <FiBriefcase className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]">
                Career History (Civil + Diamond)
              </h3>
            </div>

            <div className="relative space-y-5 border-l border-zinc-300 pl-6">
              {timelineData.experience.map((job) => (
                <article
                  key={job.id}
                  className="group relative rounded-sm border border-zinc-300 bg-white p-6 transition-colors hover:border-[#0A0A0A]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-7 h-2 w-2 rounded-full bg-zinc-400 transition-colors group-hover:bg-[#FF5A00]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                      {job.track}
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5A00]">
                      {job.years}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                    <FiMapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{job.location}</span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-semibold text-[#0A0A0A]">
                    {job.role}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">{job.company}</p>

                  <ul className="mt-4 space-y-2">
                    {job.achievements.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm"
                      >
                        <FiCheck
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A00]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5 border-b border-dashed border-zinc-300 pb-3">
              <FiBookOpen className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]">
                Education
              </h3>
            </div>

            <div className="relative space-y-5 border-l border-zinc-300 pl-6">
              {timelineData.education.map((edu) => (
                <article
                  key={edu.id}
                  className="group relative rounded-sm border border-zinc-300 bg-white p-6 transition-colors hover:border-[#0A0A0A]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-7 h-2 w-2 rounded-full bg-zinc-400 transition-colors group-hover:bg-[#0A0A0A]"
                  />

                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    {edu.years}
                  </span>

                  <h4 className="mt-2 font-display text-lg font-semibold text-[#0A0A0A]">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-zinc-800">{edu.institution}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{edu.location}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {edu.details}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Certifications &amp; Core Credentials
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Hover or tap card to verify
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {timelineData.certifications.map((cert) => (
              <CertificationBadge key={cert.id} cert={cert} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Experience;
