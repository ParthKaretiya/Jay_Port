import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiArrowRight, FiArrowUpRight, FiFileText } from "react-icons/fi";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Magnetic from "../ui/Magnetic";
import BuildingFallback from "../three/BuildingFallback";
import { useSmoothScroll } from "../layout/SmoothScroll";
import useIsLowEnd from "../../hooks/useIsLowEnd";
import useReducedMotion from "../../hooks/useReducedMotion";
import siteData from "../../data/site";

const BuildingScene = lazy(() => import("../three/BuildingScene"));

/**
 * Clean light-editorial Hero section matching reference UI:
 * - Crisp white canvas with generous negative space
 * - Two-tone Space Grotesk headline (ink + muted slate)
 * - Framed dark obsidian 3D Building showcase panel on the right
 */
export function Hero({ preloaderDone = true }) {
  const sectionRef = useRef(null);
  const linesRef = useRef([]);
  const fadeGroupRef = useRef([]);

  const { scrollTo } = useSmoothScroll();
  const isLowEnd = useIsLowEnd();
  const prefersReducedMotion = useReducedMotion();
  const [towerHovered, setTowerHovered] = useState(false);

  useEffect(() => {
    if (!preloaderDone) return undefined;

    if (prefersReducedMotion) {
      gsap.set(linesRef.current, { yPercent: 0, opacity: 1 });
      gsap.set(fadeGroupRef.current, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        linesRef.current,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 }
      ).fromTo(
        fadeGroupRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 },
        "-=0.45"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone, prefersReducedMotion]);

  const handleScrollLink = (event, target) => {
    event.preventDefault();
    scrollTo(target, { offset: -72 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-4rem)] items-center border-b border-zinc-300 bg-white pt-28 pb-16 lg:pt-28 lg:pb-20"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Compact, Balanced 3-Line Editorial Headline & CTAs */}
          <div className="lg:col-span-6">
            <div
              ref={(el) => (fadeGroupRef.current[0] = el)}
              className="mb-4 inline-flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-600"
            >
              <span className="h-2 w-2 bg-[#FF5A00]" aria-hidden="true" />
              <span className="font-semibold text-[#0A0A0A]">{siteData.fullName}</span>
              <span className="text-zinc-400">/</span>
              <span>{siteData.locationLabel}</span>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,3.6vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A]">
              <span className="block overflow-hidden pb-0.5">
                <span ref={(el) => (linesRef.current[0] = el)} className="block">
                  Jay Karetiya
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span ref={(el) => (linesRef.current[1] = el)} className="block">
                  Practical structures,
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span
                  ref={(el) => (linesRef.current[2] = el)}
                  className="block text-zinc-500"
                >
                  engineered with restraint.
                </span>
              </span>
            </h1>

            <p
              ref={(el) => (fadeGroupRef.current[1] = el)}
              className="mt-5 max-w-lg text-[15px] leading-relaxed text-zinc-600"
            >
              {siteData.heroSubtext}
            </p>

            <div
              ref={(el) => (fadeGroupRef.current[2] = el)}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <Button
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, "#contact")}
                  variant="primary"
                  size="lg"
                >
                  <span>Schedule consultation</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  href="#experience"
                  onClick={(e) => handleScrollLink(e, "#experience")}
                  variant="outline"
                  size="lg"
                  cursorText="VIEW"
                >
                  <span>View experience</span>
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  href={siteData.about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  cursorText="PDF"
                >
                  <FiFileText className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
                  <span>View Resume</span>
                </Button>
              </Magnetic>
            </div>

            {/* Crisp Key Metrics Strip */}
            <div
              ref={(el) => (fadeGroupRef.current[3] = el)}
              className="mt-10 grid grid-cols-3 gap-6 border-t border-zinc-300 pt-5"
            >
              <div>
                <p className="font-display text-2xl font-semibold text-[#0A0A0A]">1 yr</p>
                <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  Civil Engineering
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#0A0A0A]">1 yr</p>
                <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  Diamond Industry
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#0A0A0A]">LDCE &apos;26</p>
                <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  B.E. Civil Grad
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Light-Studio 3D Skyscraper Maquette Card */}
          <div className="lg:col-span-6">
            <div className="relative h-[400px] overflow-hidden rounded-sm border border-zinc-300 bg-[#F5F5F4] sm:h-[470px] lg:h-[540px]">
              <div className="pointer-events-none absolute left-5 right-5 top-4 z-20 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                <span>{isLowEnd ? "CAD ELEVATION // LITE" : "STRUCTURAL MODEL // 3D"}</span>
                <span className={towerHovered ? "text-[#FF5A00]" : "text-[#0A0A0A]"}>
                  {isLowEnd
                    ? "IS 456:2000"
                    : towerHovered
                    ? "ILLUMINATION: ON"
                    : "HOVER TO INSPECT"}
                </span>
              </div>

              {isLowEnd ? (
                <BuildingFallback />
              ) : (
                <Suspense fallback={<BuildingFallback />}>
                  <BuildingScene onHoverChange={setTowerHovered} />
                </Suspense>
              )}

              <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex items-center justify-between border-t border-zinc-300 pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                <span>{siteData.licenseNo}</span>
                <span>{siteData.address.coordinates}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
