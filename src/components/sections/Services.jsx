import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { staggerChildren } from "../../utils/animations";
import {
  FiBriefcase,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiCompass,
  FiCpu,
  FiFileText,
  FiHexagon,
  FiLayers,
  FiShield,
  FiTool,
} from "react-icons/fi";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import servicesData, { whyChooseMeData } from "../../data/services";
import useReducedMotion from "../../hooks/useReducedMotion";

const ICON_MAP = {
  structure: FiLayers,
  supervision: FiCompass,
  estimation: FiFileText,
  planning: FiClock,
  quality: FiShield,
  retrofit: FiTool,
  diamond: FiHexagon,
  trade: FiBriefcase,
};

/**
 * Clean 3-column Services section with hairline dividers and bordered icon boxes,
 * matching Screenshot 1's minimalist editorial layout.
 */
export function Services() {
  const [expandedId, setExpandedId] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = staggerChildren(gridRef.current, "[data-service-card]", {
      y: 22,
      stagger: 0.06,
      duration: 0.7,
    });
    return () => ctx?.revert();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="border-b border-zinc-300 bg-white py-24 sm:py-32">
      <Container>
        <div className="pb-12">
          <SectionHeading
            label="SERVICES & BUSINESSES"
            title="Civil Engineering practice,"
            mutedTitle="& family Diamond Business."
            subtitle="Two distinct areas of commitment: technical Civil Engineering services (01–03) and the separate family Diamond Business partnered with Mr. Ashokbhai Karetiya (04–06)."
          />
        </div>

        {/* 3-Column Sharp Grid with Crisp 1px Dividers */}
        <div ref={gridRef} className="grid grid-cols-1 border-t border-zinc-300 md:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = ICON_MAP[service.iconKey] || FiCpu;
            const isExpanded = expandedId === service.id;

            const rightBorder = (index + 1) % 3 !== 0 ? "md:border-r" : "";
            const bottomBorder = index < 3 ? "border-b" : "border-b md:border-b-0";

            return (
              <div
                key={service.id}
                data-service-card
                className={`flex flex-col justify-between border-zinc-300 p-7 transition-colors hover:bg-zinc-50 sm:p-9 ${rightBorder} ${bottomBorder}`}
              >
                <div>
                  <div className="mb-7 flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-zinc-300 bg-white text-[#0A0A0A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="text-right">
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FF5A00]">
                        {service.track}
                      </span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#0A0A0A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-700 transition-colors hover:text-[#FF5A00]"
                  >
                    <span>{isExpanded ? "Hide deliverables" : "View deliverables"}</span>
                    <FiChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-t border-zinc-200 pt-4">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700"
                            >
                              <FiCheck
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A00]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {service.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-sm border border-zinc-300 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-800"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Crisp Trust Pillars Strip */}
        <div className="mt-16 grid gap-6 border-t border-zinc-300 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseMeData.map((point) => (
            <div key={point.id} className="space-y-1.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#FF5A00]">
                {point.code}
              </span>
              <h4 className="font-display text-sm font-semibold text-[#0A0A0A]">
                {point.title}
              </h4>
              <p className="text-xs leading-relaxed text-zinc-600">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;
