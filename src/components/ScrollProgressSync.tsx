"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

export default function ScrollProgressSync() {
  const lenis = useLenis();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!lenis) return;

    const animate = () => {
      const scroll = lenis.scroll ?? 0;
      const limit = lenis.limit ?? 1;
      const progress = Math.min(Math.max(scroll / limit, 0), 1) * 100;

      document.documentElement.style.setProperty(
        "--scroll",
        progress.toFixed(2)
      );

      rafRef.current = requestAnimationFrame(animate);
    };

    // يبدأ مرة واحدة فقط
    rafRef.current = requestAnimationFrame(animate);

    // تنظيف عند الإزالة
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [lenis]);

  return null;
}
