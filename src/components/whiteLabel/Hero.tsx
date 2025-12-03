"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/contexts/LanguageContext";

const COPY = {
  en: {
    title: "Full execution. Delivered under your brand.",
    sub: "A silent White-Label system that elevates your output with zero visible footprint from our team.",
    paragraph:
      "We execute the work your audience sees—ads, content, production, pages, operations, digital presence—all delivered in a style that feels internal, not outsourced.",
    tail: "No signature. No appearance. No trace. The work carries your name only.",
  },
  ar: {
    title: "تنفيذ كامل… يعمل باسم الجهة.",
    sub: "نظام White-Label يرفع مخرجاتك دون أي ظهور لفريق سمسار.",
    paragraph:
      "ننفّذ الأعمال التي يراها جمهورك—إعلانات، إنتاج، صفحات، تشغيل، حملات، حضور رقمي—وكلها تُسلَّم بأسلوب يشبه هويتك، وتظهر كما لو صدرت من فريقك الداخلي.",
    tail: "لا توقيع. لا ظهور. لا أثر. العمل يخرج باسمك فقط.",
  },
} as const;

const Hero = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const items = ref.current.querySelectorAll<HTMLElement>("[data-hero-line]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.15 }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="wl-hero"
      className="relative isolate min-h-screen overflow-hidden bg-[#171e19] text-white"
    >
      <div className="absolute inset-0 pointer-events-none opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_-5%,rgba(111,160,138,0.35),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(193,161,106,0.35),transparent_52%)]" />
      </div>
      <div className="relative z-10 grid min-h-screen place-items-center px-6 py-16 sm:py-24">
        <div
          ref={ref}
          dir={isArabic ? "rtl" : "ltr"}
          className="w-full max-w-5xl text-center md:text-left space-y-6 md:space-y-7"
        >
          <div className="flex justify-center md:justify-start">
            <span
              data-hero-line
              className="hero-hook inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs sm:text-sm uppercase tracking-[0.36em] text-[var(--brand-primary)]"
            >
              White-Label Execution
            </span>
          </div>
          <h1
            data-hero-line
            className="hero-title text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70"
            style={{ textWrap: "balance" }}
          >
            {copy.title}
          </h1>
          <p
            data-hero-line
            className="text-lg sm:text-xl text-white/80 leading-relaxed"
            style={{ textWrap: "balance" }}
          >
            {copy.sub}
          </p>
          <p
            data-hero-line
            className="text-base sm:text-lg text-white/75 leading-relaxed"
            style={{ textWrap: "balance" }}
          >
            {copy.paragraph}
          </p>
          <p
            data-hero-line
            className="text-sm sm:text-base text-white/70 leading-relaxed"
            style={{ textWrap: "balance" }}
          >
            {copy.tail}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
