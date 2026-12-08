import React from "react";

/**
 * Light-mode faint architectural blueprint grid layer.
 */
export function BlueprintGrid({
  crosshairs = false,
  vignette = true,
  opacity = "opacity-80",
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacity} ${className}`}
    >
      <div className="bg-blueprint-grid absolute inset-0" />

      {vignette && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, transparent 30%, rgba(255, 255, 255, 0.92) 92%)",
          }}
        />
      )}

      {crosshairs && (
        <>
          <Crosshair className="left-5 top-5" />
          <Crosshair className="right-5 top-5" />
          <Crosshair className="bottom-5 left-5" />
          <Crosshair className="bottom-5 right-5" />
        </>
      )}
    </div>
  );
}

function Crosshair({ className = "" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className={`absolute text-neutral-300 ${className}`}
    >
      <path d="M8 0V16M0 8H16" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="0.75" />
    </svg>
  );
}

export default BlueprintGrid;
