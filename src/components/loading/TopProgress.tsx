"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { LoadingBus } from "./LoadingBus";

const MAX_INTERMEDIATE = 85;
const isEventRoute = (pathname: string) => {
  const normalized =
    pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return normalized === "/event" || normalized.endsWith("/event");
};

export default function TopProgress() {
  const pathname = usePathname();
  const hideOnEvent = isEventRoute(pathname);
  const barRef = useRef<HTMLSpanElement>(null);
  const pendingRef = useRef(0);
  const activeTimeline = useRef<gsap.core.Timeline | null>(null);
  const [visible, setVisible] = useState(false);

  const begin = useCallback(() => {
    if (!barRef.current) return;
    setVisible(true);
    activeTimeline.current?.kill();
    gsap.set(barRef.current, { width: "0%", opacity: 1 });
    activeTimeline.current = gsap
      .timeline()
      .to(barRef.current, { width: "65%", duration: 0.35, ease: "power2.out" })
      .to(barRef.current, { width: `${MAX_INTERMEDIATE}%`, duration: 0.4, ease: "power1.inOut" });
  }, []);

  const finish = useCallback(() => {
    if (!barRef.current) return;
    activeTimeline.current?.kill();
    activeTimeline.current = gsap
      .timeline()
      .to(barRef.current, {
        width: "100%",
        duration: 0.25,
        ease: "power2.out",
      })
      .to(barRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => {
          setVisible(false);
          gsap.set(barRef.current, { width: "0%" });
        },
      });
  }, []);

  const handleStart = useCallback(() => {
    pendingRef.current += 1;
    if (pendingRef.current === 1) {
      begin();
    }
  }, [begin]);

  const handleEnd = useCallback(() => {
    pendingRef.current = Math.max(0, pendingRef.current - 1);
    if (pendingRef.current === 0) {
      finish();
    }
  }, [finish]);

  useEffect(() => {
    if (hideOnEvent) return;
    const offRouteStart = LoadingBus.on("route:start", handleStart);
    const offRouteEnd = LoadingBus.on("route:end", handleEnd);
    const offTaskStart = LoadingBus.on("task:start", handleStart);
    const offTaskEnd = LoadingBus.on("task:end", handleEnd);
    return () => {
      offRouteStart();
      offRouteEnd();
      offTaskStart();
      offTaskEnd();
      activeTimeline.current?.kill();
    };
  }, [handleStart, handleEnd, hideOnEvent]);

  if (hideOnEvent) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] pointer-events-none"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <span
        ref={barRef}
        className="block h-[3px] w-0 rounded-full bg-gradient-to-r from-[#C1A16A] via-[#6FA08A] to-[#6FA08A]"
      />
    </div>
  );
}
