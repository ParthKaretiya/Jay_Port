import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useReducedMotion from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Silky-smooth Lenis + GSAP ScrollTrigger controller for BOTH desktop & mobile:
 * - Uses exponential `lerp: 0.085` + `syncTouch: true` for smooth touch & wheel momentum
 * - Driven by GSAP's unified ticker (`lagSmoothing(0)`)
 * - IgnoreMobileResize keeps mobile URL-bar transitions completely jump-free
 */
export function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const [lenisInstance, setLenisInstance] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      setLenisInstance(null);
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.06,
      touchInertiaExponent: 2.05,
      wheelMultiplier: 1.35,
      touchMultiplier: 1.85,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let refreshRaf = null;
    let lastWidth = window.innerWidth;
    const scheduleRefresh = () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth;
          scheduleRefresh();
        }
      });
      resizeObserver.observe(document.body);
    }

    scheduleRefresh();

    return () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      resizeObserver?.disconnect();
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const offset = options.offset ?? -68;

      // Ensure body scroll isn't locked (e.g. when triggered from mobile nav drawer)
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
      }

      let destY = 0;
      if (typeof target === "number") {
        destY = Math.max(0, target);
      } else {
        const element =
          typeof target === "string" ? document.querySelector(target) : target;
        if (!(element instanceof HTMLElement)) return;
        destY = Math.max(0, element.getBoundingClientRect().top + window.scrollY + offset);
      }

      if (lenisRef.current) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(destY, {
          force: true,
          duration: options.duration ?? 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          ...options,
        });
        return;
      }

      window.scrollTo({
        top: destY,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollTo, stop, start }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export default SmoothScroll;
