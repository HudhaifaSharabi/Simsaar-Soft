"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const SESSION_FLAG = "simsaar-logo-loader";

export default function LogoStrokeLoader() {
  const [visible, setVisible] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(SESSION_FLAG);
    if (!seen) {
      sessionStorage.setItem(SESSION_FLAG, "seen");
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const phrases = [
      "نقيس النمو قبل أي خطوة.",
      "نربط العمليات مع التسويق في لوحة واحدة.",
      "جلسة تقييم مجانية خلال 24 ساعة.",
    ];
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % phrases.length);
    }, 900);
    return () => clearInterval(interval);
  }, [visible]);

  useEffect(() => {
    if (!visible || !pathRef.current || !containerRef.current) return;
    const pathLength = pathRef.current.getTotalLength();
    gsap.set(pathRef.current, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });
    const tl = gsap
      .timeline()
      .to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power2.out",
      })
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        delay: 0.1,
        onComplete: () => setVisible(false),
      });
    return () => {
      tl.kill();
    };
  }, [visible]);

  if (!visible) return null;

  const phrases = [
    "نقيس النمو قبل أي خطوة.",
    "نربط العمليات مع التسويق في لوحة واحدة.",
    "جلسة تقييم مجانية خلال 24 ساعة.",
  ];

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
        {phrases[messageIndex]}
      </p>
    </div>
  );
}
