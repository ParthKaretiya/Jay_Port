import React from "react";

/**
 * Crisp animated SVG fallback for the Diamond Industry showcase
 * (used on low-end/mobile hardware and during 3D chunk loading).
 */
export function DiamondFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center p-6"
    >
      <svg
        viewBox="0 0 240 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-44 w-48"
      >
        {/* Axis & loupe reticle */}
        <circle cx="120" cy="110" r="82" stroke="#D4D4D8" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="120" y1="16" x2="120" y2="204" stroke="#2563EB" strokeOpacity="0.25" strokeDasharray="3 3" />

        {/* Brilliant-cut diamond outline */}
        <polygon
          points="72,62 168,62 204,96 120,186 36,96"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth="1.75"
        />
        <line x1="36" y1="96" x2="204" y2="96" stroke="#0A0A0A" strokeWidth="1.25" />
        <path
          d="M72 62L92 96L120 186L148 96L168 62M92 96L120 62L148 96"
          stroke="#2563EB"
          strokeWidth="1.15"
        />
        <circle cx="168" cy="62" r="3" fill="#FF5A00" />
      </svg>
    </div>
  );
}

export default DiamondFallback;
