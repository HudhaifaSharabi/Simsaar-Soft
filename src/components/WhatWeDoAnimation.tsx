"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type WhatWeDoAnimationProps = {
  lines: readonly string[];
  isArabic?: boolean;
  className?: string;
  delay?: number;
  variant?: "plain" | "cards";
  cardClassName?: string;
  textClassName?: string;
};

const WhatWeDoAnimation = ({
  lines,
  isArabic = false,
  className,
  delay = 0.25,
  variant = "plain",
  cardClassName = "",
  textClassName = "",
}: WhatWeDoAnimationProps) => {
  const scope = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!scope.current) return;
      const items = scope.current.querySelectorAll<HTMLElement>("[data-wwd-line]");
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.15,
          delay,
        }
      );
    },
    { scope }
  );

  const desktopAlignment = isArabic ? "md:text-right" : "md:text-left";

  return (
    <div
      ref={scope}
      dir={isArabic ? "rtl" : "ltr"}
      className={`space-y-6 sm:space-y-7 md:space-y-9 ${className ?? ""}`}
    >
      {lines.map((line, idx) =>
        variant === "cards" ? (
          <div
            key={line}
            data-wwd-line
            data-wwd-card
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-xl transition-transform duration-300 ease-out hover:-translate-y-1 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ${desktopAlignment} ${cardClassName}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-white/0 opacity-80" />
            <div className="relative flex items-start gap-3">
              <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)]/15 text-[var(--brand-primary)] font-semibold text-sm">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p
                className={`text-[clamp(20px,4.6vw,34px)] font-semibold leading-[1.3] tracking-tight text-[var(--foreground)] dark:text-white font-['Georgia',serif] transition-transform duration-300 ease-out ${textClassName}`}
                style={{ textWrap: "balance" }}
              >
                {line}
              </p>
            </div>
          </div>
        ) : (
          <p
            key={line}
            data-wwd-line
            className={`text-[clamp(22px,5vw,38px)] font-semibold leading-[1.26] tracking-tight text-[var(--foreground)] dark:text-white text-center font-['Georgia',serif] ${desktopAlignment} transition-transform duration-300 ease-out will-change-transform hover:-translate-y-0.5`}
            style={{ textWrap: "balance" }}
          >
            {line}
          </p>
        )
      )}
    </div>
  );
};

export default WhatWeDoAnimation;
