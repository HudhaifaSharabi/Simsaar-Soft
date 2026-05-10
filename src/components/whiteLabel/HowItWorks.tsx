"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";

const COPY = {
  en: {
    hook: "The Plan",
    title: "Three simple steps to infinite capacity",
    steps: [
      {
        title: "Align & Connect",
        body: "We sign an NDA and align entirely with your agency's guidelines, tone, and brand identity.",
      },
      {
        title: "Delegate Work",
        body: "Send us the briefs. Our expert team begins execution silently in the background.",
      },
      {
        title: "Deliver & Grow",
        body: "You receive polished, brand-aligned output ready to deliver to your clients under your name.",
      },
    ]
  },
  ar: {
    hook: "خطة العمل",
    title: "ثلاث خطوات بسيطة لمضاعفة إنتاجيتك",
    steps: [
      {
        title: "المواءمة والاتفاق",
        body: "نوقع اتفاقية سرية (NDA) ونتعرف على أدلة وكالتك، ونبرة صوتك، ومعاييرك الخاصة.",
      },
      {
        title: "توجيه المهام",
        body: "أرسل لنا متطلبات المشاريع. سيبدأ فريقنا المتخصص بتنفيذها فوراً خلف الكواليس.",
      },
      {
        title: "الاستلام والنمو",
        body: "استلم مخرجات فاخرة وجاهزة لتقديمها لعملائك باسمك وكأنها صُنعت داخلياً.",
      },
    ]
  },
} as const;

const HowItWorks = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";

  return (
    <section
      id="wl-how"
      className="bg-[#0a110e] text-white py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,184,123,0.1),transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#d4b87b] font-medium border-b border-[#d4b87b]/30 pb-1 mb-6">
            {copy.hook}
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#f0f0f0] pb-2"
            style={{ textWrap: "balance" }}
          >
            {copy.title}
          </h2>
        </div>

        <Reveal className="grid gap-6 md:grid-cols-3" stagger={0.15}>
          {copy.steps.map((step, idx) => (
            <div
              key={step.title}
              data-reveal-item
              className="group relative overflow-hidden rounded-[2rem] border border-[#253c3c]/40 bg-[#131c18] p-8 sm:p-10 flex flex-col gap-6 shadow-2xl hover:border-[#d4b87b]/40 transition-colors duration-500"
            >
              <div className="absolute top-0 right-0 -mr-6 -mt-6 opacity-[0.03] text-[12rem] font-black pointer-events-none leading-none select-none text-[#d4b87b]">
                {idx + 1}
              </div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d4b87b]/10 text-[#d4b87b] font-bold text-xl border border-[#d4b87b]/20">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="space-y-4 relative z-10">
                <h3 className="text-xl sm:text-2xl font-bold leading-tight text-white">
                  {step.title}
                </h3>
                <p className="text-base sm:text-lg text-white/60 leading-relaxed">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default HowItWorks;
