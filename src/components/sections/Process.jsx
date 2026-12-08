import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCheckCircle,
  FiCompass,
  FiFileText,
  FiGrid,
  FiLayers,
  FiShield,
} from "react-icons/fi";
import Container from "../ui/Container";
import useReducedMotion from "../../hooks/useReducedMotion";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Site Survey & Soil",
    description:
      "Every build starts with total-station leveling, borehole SPT geotechnical verification, and clear site constraints aligned with project budgets.",
    panelEyebrow: "Phase 01",
    panelTitle: "Site & Soil Plan",
    panelSubtitle: "Geotechnical baseline for zero-settlement design",
    Icon: FiCompass,
    pillars: [
      {
        title: "Geotechnical Testing",
        body: "Verify safe bearing capacity & groundwater table before footing sizing.",
        Icon: FiCompass,
      },
      {
        title: "Boundary & Datum",
        body: "Total-station grid demarcation ensuring millimeter-accurate column axes.",
        Icon: FiFileText,
      },
    ],
  },
  {
    number: "02",
    title: "Structural Design",
    description:
      "3D seismic modeling in ETABS & STAAD.Pro, member optimization, and clash-free GFC reinforcement drawings compliant with IS codes.",
    panelEyebrow: "Phase 02",
    panelTitle: "Structural Modeling",
    panelSubtitle: "IS 456 & IS 1893 Zone III seismic resilience",
    Icon: FiLayers,
    pillars: [
      {
        title: "ETABS / STAAD Analysis",
        body: "Lateral drift, wind, and gravity load paths simulated across every story.",
        Icon: FiLayers,
      },
      {
        title: "Optimized BBS",
        body: "Clean bar-bending schedules minimizing steel wastage by 8–12%.",
        Icon: FiGrid,
      },
    ],
  },
  {
    number: "03",
    title: "Approvals & Estimation",
    description:
      "Municipal structural stability submissions, item-wise BOQs, and MS Project / P6 baseline schedules for transparent cost control.",
    panelEyebrow: "Phase 03",
    panelTitle: "BOQ & Scheduling",
    panelSubtitle: "Granular cost forecasting before groundbreak",
    Icon: FiFileText,
    pillars: [
      {
        title: "Transparent BOQ",
        body: "Line-by-line cement, steel, and shuttering quantities with zero surprises.",
        Icon: FiFileText,
      },
      {
        title: "CPM Master Schedule",
        body: "Milestone procurement and concreting cycles tracked weekly.",
        Icon: FiCompass,
      },
    ],
  },
  {
    number: "04",
    title: "Foundation & Core",
    description:
      "Excavation shoring, anti-termite PCC beds, footing rebar cover audits, and waterproof retaining walls inspected prior to every pour.",
    panelEyebrow: "Phase 04",
    panelTitle: "Substructure Execution",
    panelSubtitle: "Disciplined deep-shoring & raft inspection",
    Icon: FiShield,
    pillars: [
      {
        title: "Pre-Pour Audits",
        body: "Strict verification of lap lengths, cover blocks, and slump values.",
        Icon: FiShield,
      },
      {
        title: "Waterproof Integrity",
        body: "Crystalline admixture & basement membrane checks for lasting durability.",
        Icon: FiLayers,
      },
    ],
  },
  {
    number: "05",
    title: "Superstructure",
    description:
      "Floor-by-floor slab shuttering alignment, 7/28-day concrete cube crushing audits, and coordinated MEP sleeve placement.",
    panelEyebrow: "Phase 05",
    panelTitle: "Frame & Finishing",
    panelSubtitle: "Predictable slab cycles & QA documentation",
    Icon: FiGrid,
    pillars: [
      {
        title: "9-Day Slab Cycles",
        body: "Sequenced shuttering & curing regimes maintaining pace without shortcuts.",
        Icon: FiGrid,
      },
      {
        title: "RMC Cube Tracking",
        body: "Batch-by-batch compressive strength logging across every level.",
        Icon: FiShield,
      },
    ],
  },
  {
    number: "06",
    title: "Quality & Handover",
    description:
      "Non-destructive UPV/rebound testing, waterproofing pond checks, as-built drawings, and final structural stability certification.",
    panelEyebrow: "Phase 06",
    panelTitle: "Certified Handover",
    panelSubtitle: "As-built documentation & structural sign-off",
    Icon: FiCheckCircle,
    pillars: [
      {
        title: "NDT Verification",
        body: "Ultrasonic & rebound-hammer testing confirming target grade strength.",
        Icon: FiCheckCircle,
      },
      {
        title: "As-Built Dossier",
        body: "Complete structural drawings & maintenance manual handed to client.",
        Icon: FiFileText,
      },
    ],
  },
];

