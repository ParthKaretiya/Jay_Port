import { useEffect, useState } from "react";
import useReducedMotion from "./useReducedMotion";

/**
 * Only falls back from 3D animations on genuinely constrained hardware
 * (<=2 CPU cores, <=2GB RAM, Save-Data mode, or prefers-reduced-motion),
 * allowing modern smartphones and desktops to enjoy full smooth 3D animations.
 * @returns {boolean}
 */
export function useIsLowEnd() {
  const prefersReducedMotion = useReducedMotion();
  const [isHardwareLimited, setIsHardwareLimited] = useState(false);

  useEffect(() => {
    if (typeof navigator === "undefined") return;

    const cores = navigator.hardwareConcurrency;
    const memory = navigator.deviceMemory;
    const saveData = navigator.connection?.saveData === true;

    const lowCores = typeof cores === "number" && cores <= 2;
    const lowMemory = typeof memory === "number" && memory <= 2;

    setIsHardwareLimited(lowCores || lowMemory || saveData);
  }, []);

  return isHardwareLimited || prefersReducedMotion;
}

export default useIsLowEnd;
