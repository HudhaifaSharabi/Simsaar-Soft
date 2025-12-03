// app/components/HeroSection.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import PingPongVideo from "@/components/PingPongVideo/PingPongVideo";
import Magnet from "@/Animations/Magnet/Magnet";
import { useRouter } from "next/navigation";

// const COPY = {
//   ar: {
//     hook: "مش وكالة. مش مبرمج. شريك نمو فعلي.",
//     h1a: "حوِّل بياناتك وعملك اليومي",
//     h1b: "إلى ماكينة إيراد تُقاس بالأرقام",
//     sub: "منظومة: تقنية + تشغيل + تسويق — خطة 90 يوم، مراجعة أسبوعية.",
//     cta1: "ابدأ التقييم المجاني",
//     cta2: "شاهد كيف يعمل",
//   },
//   en: {
//     hook: "Not an agency. Not a coder. A real growth partner.",
//     h1a: "Turn your data and daily ops",
//     h1b: "into a measurable revenue engine",
//     sub: "One system: Tech + Ops + Marketing — 90-day plan, weekly reviews.",
//     cta1: "Start free assessment",
//     cta2: "See how it works",
//   },
// } as const;

// export const COPY = {
//   ar: {
//     hook: "ارفع المستوى",
//     h1a: "وأيّ خدمة تحتاجها… ",
//     h1b: "ننفّذها بالشكل الذي تستحقه",
//     sub: "تسويق، تقنية، أو تشغيل… نعمل عليها بالكامل بهوية جهتك وبأسلوب يليق بها",
//     cta1: "ابدأ تقييم الشراكة",
//     cta2: "شاهد كيف نعمل",
//   },
//   en: {
//     hook: "Raise the level",
//     h1a: "Whatever you need, ",
//     h1b: "Done right",
//     sub: "Marketing, tech, or operations — delivered under your brand",
//     cta1: "Start partnership assessment",
//     cta2: "See how we work",
//   },
// } as const;

export const COPY = {
  ar: {
    hook: "ارفع المستوى — ونفّذ باسمك",
    h1a: "ننفّذ ما يراه العالم من عملك",
    h1b: "باسمك",
    sub: "شريك تنفيذ يعمل كفريق داخلي—بتنفيذ ثابت، واتساق كامل، وخيار White-Label يظهر كأنه صادر من داخل الجهة.",
    cta1: "ابدأ تقييم التنفيذ",
    cta2: "اطلب عرضًا الآن",
  },
  en: {
    hook: "Raise the level — execute under your brand",
    h1a: "We execute what the world sees",
    h1b: "under your brand",
    sub: "An execution partner that operates as your internal team—delivering consistent, White-Label execution fully aligned with your identity.",
    cta1: "Start your execution assessment",
    cta2: "See our execution model",
  },
} as const;

// const COPY = {
//   ar: {
//     hook: "نموّك… مسؤوليتنا.",
//     h1a: "نعمل مع القلة التي تبحث عن وضوحٍ واستمرارية،",
//     h1b: "لأن النمو الحقيقي لا يُقاس بالعدد بل بالتركيز.",
//     sub: "كل شراكة تبدأ بالفهم، وتنتهي بنتائج ملموسة. التقنية وحدها لا تكفي… الوعي هو الفرق.",
//     cta1: "ابدأ التقييم الآن",
//     cta2: "تعرف على فلسفتنا",
//   },
//   en: {
//     hook: "Your growth… our responsibility.",
//     h1a: "We partner with the few who seek clarity and consistency,",
//     h1b: "because real growth comes from focus, not numbers.",
//     sub: "Every partnership starts with understanding — and ends with tangible results. Tech alone isn’t enough… awareness makes the difference.",
//     cta1: "Start your assessment",
//     cta2: "Learn our philosophy",
//   },
// } as const;

