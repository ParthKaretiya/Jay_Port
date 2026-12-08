import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import useIsLowEnd from "../../hooks/useIsLowEnd";
import useReducedMotion from "../../hooks/useReducedMotion";

const ScrollBuildingCanvas = lazy(() => import("../three/ScrollBuildingCanvas"));

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    code: "01",
    title: "Survey",
    subtitle: "Geotechnical soil bearing verification, total-station boundary grid, and datum elevation setup.",
    spec: "SPT + BENCHMARK +0.00M",
  },
  {
    code: "02",
    title: "Design",
    subtitle: "CAD structural framing, STAAD Pro / ETABS seismic load modeling, and IS 456:2000 reinforcement detailing.",
    spec: "G+7 RCC MOMENT FRAME",
  },
  {
    code: "03",
    title: "Foundation",
    subtitle: "Excavation shoring, PCC leveling course, isolated & raft footings, and grade-level plinth beams.",
    spec: "M30 CONCRETE // FE-550D",
  },
  {
    code: "04",
    title: "Structure",
    subtitle: "Disciplined floor-by-floor column casting, slab shuttering audits, and shear-core alignment.",
    spec: "SPAN 12.50 M CLEAR",
  },
  {
    code: "05",
    title: "Handover",
    subtitle: "Ultrasonic pulse testing, waterproofing checks, as-built drawings, and final structural certification.",
    spec: "QA/QC 100% VERIFIED",
  },
];

/**
 * Light-mode editorial Blueprint-to-Building reveal section with pinned ScrollTrigger
 * and crisp dark architectural showcase viewport on the right.
 */
