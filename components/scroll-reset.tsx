"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const DURATION = 500;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Glide back to the top when the route changes. Links use scroll={false} so
 * Next.js doesn't jump first; this animates the scroll itself (a manual
 * animation is used because native smooth scrolling isn't reliable everywhere).
 */
const ScrollReset = () => {
  const pathname = usePathname();

  useEffect(() => {
    const start = window.scrollY;
    if (start === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, 0);
      return;
    }

    let frame = 0;
    let t0: number | null = null;
    const cancel = () => cancelAnimationFrame(frame);

    const step = (now: number) => {
      if (t0 === null) t0 = now;
      const progress = Math.min((now - t0) / DURATION, 1);
      window.scrollTo(0, start * (1 - easeOutCubic(progress)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    // Let the user take over: stop animating if they scroll themselves.
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });

    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };
  }, [pathname]);

  return null;
};

export default ScrollReset;