export default function HeroSection() {
  const root = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const t = COPY[language];
  const router = useRouter();

  useEffect(() => {
    if (!root.current) return;
    const prefersReduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: coarse)")?.matches;

    const dur = prefersReduce || isTouch ? 0.35 : 0.8;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-bg",
        { scale: isTouch ? 1.02 : 1.06 },
        { scale: 1, duration: dur + 0.6, ease: "power2.out" }
      );
      gsap.fromTo(
        ".hero-hook",
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: dur, ease: "power3.out", delay: 0.05 }
      );
      gsap.fromTo(
        ".hero-title",
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: dur, ease: "power3.out", delay: 0.12 }
      );
      gsap.fromTo(
        ".hero-sub",
        { y: 12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: dur, ease: "power3.out", delay: 0.2 }
      );
      gsap.fromTo(
        ".hero-ctas",
        { y: 10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: dur, ease: "power3.out", delay: 0.28 }
      );
    }, root);
    return () => ctx.revert();
  }, [language]);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={root}
      className="relative min-h-screen flex items-center justify-center overflow-hidden "
    >
      {/* الخلفية + الفيديو + أقنعة الشكل */}
      <div className="hero-bg absolute inset-0">
        <PingPongVideo />
      </div>
      <div className="absolute inset-0 px-5 py-10">
        {/* Desktop mask */}
        <svg
          preserveAspectRatio="none"
          viewBox="-1 -2 28 13"
          className="w-full h-full hidden md:block"
          style={{ transform: "scale(0.9)", transformOrigin: "center" }}
        >
          <defs>
            <clipPath id="clipPathDesktop">
              <path
                d="M 0 -2 L 26 -2 A 1 1 90 0 1 27 -1 L 27 8 A 1 1 90 0 1 26 9 L 22 9 A 1 1 90 0 0 21 10 A 1 1 90 0 1 20 11 L 10 11 L 0 11 A 1 1 90 0 1 -1 10 L -1 -1 A 1 1 90 0 1 0 -2 Z"
                transform="scale(-1,1) translate(-26,0)"
              />
            </clipPath>
          </defs>
          <foreignObject
            x="-1.5"
            y="-3"
            width="29"
            height="15"
            clipPath="url(#clipPathDesktop)"
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg, #00000050 , #00000050)",
              }}
            />
            <div style={{ width: "100%", height: "100%" }}></div>
          </foreignObject>
        </svg>

        {/* Mobile mask */}
        <div className="grid place-items-center min-h-screen">
          <svg
            viewBox="0 0 16 28" // لا تغيّره
            preserveAspectRatio="xMidYMid meet"
            className="w-auto h-[clamp(620px,78vh,780px)] md:hidden" // ← فقط زيادة الطول هنا
          >
            <defs>
              <clipPath id="clipPathMobile">
                <path
                  d="
            M 0 2 
            Q 0 0 2 0 
            L 14 0 
            Q 16 0 16 2 
            L 16 22 
            Q 16 24 14 24 
            L 2 24 
            Q 0 24 0 22 
            Z
          "
                />
              </clipPath>
            </defs>

            <foreignObject
              x="0"
              y="0"
              width="16"
              height="28" // ثابت.. لا تغيّره
              clipPath="url(#clipPathMobile)"
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, #00000050, #00000050)",
                }}
              />
            </foreignObject>
          </svg>
        </div>

        {/* CTA العائم الحالي */}
        <div className="absolute sm:bottom-20 sm:left-10 bottom-12 lg:left-0 lg:bottom-10 left-0 px-6 sm:px-12 z-50">
          <Magnet padding={150} disabled={false} magnetStrength={20}>
            <div className="flex justify-center items-center">
              <div className="relative group">
                <span className="border-button absolute inset-0 rounded-full blur-sm block z-0"></span>
                {/* <button
                  className="
                  relative z-10 bg-[#C1A16A] hover:bg-[#a88a58] text-white font-semibold
                  text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl
                  px-6 py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-14 lg:py-8
                  rounded-full shadow-lg transition-all duration-200
                "
                >
                  ابدأ التنفيذ الآن
                </button> */}
              </div>
            </div>
          </Magnet>
        </div>
      </div>
      {/* طبقة تباين للمقروئية */}
      <div className="absolute inset-0 pointer-events-none md:bg-[radial-gradient(60%_60%_at_50%_50%,rgba(0,0,0,0.10),rgba(0,0,0,0.55))] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(0,0,0,0.18),rgba(0,0,0,0.62))]" />

      {/* المحتوى */}
      <div className="relative z-10 container mx-auto px-5 sm:px-6 py-12 md:py-16">
        <div className="mx-auto text-center text-white max-w-[46rem]">
          {/* Hook — ضربة قصيرة */}
          <p
            className="hero-hook text-white/90"
            style={{ fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)" }}
          >
            {t.hook}
          </p>

          {/* العنوان — سطران فقط */}
          <h1
            className="hero-title font-heading font-extrabold leading-[1.12] mt-1 mx-auto"
            style={{
              fontSize: "clamp(2rem, 5.4vw, 3.6rem)",
              textWrap: "balance",
              textShadow: "0 2px 18px rgba(0,0,0,.35)",
              maxWidth: "46rem",
            }}
          >
            <span className="block">{t.h1a}</span>
            <span className="block text-transparent bg-gradient-to-r from-[#C1A16A] to-white/92 bg-clip-text leading-normal md:leading-normal">
              {t.h1b}
            </span>
          </h1>

          {/* Sub — وجيز جدًا */}
          <p
            className="hero-sub mx-auto text-white/85 mt-3"
            style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.15rem)" }}
          >
            {t.sub}
          </p>

          {/* CTAs — أساسي واضح، والثاني أقل أولوية (Full-Width على الموبايل) */}
          <div className="hero-ctas mt-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            <Magnet padding={120} disabled={false} magnetStrength={18}>
              <div className="relative group w-full sm:w-auto">
                <span className="absolute inset-0 rounded-full blur-sm bg-[#C1A16A]/45 opacity-70 group-hover:opacity-90 transition" />
                <Button
                  aria-label={t.cta1}
                  size="lg"
                  className="relative z-10 rounded-full px-8 py-5 sm:px-9 sm:py-6 bg-[#C1A16A] hover:bg-[#a88a58] text-white font-semibold shadow-2xl w-full sm:w-auto"
                  data-action="open-reviews"
                  onClick={() => router.push(`/${language}/evaluate?open=form`)}
                >
                  {t.cta1}
                </Button>
              </div>
            </Magnet>

            <Button
              aria-label={t.cta2}
              size="lg"
              variant="ghost"
              className="rounded-full px-8 py-5 sm:px-9 sm:py-6 text-white border border-white/30 bg-white/10 hover:bg-white/16 hover:border-white/60 backdrop-blur w-full "
              onClick={() => go("how-we-work")}
            >
              {t.cta2}
            </Button>
          </div>

          {/* مساحة آمنة أسفل للموبايل */}
          <div className="h-[env(safe-area-inset-bottom)]" />
        </div>
      </div>
    </section>
  );
}
