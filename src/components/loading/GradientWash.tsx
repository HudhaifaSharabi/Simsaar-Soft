"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { LoadingBus } from "./LoadingBus";

const isEventRoute = (pathname: string) => {
  const normalized =
    pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return normalized === "/event" || normalized.endsWith("/event");
};

export default function GradientWash() {
  const pathname = usePathname();
  const hideOnEvent = isEventRoute(pathname);
  const overlayRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  const show = useCallback(() => {
    if (!overlayRef.current) return;
    gsap.killTweensOf(overlayRef.current);
    gsap.set(overlayRef.current, { opacity: 0, display: "block" });
    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
      backgroundPosition: "70% 50%",
    });
  }, []);

  const hide = useCallback(() => {
    if (!overlayRef.current) return;
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => {
        if (overlayRef.current) {
          overlayRef.current.style.display = "none";
        }
      },
    });
  }, []);

  const handleStart = useCallback(() => {
    activeRef.current += 1;
    if (activeRef.current === 1) {
      show();
    }
  }, [show]);

  const handleEnd = useCallback(() => {
    activeRef.current = Math.max(0, activeRef.current - 1);
    if (activeRef.current === 0) {
      hide();
    }
  }, [hide]);

  useEffect(() => {
    if (hideOnEvent) return;
    const offRouteStart = LoadingBus.on("route:start", handleStart);
    const offRouteEnd = LoadingBus.on("route:end", handleEnd);
    return () => {
      offRouteStart();
      offRouteEnd();
    };
  }, [handleStart, handleEnd, hideOnEvent]);

  if (hideOnEvent) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
      style={{
        display: "none",
        background:
          "linear-gradient(120deg, rgba(193,161,106,0.16), rgba(111,160,138,0.18))",
        backdropFilter: "blur(12px)",
        backgroundPosition: "30% 50%",
        opacity: 0,
      }}
    />
  );
}