export function BlueprintReveal() {
  const sectionRef = useRef(null);
  const blueprintLayerRef = useRef(null);
  const dimsLayerRef = useRef(null);
  const renderedLayerRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const [activeStage, setActiveStage] = useState(0);
  const [use3DMode, setUse3DMode] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const isLowEnd = useIsLowEnd();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Full scrubbed ScrollTrigger across both desktop & mobile (100svh prevents mobile URL-bar jump)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (prefersReducedMotion) {
      setActiveStage(4);
      scrollProgressRef.current = 1;
      return undefined;
    }

    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      const drawPaths = section.querySelectorAll("[data-draw-path]");
      drawPaths.forEach((path) => {
        if (typeof path.getTotalLength === "function") {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      gsap.set(dimsLayerRef.current, { opacity: 0, y: 12 });
      gsap.set(renderedLayerRef.current, { opacity: 0, scale: 0.97 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: isMobile ? "+=1400" : "+=2000",
          pin: true,
          scrub: 1.25,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${p})`;
            }

            const stageIdx = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));
            setActiveStage(stageIdx);
          },
        },
      });

      tl.to(drawPaths, {
        strokeDashoffset: 0,
        duration: 1.0,
        stagger: 0.03,
        ease: "none",
      })
        .to(
          dimsLayerRef.current,
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.35"
        )
        .to(renderedLayerRef.current, {
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: "power2.out",
        })
        .to(
          blueprintLayerRef.current,
          { opacity: 0.16, duration: 0.9, ease: "none" },
          "<"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const current = STAGES[activeStage] || STAGES[0];

  return (
    <section
      id="blueprint-reveal"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-neutral-200/80 bg-[#FAFAFA] py-10 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            label="BLUEPRINT TO STRUCTURE"
            title="From CAD line"
            mutedTitle="to concrete core."
          />

          {!isLowEnd && !prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setUse3DMode((prev) => !prev)}
              className={`min-h-[40px] rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
                use3DMode
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-neutral-200 bg-white text-[#111111] hover:border-[#111111]"
              }`}
            >
              {use3DMode ? "Mode: 3D Scroll Tower" : "Switch to 3D Scroll Mode"}
            </button>
          )}
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: Clean Editorial Stage Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-sm border border-zinc-300 bg-white p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-0 top-6 w-[2px] bg-zinc-200"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-top bg-[#FF5A00]"
                  style={{
                    transform: prefersReducedMotion ? "scaleY(1)" : "scaleY(0)",
                  }}
                />
              </div>

              <div className="mb-3 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.16em]">
                <span className="text-[#FF5A00]">STAGE {current.code} / 05</span>
                <span className="text-zinc-500">{current.spec}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#0A0A0A] sm:text-3xl">
                {current.code}. {current.title}
              </h3>

              <p className="mt-2.5 min-h-[3.25rem] text-sm leading-relaxed text-zinc-600">
                {current.subtitle}
              </p>

              <ol className="mt-6 space-y-2.5 border-t border-zinc-200 pt-5">
                {STAGES.map((stage, idx) => {
                  const isActive = idx === activeStage;
                  const isPassed = idx < activeStage;

                  return (
                    <li
                      key={stage.code}
                      className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? "font-semibold text-[#0A0A0A]"
                          : isPassed
                          ? "text-zinc-700"
                          : "text-zinc-400"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-1.5 w-1.5 ${
                            isActive
                              ? "bg-[#FF5A00]"
                              : isPassed
                              ? "bg-[#0A0A0A]"
                              : "bg-zinc-300"
                          }`}
                        />
                        <span>
                          {stage.code} {stage.title}
                        </span>
                      </span>
                      <span>{isActive ? "ACTIVE" : isPassed ? "DONE" : "—"}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* RIGHT: Light-Studio CAD Drafting Sheet / 3D Scroll Tower */}
          <div className="bg-blueprint-grid relative h-[320px] overflow-hidden rounded-sm border border-zinc-300 bg-[#F5F5F4] sm:h-[420px] lg:col-span-7 lg:h-[480px]">
            {use3DMode && !isLowEnd && !prefersReducedMotion ? (
              <div className="relative h-full w-full">
                <div className="pointer-events-none absolute left-4 top-3 z-10 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-600">
                  3D SCROLL MODE // FLOOR COUNT SYNCED TO SCROLL
                </div>
                <Suspense fallback={null}>
                  <ScrollBuildingCanvas progressRef={scrollProgressRef} isInView={isInView} />
                </Suspense>
              </div>
            ) : (
              <div className="relative flex h-full w-full items-center justify-center p-6">
                <svg
                  ref={blueprintLayerRef}
                  viewBox="0 0 640 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 h-full w-full p-6"
                  aria-hidden="true"
                >
                  <path data-draw-path d="M40 385H600" stroke="#0A0A0A" strokeWidth="1.5" />
                  <path data-draw-path d="M120 385V95H310V385" stroke="#2563EB" strokeWidth="2" />
                  <path data-draw-path d="M165 95V62H265V95" stroke="#2563EB" strokeWidth="1.5" />
                  {[136, 177, 218, 259, 300, 341].map((y) => (
                    <path key={y} data-draw-path d={`M120 ${y}H310`} stroke="#2563EB" strokeWidth="1" strokeOpacity="0.85" />
                  ))}
                  {[165, 215, 265].map((x) => (
                    <path key={x} data-draw-path d={`M${x} 95V385`} stroke="#2563EB" strokeWidth="1" strokeOpacity="0.7" />
                  ))}
                  <path data-draw-path d="M380 120H560V300H380V120Z" stroke="#2563EB" strokeWidth="1.75" />
                  <path data-draw-path d="M440 120V300M500 120V300M380 180H560M380 240H560" stroke="#2563EB" strokeWidth="1" strokeOpacity="0.7" />
                  <path data-draw-path d="M446 186H494V234H446V186Z" stroke="#FF5A00" strokeWidth="2" />
                </svg>

                <div ref={dimsLayerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 p-6">
                  <div className="absolute left-6 top-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#2563EB]">
                    DWG NO: JK-STR-04 // RCC FRAME
                  </div>
                  <div className="absolute right-6 top-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#FF5A00]">
                    G+7 FLOORS · 12.50 M SPAN
                  </div>
                </div>

                <svg
                  ref={renderedLayerRef}
                  viewBox="0 0 640 440"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative z-10 h-full w-full p-6"
                  aria-hidden="true"
                >
                  {/* Dark concrete plinth & white/slate tower elevation */}
                  <rect x="92" y="365" width="246" height="20" fill="#18181B" />
                  <rect x="120" y="95" width="190" height="270" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.75" />
                  <rect x="165" y="62" width="100" height="33" fill="#18181B" stroke="#FF5A00" strokeWidth="1.5" />
                  {[108, 148, 188, 228, 268, 308].map((y, idx) => (
                    <g key={y}>
                      <rect x="120" y={y + 26} width="190" height="6" fill="#18181B" />
                      <rect
                        x="132"
                        y={y}
                        width="166"
                        height="20"
                        fill={idx % 2 === 0 ? "#CBD5E1" : "#E4E4E7"}
                        stroke="#94A3B8"
                        strokeWidth="0.75"
                      />
                      {[165, 215, 265].map((mx) => (
                        <line key={mx} x1={mx} y1={y} x2={mx} y2={y + 20} stroke="#18181B" strokeWidth="1.5" />
                      ))}
                    </g>
                  ))}
                  {/* Safety Orange vertical structural fin */}
                  <rect x="304" y="95" width="6" height="270" fill="#FF5A00" />

                  {/* Crisp White Structural Spec Card */}
                  <rect x="372" y="132" width="210" height="156" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.25" />
                  <text x="392" y="164" fill="#FF5A00" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" letterSpacing="2">
                    STRUCTURAL SPEC
                  </text>
                  <text x="392" y="194" fill="#0A0A0A" fontFamily="Space Grotesk, sans-serif" fontSize="18" fontWeight="700">
                    G+7 RCC TOWER
                  </text>
                  <text x="392" y="222" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    CLEAR SPAN: 12.50 M
                  </text>
                  <text x="392" y="244" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontSize="11">
                    CONCRETE: M30 / FE-550D
                  </text>
                  <text x="392" y="266" fill="#2563EB" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                    IS 456 &amp; IS 1893 COMPLIANT
                  </text>
                </svg>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default BlueprintReveal;
