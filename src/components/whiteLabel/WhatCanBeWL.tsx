"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";

const COPY = {
  en: {
    title: "What can be white-labeled?",
    lines: [
      "Any public-facing output",
      "Any brand-defining execution",
      "Any deliverable requiring consistency",
      "Any work expected to look “in-house”",
      "Any output for your own clients",
    ],
    summary: "If the world sees it, we can execute it under your brand.",
  },
  ar: {
    title: "ما الذي يمكن تنفيذه بـ White-Label؟",
    lines: [
      "أي مخرجات تظهر للجمهور",
      "أي عمل يؤثر على الصورة العامة",
      "أي جزء يحتاج اتساقًا وثباتًا",
      "أي تنفيذ يجب أن يشبه الجهة",
      "أي مهمة تحتاج جودة داخلية",
      "أي تنفيذ لخدمة العملاء عند الشركات الأخرى",
    ],
    summary: "أي شيء يخرج للعالم… يمكننا تنفيذه باسمك.",
  },
} as const;

const WhatCanBeWL = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";

  return (
    <section
      id="wl-scope"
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
              ? "كل ما يخرج للعالم يمكن أن يحمل اسمك"
              : "Anything the world sees can carry your name"}
          </h2>
        </div>

        <Reveal className="space-y-4 sm:space-y-5" stagger={0.1}>
          {copy.lines.map((line) => (
            <div
              key={line}
              data-reveal-item
              className="flex items-start gap-3 text-lg sm:text-xl leading-relaxed text-white/85"
            >
              <span className="mt-2 inline-flex h-2 w-2 rounded-full bg-[var(--brand-primary)]" />
              <span style={{ textWrap: "balance" }}>{line}</span>
            </div>
          ))}
          <p
            data-reveal-item
            className="text-base sm:text-lg text-white/70 leading-relaxed"
            style={{ textWrap: "balance" }}
          >
            {copy.summary}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default WhatCanBeWL;
