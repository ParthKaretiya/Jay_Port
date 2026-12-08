import React from "react";

/**
 * Light-studio architectural isometric SVG fallback matching the clean white UI theme.
 */
export function BuildingFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center p-6"
    >
      <svg
        viewBox="0 0 360 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full max-h-[400px] w-full max-w-[340px]"
      >
        <path
          d="M40 340L180 395L320 340L180 285L40 340Z"
          stroke="#A1A1AA"
          strokeWidth="1"
          fill="#E4E4E7"
          fillOpacity="0.6"
        />

        <path
          d="M110 110L180 78L250 110V335L180 368L110 335V110Z"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth="1.5"
        />
        <path d="M180 78V368" stroke="#52525B" strokeWidth="1" />

        {Array.from({ length: 10 }).map((_, idx) => {
          const yOffset = idx * 22;
          return (
            <path
              key={idx}
              d={`M110 ${132 + yOffset}L180 ${164 + yOffset}L250 ${132 + yOffset}`}
              stroke={idx === 0 || idx === 9 ? "#FF5A00" : "#D4D4D8"}
              strokeWidth={idx === 0 || idx === 9 ? "1.5" : "1"}
            />
          );
        })}

        <path d="M180 78V36M145 48L240 28" stroke="#FF5A00" strokeWidth="2" />
        <line x1="226" y1="31" x2="226" y2="68" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="3 2" />
        <circle cx="226" cy="70" r="3" fill="#FF5A00" />
      </svg>
    </div>
  );
}

export default BuildingFallback;
