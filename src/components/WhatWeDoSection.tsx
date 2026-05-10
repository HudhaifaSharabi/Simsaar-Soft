"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import WhatWeDoAnimation from "./WhatWeDoAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const COPY = {
  en: {
    title: "What We Do",
    lines: [
      "We execute the work the world sees—under your brand",
      "We turn what you hand over into consistent, polished, brand-aligned execution",
      "Not a vendor. Not an agency. A silent execution arm under your name",
      "You set the direction. We execute",
    ],
  },
  ar: {
    title: "What We Do",
    lines: [
      "ننّفذ ما يراه العالم من عملك—باسمك",
      "نحوّل الجزء الذي تضعه بين أيدينا إلى مخرجات ثابتة ومُتقنة  ",
      "لسنا وكالة ولا مزوّد مهام… بل ذراع تنفيذية صامتة تعمل تحت اسمك",
      "أنت تحدد الاتجاه، ونحن نُخرج العمل كما يجب أن يظهر",
    ],
  },
} as const;

const WhatWeDoSection = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const blockRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (blockRef.current) {
        gsap.fromTo(
          blockRef.current,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.8,
            ease: "power2.out",
            delay: 0.1,
          }
        );
      }

      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 24, opacity: 0, scale: 0.99 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }
        );
      }

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.35, scale: 0.96 },
          {
            opacity: 0.6,
            scale: 1.04,
            duration: 5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (sectionRef.current && cardRef.current) {
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        scrubTl.fromTo(
          cardRef.current,
          { y: 60, scale: 0.97 },
          { y: 0, scale: 1, ease: "power2.out" },
          0
        );
        if (glowRef.current) {
          scrubTl.fromTo(
            glowRef.current,
            { y: -30 },
            { y: 20, ease: "sine.inOut" },
            0
          );
        }
      }

      const cards = gsap.utils.toArray<HTMLElement>(
        sectionRef.current?.querySelectorAll("[data-wwd-card]") ?? []
      );
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 35%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const textAlignment = isArabic ? "md:text-right" : "md:text-left";

  return (
    <section
      id="what-we-do"
      ref={sectionRef}
      className="relative isolate overflow-hidden"
      aria-labelledby="what-we-do-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 10%, rgba(212,184,123,0.08), rgba(5,8,7,0)), radial-gradient(120% 120% at 80% 0%, rgba(84,117,98,0.08), rgba(5,8,7,0)), linear-gradient(180deg, #090c0a 0%, #040605 100%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none">
        <div
          ref={glowRef}
          className="absolute inset-x-[12%] md:inset-x-[18%] top-24 h-64 rounded-full blur-[120px] opacity-60"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(212,184,123,0.35), rgba(37,60,60,0.0))",
          }}
        />
        <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.08)_0,transparent_40%),radial-gradient(circle_at_80%_5%,rgba(255,255,255,0.06)_0,transparent_34%)]" />
      </div>

      <div className="grid min-h-screen place-items-center px-6 py-16 sm:py-20 lg:py-24">
        <div
          className="relative z-10 w-full max-w-6xl rounded-[32px] border border-white/8 bg-white/3 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] overflow-hidden"
          dir={isArabic ? "rtl" : "ltr"}
          ref={cardRef}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,184,123,0.12),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.06),transparent_40%)] opacity-80 pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr,1.1fr] gap-0">
            <div className="relative p-8 sm:p-10 lg:p-14 flex flex-col justify-center gap-6 sm:gap-7">
              <div className="flex flex-col gap-4">
                <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white ${textAlignment}`}>
                  {copy.title}
                </h2>
                <div
                  className={`flex items-center gap-3 ${
                    isArabic ? "justify-end" : "justify-start"
                  } text-[11px] tracking-[0.32em] uppercase text-white/65`}
                >
                  <span className="inline-flex h-[1px] w-12 bg-white/20" />
                  <span className="text-[12px]">
                    {isArabic ? "الذراع التنفيذية" : "Execution Partner"}
                  </span>
                  <span className="inline-flex h-[1px] w-12 bg-white/20" />
                </div>
              </div>
              <p
                className={`text-sm sm:text-base leading-relaxed text-white/75 ${textAlignment}`}
              >
                {isArabic
                  ? "نحوّل توجيهاتك إلى تنفيذ متقن يظهر كما لو خرج من فريقك الداخلي."
                  : "We transform your direction into polished execution that looks and feels internal."}
              </p>
            </div>

            <div className="relative p-8 sm:p-10 lg:p-14 bg-[linear-gradient(145deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]">
              <div
                ref={blockRef}
                className={`grid grid-cols-1 gap-4 sm:gap-5`}
                style={{ clipPath: "inset(0 0 0% 0)" }}
              >
                <WhatWeDoAnimation
                  lines={copy.lines}
                  isArabic={isArabic}
                  className={`w-full ${textAlignment}`}
                  delay={0.35}
                  variant="cards"
                  cardClassName="p-5 sm:p-6"
                  textClassName={`${textAlignment} ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
