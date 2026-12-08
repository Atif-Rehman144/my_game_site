import { useEffect } from "react";

/**
 * Keeps CSS variables --vvh and --vvtop equal to the part of the screen not
 * covered by the on-screen keyboard, so the guess box and latest clue stay
 * visible while typing on a phone.
 */
export function useVisualViewport(onResize?: () => void) {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty("--vvh", `${vv.height}px`);
      root.style.setProperty("--vvtop", `${vv.offsetTop}px`);
      // Short visible area (usually: keyboard open): the page tightens up.
      root.classList.toggle("short-view", vv.height < 560);
      onResize?.();
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [onResize]);
}
