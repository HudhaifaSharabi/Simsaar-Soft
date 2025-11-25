"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

/**
 * Lenis occasionally gets paused when the tab is backgrounded for a while.
 * This watcher wakes it back up on focus/visibility/resize so scrolling never freezes.
 */
export default function LenisKeepAlive() {
  const lenis = useLenis();
  const lastScroll = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!lenis) return;

    const track = () => {
      lastScroll.current = lenis.scroll ?? lastScroll.current;
      rafRef.current = requestAnimationFrame(track);
    };
    rafRef.current = requestAnimationFrame(track);

    const wake = () => {
      lenis.start?.();
      lenis.resize?.();
      lenis.raf?.(performance.now());
      // restore last known position to avoid jumping to top
      if (Number.isFinite(lastScroll.current)) {
        lenis.scrollTo(lastScroll.current, { immediate: true, lock: false, force: true });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        wake();
      }
    };

    window.addEventListener("focus", wake);
    window.addEventListener("resize", wake);
    window.addEventListener("orientationchange", wake);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener("focus", wake);
      window.removeEventListener("resize", wake);
      window.removeEventListener("orientationchange", wake);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [lenis]);

  return null;
}
