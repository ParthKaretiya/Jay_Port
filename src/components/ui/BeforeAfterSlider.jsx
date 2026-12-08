import React, { useCallback, useRef, useState } from "react";
import { FiMove } from "react-icons/fi";
import LazyImage from "./LazyImage";

/**
 * Interactive Before / After comparison slider for retrofitting & renovation projects.
 * Supports pointer dragging, touch dragging, and accessible keyboard range input.
 */
export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  title = "Structural Comparison",
  category = "Commercial",
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-neutral-500">Drag handle to inspect structural retrofit</span>
        <span className="text-[#FF6B1A]">{Math.round(position)}% SPLIT</span>
      </div>

      <div
        ref={containerRef}
        data-cursor="DRAG"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/9] w-full cursor-ew-resize overflow-hidden rounded-xl border border-neutral-200 bg-[#0F171E] select-none touch-none"
      >
        {/* AFTER layer (full base) */}
        <div className="absolute inset-0">
          <LazyImage
            src={afterImage}
            alt={`${title} — ${afterLabel}`}
            category={category}
            code="AFTER"
            mode="after"
            accentColor="#22c55e"
            className="h-full w-full"
          />
          <span className="pointer-events-none absolute right-3 top-3 border border-emerald-500/40 bg-charcoal/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400">
            {afterLabel}
          </span>
        </div>

        {/* BEFORE layer (clipped left portion) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <LazyImage
            src={beforeImage}
            alt={`${title} — ${beforeLabel}`}
            category={category}
            code="BEFORE"
            mode="before"
            accentColor="#ef4444"
            className="h-full w-full"
          />
          <span className="pointer-events-none absolute left-3 top-3 border border-red-500/40 bg-charcoal/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-red-400">
            {beforeLabel}
          </span>
        </div>

        {/* Vertical divider & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-safety-orange"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-safety-orange bg-charcoal text-safety-orange shadow-lg">
            <FiMove className="h-4 w-4" />
          </div>
        </div>

        {/* Screen-reader & keyboard range control */}
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after comparison slider"
          className="sr-only"
        />
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
