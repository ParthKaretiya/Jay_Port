import useMediaQuery from "./useMediaQuery";

/**
 * Returns true when the user has enabled "Reduce motion" at the OS/browser level.
 * @returns {boolean}
 */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export default useReducedMotion;
