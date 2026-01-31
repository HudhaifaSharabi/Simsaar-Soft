"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const SESSION_FLAG = "simsaar-logo-loader";
const LOADER_MESSAGES = [
  "شركاؤنا مستعدون لخدمتكم في كل لحظة.",
  "نبني تجارب رقمية تُسرّع نمو أعمالكم بثبات.",
  "فريق الخبراء يراقب التفاصيل على مدار 24 ساعة.",
];

const isEventRoute = (pathname: string) => {
  const normalized =
    pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return normalized === "/event" || normalized.endsWith("/event");
};

export default function LogoStrokeLoader() {
  const pathname = usePathname();
  const hideOnEvent = isEventRoute(pathname);
  const [visible, setVisible] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  // Show loader once per session and keep it up until the page finishes loading.
  useEffect(() => {
    if (hideOnEvent) return;
    if (typeof window === "undefined") return;

    let shouldShowLoader = true;

    try {
      const seen = sessionStorage.getItem(SESSION_FLAG);
      if (seen) {
        shouldShowLoader = false;
      } else {
        sessionStorage.setItem(SESSION_FLAG, "seen");
      }
    } catch {
      // sessionStorage unavailable, fall back to showing loader
    }

    if (!shouldShowLoader) return;

    setVisible(true);

    const handleLoad = () => setPageReady(true);

    if (document.readyState === "complete") {
      handleLoad();
      return;
    }

    window.addEventListener("load", handleLoad);
    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, [hideOnEvent]);

  useEffect(() => {
    if (hideOnEvent || !visible) return;

    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADER_MESSAGES.length);
    }, 900);

    return () => window.clearInterval(interval);
  }, [hideOnEvent, visible]);

  useEffect(() => {
    if (hideOnEvent || !visible || !pathRef.current) return;

    const pathLength = pathRef.current.getTotalLength();
    gsap.set(pathRef.current, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    const strokeLoop = gsap.fromTo(
      pathRef.current,
      { strokeDashoffset: pathLength },
      {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        repeatDelay: 0.4,
      }
    );

    return () => {
      strokeLoop.kill();
    };
  }, [hideOnEvent, visible]);

  useEffect(() => {
    if (hideOnEvent || !visible || !pageReady || !containerRef.current) return;

    const fadeOut = gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      delay: 0.2,
      onComplete: () => setVisible(false),
    });

    return () => {
      fadeOut.kill();
    };
  }, [hideOnEvent, visible, pageReady]);

  if (hideOnEvent || !visible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[var(--background)] text-white"
      style={{ pointerEvents: "none" }}
    >
      <svg
        width="220"
        height="120"
        viewBox="0 0 220 120"
        fill="none"
        className="drop-shadow-[0_0_30px_rgba(193,161,106,0.35)]"
      >
        <defs>
          <linearGradient id="logo-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#C1A16A" />
            <stop offset="100%" stopColor="#6FA08A" />
          </linearGradient>
        </defs>
        <path
          d="M30 90 V30 H35"
          stroke="url(#logo-stroke)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.4}
        />
        <path
          ref={pathRef}
          d="M35 85 L70 70 L95 80 L130 55 L160 65 L185 30"
          stroke="url(#logo-stroke)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="70" r="4" fill="#C1A16A" />
        <circle cx="130" cy="55" r="4" fill="#E0C896" />
        <circle cx="185" cy="30" r="5" fill="#6FA08A" />
      </svg>
      <p className="mt-6 text-sm tracking-wide text-white/80 transition-opacity duration-300">
        {LOADER_MESSAGES[messageIndex]}
      </p>
    </div>
  );
}
