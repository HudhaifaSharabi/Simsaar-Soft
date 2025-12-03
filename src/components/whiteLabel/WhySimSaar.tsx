"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";

const COPY = {
  en: {
    title: "Why SimSaar",
    bullets: [
      "Silent Execution",
      "Brand-Aligned Output",
      "Stable Quality",
      "Zero Footprint",
      "Operational Discipline",
      "Speed with Precision",
      "A Full Team Without Hiring",
    ],
    summary:
      "We elevate the work you trust us with—and deliver it under your brand.",
  },
  ar: {
    title: "لماذا سمسار",
    bullets: [
      "تنفيذ صامت",
      "مخرجات تشبه هوية العميل",
      "اتساق ثابت",
      "لا يظهر فريق سمسار",
      "انضباط تشغيلي",
      "سرعة بدقة",
      "قوة فريق كامل… بدون بناء فريق",
    ],
    summary: "نرفع الجزء الذي تضعه بين أيدينا—وننفّذه باسمك.",
  },
} as const;

const WhySimSaar = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";

  return (
    <section
      id="wl-why"
      className="bg-[#171e19] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-6">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="flex flex-col gap-4 sm:gap-5 mb-8 sm:mb-12"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-white/60">
            {copy.title}
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-white"
            style={{ textWrap: "balance" }}
          >
            {isArabic
              ? "قيم جوهرية… تُسلَّم باسمك"
              : "Core value, delivered under your name"}
          </h2>
        </div>

        <Reveal className="grid gap-4 sm:gap-5 md:grid-cols-2" stagger={0.1}>
          {copy.bullets.map((item) => (
            <div
              key={item}
              data-reveal-item
              className="flex items-start gap-3 rounded-[28px] border border-white/10 bg-white/5 p-4 sm:p-5 shadow-[0_16px_42px_rgba(0,0,0,0.3)]"
            >
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[var(--brand-primary)]" />
              <p className="text-base sm:text-lg leading-relaxed">{item}</p>
            </div>
          ))}
        </Reveal>

        <p
          className="mt-8 sm:mt-10 text-base sm:text-lg text-white/75 leading-relaxed"
          style={{ textWrap: "balance" }}
        >
          {copy.summary}
        </p>
      </div>
    </section>
  );
};

export default WhySimSaar;
