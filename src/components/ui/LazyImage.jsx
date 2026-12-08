import React, { useState } from "react";

/**
 * Lazy-loaded image with blur-up transition and a bespoke architectural CAD
 * blueprint plate fallback when local placeholder photos are not yet on disk.
 */
export function LazyImage({
  src,
  srcSet,
  sizes,
  width = 1600,
  height = 1000,
  alt,
  className = "",
  imgClassName = "",
  category = "Commercial",
  code = "PRJ",
  accentColor = "#FF6B1A",
  mode = "default", // "default" | "before" | "after"
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-concrete ${className}`}>
      {/* Blur-up placeholder background */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B0E14]"
        />
      )}

      {!errored && src ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-machinery ${
            loaded ? "scale-100 blur-0 opacity-100" : "scale-105 blur-md opacity-0"
          } ${imgClassName}`}
        />
      ) : (
        /* Architectural CAD visual plate fallback */
        <ArchitecturalPlate
          title={alt}
          category={category}
          code={code}
          accentColor={accentColor}
          mode={mode}
        />
      )}
    </div>
  );
}

function ArchitecturalPlate({ title, category, code, accentColor, mode }) {
  const isBefore = mode === "before";
  const isAfter = mode === "after";

  return (
    <div
      aria-label={title}
      className={`bg-blueprint-grid relative flex h-full w-full flex-col justify-between p-5 ${
        isBefore
          ? "bg-[#1a1314]"
          : isAfter
          ? "bg-[#101824]"
          : "bg-gradient-to-br from-[#141922] via-charcoal to-[#1B1F26]"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
        <span>{code} // {category}</span>
        <span
          className="h-2 w-2"
          style={{ backgroundColor: isBefore ? "#ef4444" : accentColor }}
        />
      </div>

      {/* Category-specific architectural vector elevation */}
      <svg
        viewBox="0 0 320 170"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mx-auto my-auto h-36 w-full max-w-[290px]"
      >
        <line x1="12" y1="150" x2="308" y2="150" stroke="#8A94A6" strokeOpacity="0.4" strokeWidth="1" />
        {category === "Diamond Market" || category === "Diamond & Trade" ? (
          <>
            {/* Precision Diamond Facet CAD Blueprint with animated prism glint */}
            <circle
              cx="160"
              cy="84"
              r="62"
              stroke="#2563EB"
              strokeOpacity="0.3"
              strokeDasharray="4 4"
              className="origin-center animate-[spin_28s_linear_infinite]"
            />
            <polygon
              points="160,24 238,68 160,144 82,68"
              fill="#18181B"
              fillOpacity="0.85"
              stroke={accentColor}
              strokeWidth="2"
            />
            <polygon
              points="116,46 204,46 238,68 82,68"
              stroke="#60A5FA"
              strokeWidth="1.25"
            />
            <path
              d="M116 46L138 68L160 144L182 68L204 46M138 68L160 24L182 68"
              stroke="#F4F4F5"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <circle
              cx="196"
              cy="52"
              r="3.5"
              fill="#FF5A00"
              className="animate-pulse"
            />
            <circle
              cx="126"
              cy="76"
              r="2.5"
              fill="#60A5FA"
              className="animate-pulse"
            />
            <line x1="160" y1="16" x2="160" y2="152" stroke="#FF5A00" strokeOpacity="0.45" strokeDasharray="3 3" />
          </>
        ) : category === "Infrastructure" ? (
          <>
            <path d="M24 115H296" stroke={accentColor} strokeWidth="2.5" />
            <path d="M56 150V115L96 84L136 115L176 84L216 115L256 84L276 115V150" stroke="#2F6FED" strokeWidth="1.5" />
            <path d="M96 84H256" stroke="#F3F1EC" strokeOpacity="0.5" strokeWidth="1.2" />
          </>
        ) : category === "Industrial" ? (
          <>
            <path d="M36 150V78L160 44L284 78V150" fill="#1B1F26" fillOpacity="0.65" stroke={accentColor} strokeWidth="2" />
            <path d="M88 64V150M160 44V150M232 64V150" stroke="#2F6FED" strokeWidth="1" strokeDasharray="3 3" />
            <rect x="122" y="108" width="76" height="42" stroke="#8A94A6" strokeWidth="1.2" />
          </>
        ) : (
          <>
            <rect x="64" y="34" width="112" height="116" fill="#1B1F26" fillOpacity="0.7" stroke={accentColor} strokeWidth="1.75" />
            <rect x="176" y="62" width="76" height="88" fill="#131720" stroke="#2F6FED" strokeWidth="1.5" />
            {[56, 78, 100, 122].map((y) => (
              <line key={y} x1="74" y1={y} x2="166" y2={y} stroke="#F3F1EC" strokeOpacity="0.25" strokeWidth="2" />
            ))}
          </>
        )}

        {isBefore && (
          <path
            d="M84 52L96 74L88 92L104 118M204 72L192 98L206 122"
            stroke="#ef4444"
            strokeWidth="1.75"
            strokeDasharray="4 2"
          />
        )}
        {isAfter && (
          <path
            d="M58 34V150M182 34V150"
            stroke="#22c55e"
            strokeWidth="2.5"
          />
        )}
      </svg>

      <div className="flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300">
        <span className="truncate">{title}</span>
        <span>CAD PLATE</span>
      </div>
    </div>
  );
}

export default LazyImage;
