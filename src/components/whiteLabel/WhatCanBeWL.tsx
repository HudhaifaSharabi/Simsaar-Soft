"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";

const COPY = {
  en: {
    hook: "The Result",
    title: "Imagine saying 'Yes' to every client.",
    description: "When execution is no longer your bottleneck, your agency can finally scale. Focus on what you do best: building relationships and closing deals.",
    benefits: [
      { title: "Infinite Scalability", desc: "Take on 10x more projects without breaking a sweat." },
      { title: "Higher Profit Margins", desc: "Eliminate the overhead of hiring, training, and managing an internal team." },
      { title: "Unmatched Consistency", desc: "Deliver premium, error-free work every single time." },
      { title: "Peace of Mind", desc: "No more late nights or missed deadlines. You sell, we execute." },
    ],
    summary: "Growth without the growing pains.",
  },
  ar: {
    hook: "النتيجة",
    title: "تخيل أن توافق على أي مشروع جديد بثقة تامة.",
    description: "عندما لا يعود التنفيذ هو العائق، ستتمكن وكالتك من التوسع الحقيقي. ركز على ما تجيده: بناء العلاقات وإغلاق الصفقات، واترك الباقي لنا.",
    benefits: [
      { title: "توسع لا نهائي", desc: "استقبل 10 أضعاف المشاريع بدون قلق أو ارتباك." },
      { title: "هوامش ربح أعلى", desc: "تخلص من تكاليف ومخاطر التوظيف والتدريب المستمر." },
      { title: "اتساق لا يقارن", desc: "سلّم مخرجات فاخرة وخالية من الأخطاء في كل مرة." },
      { title: "راحة بال تامة", desc: "لا مزيد من ضغط التسليم أو سهر الليالي. أنت تبيع، ونحن نُنفذ." },
    ],
    summary: "نمو حقيقي... بدون أعباء النمو.",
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
      className="bg-[#080f0b] text-white py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a110e] to-[#080f0b]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center"
        >
          {/* Header Area */}
          <div className="flex-1 space-y-6 text-center lg:text-start">
            <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#d4b87b] font-medium border-b border-[#d4b87b]/30 pb-1">
              {copy.hook}
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#f0f0f0] pb-2"
              style={{ textWrap: "balance" }}
            >
              {copy.title}
            </h2>
            <p className="text-lg text-white/70 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {copy.description}
            </p>
            <div className="pt-6 hidden lg:block">
              <p className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#d4b87b] to-white/80">
                {copy.summary}
              </p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="flex-1 w-full">
            <Reveal className="grid gap-6 sm:grid-cols-2" stagger={0.15}>
              {copy.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  data-reveal-item
                  className="bg-[#131c18] border border-white/5 p-6 rounded-3xl hover:bg-white/5 transition-colors"
                >
                  <div className="h-10 w-10 rounded-full bg-[#d4b87b]/10 flex items-center justify-center mb-4 text-[#d4b87b]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </Reveal>
            <div className="pt-10 text-center lg:hidden">
              <p className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#d4b87b] to-white/80">
                {copy.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatCanBeWL;
