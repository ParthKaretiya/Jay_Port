import React from "react";

/**
 * Decorative CAD/architectural dimension line with end ticks, arrow tips,
 * and a centered technical measurement label.
 */
export function DimensionLine({
  label = "12.50 M",
  orientation = "horizontal",
  color = "steel",
  className = "",
}) {
  const colorClasses = {
    steel: "text-steel/60",
    blueprint: "text-blueprint/80",
    orange: "text-safety-orange/80",
  };

  const strokeColor = colorClasses[color] || colorClasses.steel;

  if (orientation === "vertical") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none inline-flex flex-col items-center gap-2 select-none ${strokeColor} ${className}`}
      >
        <svg width="14" height="48" viewBox="0 0 14 48" fill="none">
          <path d="M1 1H13" stroke="currentColor" strokeWidth="1" />
          <path d="M7 1V48" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M4 6L7 1L10 6" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase [writing-mode:vertical-rl] rotate-180">
          {label}
        </span>
        <svg width="14" height="48" viewBox="0 0 14 48" fill="none">
          <path d="M7 0V47" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M4 42L7 47L10 42" stroke="currentColor" strokeWidth="1" />
          <path d="M1 47H13" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center gap-3 select-none ${strokeColor} ${className}`}
    >
      {/* Left tick + arrowhead + dashed leader */}
      <svg className="h-3.5 w-16 shrink-0 sm:w-24" viewBox="0 0 96 14" fill="none" preserveAspectRatio="none">
        <path d="M1 1V13" stroke="currentColor" strokeWidth="1" />
        <path d="M1 7H96" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M6 4L1 7L6 10" stroke="currentColor" strokeWidth="1" />
      </svg>

      <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] uppercase">{label}</span>

      {/* Right dashed leader + arrowhead + tick */}
      <svg className="h-3.5 w-16 shrink-0 sm:w-24" viewBox="0 0 96 14" fill="none" preserveAspectRatio="none">
        <path d="M0 7H95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <path d="M90 4L95 7L90 10" stroke="currentColor" strokeWidth="1" />
        <path d="M95 1V13" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}

export default DimensionLine;