/**
 * Interactive Split Process Section matching Screenshot 3:
 * - Header row with two-tone heading on left & subtitle on right + dashed divider
 * - Left column: clickable numbered workflow list (black square indicator on active step, muted gray inactive)
 * - Right column: dark atmospheric visual panel + 2 structured pillar sub-cards
 */
export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const current = PROCESS_STEPS[activeIndex];
  const ActiveIcon = current.Icon;

  return (
    <section
      id="process"
      className="border-b border-zinc-300 bg-white py-24 sm:py-32"
    >
      <Container>
        {/* Top Editorial Header Row */}
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#FF5A00]">
          PROCESS
        </span>

        <div className="mt-3 grid items-end gap-6 pb-10 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A] lg:col-span-6">
            <span className="block">Executing vision with</span>
            <span className="block text-zinc-500">steady precision.</span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-zinc-600 lg:col-span-6 lg:justify-self-end">
            Every structure deserves a thorough start, disciplined execution, and a
            confident handover built to last decades.
          </p>
        </div>

        <div className="border-b border-zinc-300" />

        {/* Split Interactive Body */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* LEFT: Numbered Step Selector */}
          <div className="lg:col-span-5">
            <ol className="space-y-6 border-l border-zinc-300 pl-5">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={step.number} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[24px] top-2.5 h-2 w-2 transition-colors ${
                        isActive ? "bg-[#FF5A00]" : "bg-transparent"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className="w-full text-left focus-visible:outline-none"
                    >
                      <span
                        className={`block font-display text-lg font-semibold transition-colors ${
                          isActive
                            ? "text-[#0A0A0A]"
                            : "text-zinc-400 hover:text-zinc-700"
                        }`}
                      >
                        {step.number}. {step.title}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: prefersReducedMotion ? 0.01 : 0.28 }}
                          className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* RIGHT: Crisp High-Contrast Showcase Card + 2 Pillar Cards */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-sm border border-[#0A0A0A] bg-[#0B0E14] p-7 text-white sm:p-10">
                  <svg
                    viewBox="0 0 260 220"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 top-0 h-full w-64 opacity-70"
                  >
                    <path
                      d="M120 -10C155 30 90 70 135 110C180 150 115 190 155 230"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M170 -10C205 40 140 85 185 130C230 175 165 205 195 230"
                      stroke="#FF5A00"
                      strokeOpacity="0.65"
                      strokeWidth="1.25"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF5A00]">
                      {current.panelEyebrow}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 bg-white/5 text-white">
                      <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {current.panelTitle}
                    </h3>
                    <p className="mt-2 text-xs text-zinc-300 sm:text-sm">
                      {current.panelSubtitle}
                    </p>
                  </div>
                </div>

                {/* 2 Sub-Feature Pillars below card */}
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {current.pillars.map((pillar) => {
                    const PillarIcon = pillar.Icon;
                    return (
                      <div key={pillar.title} className="space-y-2 rounded-sm border border-zinc-200 bg-zinc-50 p-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-zinc-300 bg-white text-[#0A0A0A]">
                            <PillarIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <h4 className="font-display text-sm font-semibold text-[#0A0A0A]">
                            {pillar.title}
                          </h4>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-600">
                          {pillar.body}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Process;
