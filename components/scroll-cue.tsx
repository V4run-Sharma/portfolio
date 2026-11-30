"use client";

import { useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  const observer = new ResizeObserver(cb);
  observer.observe(document.body);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
    observer.disconnect();
  };
};

// True while there is still meaningful content below the fold.
const getSnapshot = () => {
  const { scrollY, innerHeight } = window;
  const total = document.documentElement.scrollHeight;
  return total - (scrollY + innerHeight) > 48;
};

/**
 * A transparent blur along the bottom edge of the viewport. Content softens
 * as it nears the edge, which signals there is more to read below. It fades
 * away once you reach the end of the page. No tint, so it never turns the
 * edge light or dark.
 */
const ScrollCue = () => {
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 h-24 transition-opacity duration-500 sm:h-24",
        visible ? "opacity-100" : "opacity-0"
      )}>
      {/* progressive blur: strongest at the very bottom */}
      <div
        className="absolute inset-0 backdrop-blur-lg"
        style={{
          maskImage: "linear-gradient(to top, black 10%, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black 10%, transparent)",
        }}
      />
    </div>
  );
};

export default ScrollCue;
