import React from "react";

/**
 * High-contrast two-tone editorial section header.
 */
export function SectionHeading({
  number,
  label,
  title,
  mutedTitle,
  subtitle,
  align = "left",
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={`relative ${isCenter ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      {label && (
        <div
          className={`mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-600 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          {number && <span className="text-[#FF5A00]">{number}</span>}
          <span>{label}</span>
        </div>
      )}

      <h2 className="font-display text-[clamp(1.95rem,3.6vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
        <span className="block">{title}</span>
        {mutedTitle && (
          <span className="block text-zinc-500">{mutedTitle}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
