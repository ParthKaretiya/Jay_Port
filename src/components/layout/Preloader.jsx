import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import siteData from "../../data/site";

const MIN_DISPLAY_DESKTOP_MS = 1200;
const MIN_DISPLAY_MOBILE_MS = 850;
const TOTAL_FLOORS = 12;

const BOOT_PHASES = [
  { max: 25, code: "01", label: "CALIBRATING DATUM & SOIL GRID" },
  { max: 55, code: "02", label: "ASSEMBLING RCC MOMENT FRAME" },
  { max: 85, code: "03", label: "TENSIONING STRUCTURAL CORES" },
  { max: 100, code: "04", label: "VERIFYING IS-456 COMPLIANCE" },
];

function getPhase(pct) {
  return BOOT_PHASES.find((p) => pct <= p.max) || BOOT_PHASES[BOOT_PHASES.length - 1];
}

/**
 * Light-Editorial Pro Architectural Preloader matching the main website theme:
 * - Crisp white 4-column mechanical shutter panels with 1px hairline borders
 * - Prominent "Jay Karetiya" identity lockup + live CAD drafting elevation
 * - Giant tabular progress counter + 4-phase engineering boot status
 * - Staggered upward GSAP shutter reveal
 */
export function Preloader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const rootRef = useRef(null);
  const hudRef = useRef(null);
  const sliceLineRef = useRef(null);
  const shutterColsRef = useRef([]);
  const hasExitedRef = useRef(false);
  const rafRef = useRef(null);

  const runExitSequence = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      setIsDone(true);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setIsDone(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        sliceLineRef.current,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, duration: 0.35, ease: "power3.inOut" }
      )
        .to(
          hudRef.current,
          { opacity: 0, y: -18, duration: 0.3, ease: "power3.out" },
          "-=0.12"
        )
        .to(sliceLineRef.current, { opacity: 0, duration: 0.18 }, "<")
        .to(
          shutterColsRef.current,
          {
            yPercent: -102,
            duration: 0.85,
            stagger: { amount: 0.22, from: "center" },
            ease: "expo.inOut",
          },
          "-=0.08"
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete, prefersReducedMotion]);

  useEffect(() => {
    const isCrawlerOrAutomated =
      typeof navigator !== "undefined" &&
      (/bot|crawl|spider|slurp|googlebot|bingbot|lighthouse|pagespeed|headless/i.test(
        navigator.userAgent
      ) ||
        Boolean(navigator.webdriver));

    if (prefersReducedMotion || isCrawlerOrAutomated) {
      setProgress(100);
      setIsDone(true);
      onComplete?.();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const isMobileScreen = window.innerWidth < 768;
    const minDisplayMs = isMobileScreen ? MIN_DISPLAY_MOBILE_MS : MIN_DISPLAY_DESKTOP_MS;

    let assetsLoaded = document.readyState === "complete";
    let fontsLoaded = false;
    const startTime = performance.now();

    const handleWindowLoad = () => {
      assetsLoaded = true;
    };

    if (!assetsLoaded) {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsLoaded = true;
      });
    } else {
      fontsLoaded = true;
    }

    const fallbackTimer = setTimeout(() => {
      assetsLoaded = true;
      fontsLoaded = true;
    }, 3200);

    const tick = (now) => {
      if (hasExitedRef.current) return;

      const elapsed = now - startTime;
      const linearT = Math.min(1, elapsed / minDisplayMs);
      const easedT = 1 - Math.pow(1 - linearT, 2.2);
      const ready = assetsLoaded && fontsLoaded;

      const target = ready ? easedT * 100 : Math.min(93, easedT * 93);
      const rounded = Math.round(target);
      setProgress(rounded);

      if (ready && linearT >= 1) {
        setProgress(100);
        runExitSequence();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearTimeout(fallbackTimer);
      window.removeEventListener("load", handleWindowLoad);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion, onComplete, runExitSequence]);

  if (isDone) return null;

  const activePhase = getPhase(progress);
  const builtFloors = Math.round((progress / 100) * TOTAL_FLOORS);
  const craneSwing = (progress / 100) * 18 - 9;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio for ${siteData.fullName}: ${progress}%`}
      className="fixed inset-0 z-[100] overflow-hidden touch-none select-none"
    >
      {/* 4 Staggered White Editorial Shutter Columns */}
      <div className="absolute inset-0 grid grid-cols-4">
        {[0, 1, 2, 3].map((colIdx) => (
          <div
            key={colIdx}
            ref={(el) => (shutterColsRef.current[colIdx] = el)}
            className={`relative h-full bg-white will-change-transform ${
              colIdx < 3 ? "border-r border-zinc-200" : ""
            }`}
          >
            {/* Subtle CAD horizontal drafting lines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, rgba(10,10,10,0.035) 1px, transparent 1px)",
                backgroundSize: "100% 48px",
              }}
            />
          </div>
        ))}
      </div>

      {/* Horizontal Laser Slice Rule */}
      <div
        ref={sliceLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[2px] origin-left scale-x-0 bg-[#0A0A0A]"
      />

      {/* Foreground Telemetry & CAD HUD */}
      <div
        ref={hudRef}
        className="relative z-20 flex h-full flex-col justify-between p-5 text-[#0A0A0A] sm:p-8 lg:p-10"
      >
        {/* TOP TELEMETRY BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-300 pb-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#FF5A00]" aria-hidden="true" />
            <span className="font-semibold text-[#0A0A0A]">JAY KARETIYA</span>
            <span className="hidden sm:inline text-zinc-400">|</span>
            <span className="hidden sm:inline">{siteData.title}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline">{siteData.address.coordinates}</span>
            <span className="text-[#0A0A0A]">{siteData.city.toUpperCase()}, INDIA</span>
          </div>
        </div>

        {/* CENTER ARCHITECTURAL DRAFTING STAGE */}
        <div className="mx-auto grid w-full max-w-5xl items-center gap-8 lg:grid-cols-12">
          {/* Left: Precision Blueprint Elevation Rising */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative w-full max-w-[330px] rounded-sm border border-zinc-300 bg-zinc-50 p-5">
              {/* Sharp CAD Corner Ticks */}
              <span aria-hidden="true" className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-[#0A0A0A]" />
              <span aria-hidden="true" className="absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-[#0A0A0A]" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-[#0A0A0A]" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#0A0A0A]" />

              <div className="mb-3 flex items-center justify-between font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                <span>ELEV. +64.0 M</span>
                <span className="text-[#FF5A00]">GRID 24M × 24M</span>
              </div>

              <svg
                viewBox="0 0 260 250"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="mx-auto h-52 w-full sm:h-60"
              >
                <line x1="130" y1="8" x2="130" y2="236" stroke="#2563EB" strokeOpacity="0.3" strokeDasharray="3 3" />
                <line x1="20" y1="224" x2="240" y2="224" stroke="#0A0A0A" strokeWidth="1.25" />

                {/* Adjacent context outlines */}
                <rect x="28" y="136" width="38" height="88" stroke="#A1A1AA" strokeWidth="1" fill="#FFFFFF" />
                <rect x="194" y="152" width="38" height="72" stroke="#A1A1AA" strokeWidth="1" fill="#FFFFFF" />

                {/* Main Tower Frame */}
                <rect x="82" y="42" width="96" height="182" stroke="#0A0A0A" strokeWidth="1.5" fill="#FFFFFF" />

                {/* 12 Structural Stories Rising Sequentially */}
                {Array.from({ length: TOTAL_FLOORS }).map((_, idx) => {
                  const floorNum = idx + 1;
                  const y = 224 - floorNum * 15 - 2;
                  const active = floorNum <= builtFloors;

                  return (
                    <g key={floorNum}>
                      <rect
                        x="86"
                        y={y}
                        width="88"
                        height="11"
                        fill={active ? "#0A0A0A" : "#F4F4F5"}
                        stroke={active ? "#0A0A0A" : "#D4D4D8"}
                        strokeWidth="0.75"
                      />
                      <line x1="115" y1={y} x2="115" y2={y + 11} stroke="#FFFFFF" strokeOpacity={active ? 0.35 : 0.8} strokeWidth="1" />
                      <line x1="145" y1={y} x2="145" y2={y + 11} stroke="#FFFFFF" strokeOpacity={active ? 0.35 : 0.8} strokeWidth="1" />
                    </g>
                  );
                })}

                {/* Dynamic Rooftop Tower Crane */}
                <g transform={`translate(0, ${Math.max(0, 100 - progress) * 0.25})`}>
                  <line x1="148" y1="42" x2="148" y2="16" stroke="#0A0A0A" strokeWidth="1.5" />
                  <line
                    x1="122"
                    y1={20 - craneSwing * 0.12}
                    x2="196"
                    y2={14 + craneSwing * 0.12}
                    stroke="#FF5A00"
                    strokeWidth="2"
                  />
                  <line x1="184" y1={15 + craneSwing * 0.1} x2="184" y2="34" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="184" cy="36" r="2.2" fill="#FF5A00" />
                </g>

                {/* Active Horizontal Laser Scan Datum */}
                <line
                  x1="20"
                  y1={224 - (progress / 100) * 182}
                  x2="240"
                  y2={224 - (progress / 100) * 182}
                  stroke="#FF5A00"
                  strokeWidth="1.25"
                  strokeDasharray="4 2"
                />
              </svg>
            </div>
          </div>

          {/* Right: Jay Karetiya Lockup + Giant Counter + Phase Log */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4">
              <p className="font-display text-2xl font-semibold tracking-tight text-[#0A0A0A] sm:text-3xl">
                Mr. Jay Karetiya
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {siteData.title} · {siteData.licenseNo}
              </p>
            </div>

            <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#FF5A00]">
              <span>PHASE {activePhase.code}</span>
              <span className="text-zinc-300">//</span>
              <span className="text-zinc-600">{activePhase.label}</span>
            </div>

            <div className="flex items-baseline gap-2 font-display font-bold leading-none tracking-tighter tabular-nums">
              <span className="text-[clamp(4.25rem,10.5vw,7.5rem)] text-[#0A0A0A]">
                {String(progress).padStart(2, "0")}
              </span>
              <span className="text-3xl text-[#FF5A00] sm:text-4xl">%</span>
            </div>

            <div className="mt-5 h-[3px] w-full bg-zinc-200">
              <div
                className="h-full bg-[#0A0A0A] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {BOOT_PHASES.map((phase) => {
                const isReached = progress >= phase.max - 20;
                return (
                  <div
                    key={phase.code}
                    className={`rounded-sm border px-2.5 py-2 font-mono text-[9px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isReached
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                        : "border-zinc-300 bg-zinc-50 text-zinc-500"
                    }`}
                  >
                    <span className={isReached ? "text-[#FF5A00]" : "text-zinc-400"}>
                      {phase.code}
                    </span>
                    <span className="mt-0.5 block truncate">{phase.label.split(" ")[0]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM STATUS & SKIP BUTTON */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-300 pt-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
          <span>
            STRUCTURAL SYSTEM: <span className="text-[#0A0A0A]">IS 456 &amp; IS 1893</span>
          </span>

          <button
            type="button"
            onClick={runExitSequence}
            className="min-h-[40px] rounded-sm border border-zinc-300 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
          >
            Skip Intro →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
