"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";

const COPY = {
  en: [
    {
      title: "Intake & Alignment",
      body: "Clear direction: goal, message, tone. No layers. No noise.",
    },
    {
      title: "Disciplined Production",
      body: "Consistent, polished execution that feels internal. Zero footprint. Zero “agency style.”",
    },
    {
      title: "Delivery Under Your Name",
      body: "Final ready-to-use output delivered fully under your brand.",
    },
  ],
  ar: [
    {
      title: "١) استلام ومواءمة",
      body: "توجيه واضح: الهدف، الرسالة، الأسلوب المطلوب. لا طبقات ولا ضجيج.",
    },
    {
      title: "٢) إنتاج منضبط",
      body: "تنفيذ ثابت، متقن، ومبني ليظهر كما لو صدر من داخل شركتك. بدون توقيع… بدون أي بصمة.",
    },
    {
      title: "٣) تسليم باسم الجهة",
      body: "عمل نهائي جاهز للاستخدام—يظهر للعالم تحت اسمك، وليس اسمنا.",
    },
  ],
} as const;

const HowItWorks = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const steps = COPY[locale];
  const isArabic = locale === "ar";

  return (
    <section
      id="wl-how"
      className="bg-[#171e19] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-6">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="flex flex-col gap-4 sm:gap-5 mb-8 sm:mb-12"
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-white/60">
            {isArabic ? "كيف يعمل" : "How it works"}
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-white"
            style={{ textWrap: "balance" }}
          >
            {isArabic
              ? "ثلاث خطوات بسيطة… تنتهي بمخرجات تحمل اسمك"
              : "Three disciplined steps—all under your name"}
          </h2>
        </div>

        <Reveal className="grid gap-4 sm:gap-6 md:grid-cols-3" stagger={0.12}>
          {steps.map((step, idx) => (
            <div
              key={step.title}
              data-reveal-item
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 sm:p-7 flex flex-col gap-3 shadow-[0_16px_42px_rgba(0,0,0,0.3)]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-primary)]/15 text-[var(--brand-primary)] font-semibold text-sm">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg sm:text-xl font-semibold leading-tight">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default HowItWorks;
