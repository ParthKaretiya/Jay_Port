import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotion";

/**
 * Interactive stacked photo card deck that shuffles automatically every `intervalMs`
 * and supports click or horizontal swipe/drag to cycle cards.
 */
export function PortraitCardDeck({ cards = [], intervalMs = 1500 }) {
  const prefersReducedMotion = useReducedMotion();
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [isHovered, setIsHovered] = useState(false);

  const advanceCard = useCallback(() => {
    setOrder((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev));
  }, []);

  useEffect(() => {
    if (cards.length <= 1 || isHovered || prefersReducedMotion) return undefined;
    const timer = setInterval(advanceCard, intervalMs);
    return () => clearInterval(timer);
  }, [cards.length, intervalMs, isHovered, prefersReducedMotion, advanceCard]);

  if (!cards.length) return null;

  const frontIdx = order[0] ?? 0;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      {/* Card stack container with right/bottom room for stacked depth */}
      <div className="relative aspect-[4/5] w-full pr-5 pb-7 sm:pr-7 sm:pb-8">
        <div className="relative h-full w-full">
          {cards.map((card, cardIdx) => {
            const stackPos = order.indexOf(cardIdx);
            const isFront = stackPos === 0;

            return (
              <motion.div
                key={card.id}
                style={{
                  zIndex: cards.length - stackPos,
                  originX: 0.5,
                  originY: 0.5,
                }}
                animate={{
                  x: stackPos * 8,
                  y: stackPos * 10,
                  scale: 1 - stackPos * 0.045,
                  rotate: stackPos === 0 ? 0 : stackPos * 1.6,
                  opacity: Math.max(0.55, 1 - stackPos * 0.14),
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : {
                        type: "spring",
                        stiffness: 240,
                        damping: 24,
                        mass: 0.85,
                      }
                }
                drag={isFront && cards.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 280) {
                    advanceCard();
                  }
                }}
                onClick={isFront ? advanceCard : undefined}
                whileTap={isFront ? { scale: 0.985 } : undefined}
                className={`absolute inset-0 overflow-hidden rounded-sm border bg-white p-2 shadow-[0_12px_32px_rgba(10,10,10,0.08)] ${
                  isFront
                    ? "cursor-pointer border-[#0A0A0A]"
                    : "pointer-events-none border-zinc-300"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-sm bg-zinc-100">
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    style={{ objectPosition: card.objectPosition || "50% 25%" }}
                    className="h-full w-full select-none object-cover"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3.5 pt-8 pb-3">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white/90">
                      {card.caption}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5A00]">
                      0{cardIdx + 1}/0{cards.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Subtle card indicator + click-to-shuffle controls */}
      <div className="mt-1 flex items-center justify-between px-0.5 pr-6">
        <div className="flex items-center gap-1.5" aria-label="Portrait slide indicators">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={advanceCard}
              aria-label={`Show portrait card ${idx + 1}`}
              className={`h-1.5 rounded-sm transition-all duration-300 ${
                idx === frontIdx ? "w-6 bg-[#FF5A00]" : "w-2 bg-zinc-300 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={advanceCard}
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 transition-colors hover:text-[#0A0A0A]"
        >
          TAP / AUTO 1.5S →
        </button>
      </div>
    </div>
  );
}

export default PortraitCardDeck;
