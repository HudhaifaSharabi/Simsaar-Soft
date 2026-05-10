"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Reveal from "./Reveal";
import { useState } from "react";

const IMAGES = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200", // Limited bandwidth: Overwhelmed busy team
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200", // Output dropping: Messy papers, pressure
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200", // High cost: Empty expensive office space
  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=1200", // Coordination: Exhausted person working late alone
  "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200", // Inconsistent: Chaotic desk representing lack of standards
];

const COPY = {
  en: {
    hook: "The Problem",
    title: "Scaling your agency shouldn't break your team.",
    challengesTitle: "Are you facing these capacity limits?",
    challenges: [
      "Turning away new clients due to limited bandwidth",
      "Output quality dropping as pressure increases",
      "High cost and high risk of hiring a full internal team",
      "Exhausting coordination between unreliable freelancers",
      "Inconsistent results that don't match your high standards",
    ],
    solutionTitle: "The unseen cost of growth:",
    solution: "Every hour spent managing execution is an hour stolen from strategy and sales.",
  },
  ar: {
    hook: "المشكلة",
    title: "نمو وكالتك لا يجب أن يكون على حساب جودتك ووقتك.",
    challengesTitle: "هل تواجه هذه التحديات في التوسع؟",
    challenges: [
      "رفض عملاء جدد بسبب عدم وجود طاقة استيعابية كافية",
      "انخفاض جودة المخرجات مع زيادة ضغط العمل",
      "التكلفة العالية والمخاطرة في توظيف فريق داخلي كامل",
      "الاستنزاف في إدارة ومتابعة المستقلين (Freelancers)",
      "نتائج غير متسقة ولا تعكس معايير وكالتك العالية",
    ],
    solutionTitle: "التكلفة الخفية للنمو:",
    solution: "كل ساعة تقضيها في متابعة التنفيذ هي ساعة مسروقة من التخطيط الاستراتيجي وجلب مبيعات جديدة.",
  },
} as const;

const WhyWhiteLabel = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="why-white-label"
      className="relative overflow-hidden bg-[#0a110e] text-white py-24 sm:py-32"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="grid gap-12 lg:grid-cols-2 items-center"
        >
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#d4b87b] font-medium border-b border-[#d4b87b]/30 pb-1">
                {copy.hook}
              </span>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#f0f0f0] pb-2"
                style={{ textWrap: "balance" }}
              >
                {copy.title}
              </h2>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#f0f0f0]/90">
                {copy.challengesTitle}
              </h3>
              <Reveal className="space-y-4" stagger={0.15}>
                {copy.challenges.map((item, idx) => (
                  <div
                    key={idx}
                    data-reveal-item
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`flex items-start gap-4 p-4 rounded-2xl border transition-colors cursor-pointer ${
                      activeIdx === idx 
                        ? "bg-white/10 border-white/20" 
                        : "bg-white/5 border-white/5 hover:bg-white/10"
                    }`}
                  >
                    <span className={`mt-1.5 flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full transition-colors ${
                      activeIdx === idx ? "bg-red-500/30 text-red-300" : "bg-red-500/20 text-red-400"
                    }`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </span>
                    <span className={`text-base sm:text-lg leading-relaxed transition-colors ${
                      activeIdx === idx ? "text-white" : "text-white/80"
                    }`}>
                      {item}
                    </span>
                  </div>
                ))}
              </Reveal>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h4 className="text-lg font-semibold text-[#d4b87b] mb-2">
                {copy.solutionTitle}
              </h4>
              <p className="text-lg leading-relaxed text-white/70">
                {copy.solution}
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative w-full h-[500px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl bg-[#0a110e]">
            {IMAGES.map((src, idx) => (
              <Image
                key={src}
                src={src}
                alt={`Frustration scenario ${idx + 1}`}
                fill
                className={`object-cover transition-all duration-700 ease-in-out ${
                  activeIdx === idx 
                    ? "opacity-80 scale-100 grayscale-0" 
                    : "opacity-0 scale-105 grayscale"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a110e] via-[#0a110e]/40 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWhiteLabel;
