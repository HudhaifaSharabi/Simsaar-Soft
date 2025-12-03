"use client";

import Reveal from "./Reveal";
import { useLanguage } from "@/contexts/LanguageContext";

const COPY = {
  en: {
    title: "Why White-Label matters",
    challengesTitle: "Most companies face one or more challenges:",
    challenges: [
      "Quality changes with every team",
      "No consistency across providers",
      "High cost of building internal teams",
      "Output that doesn’t match the brand",
      "Fragile systems dependent on individuals",
      "Time wasted managing instead of executing",
    ],
    solutionTitle: "White-Label solves this:",
    solution: "One style. One team. One brand: yours",
  },
  ar: {
    title: "لماذا الـ White-Label مهم",
    challengesTitle: "كل شركة تواجه أحد هذه التحديات:",
    challenges: [
      "تغيّر المخرجات مع تغيّر الفرق",
      "ضياع الاتساق عبر مزوّدين متعددين",
      "تكلفة بناء فريق كامل",
      "تنفيذ لا يشبه هوية الجهة",
      "اعتماد زائد على أفراد يصعب استبدالهم",
      "وقت ضائع في التنسيق بدل الإنتاج",
    ],
    solutionTitle: "White-Label يحل هذه المشكلة:",
    solution: "اتساق واحد… فريق واحد… أسلوب واحد… باسم جهة واحدة: العميل.",
  },
} as const;

const WhyWhiteLabel = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";

  return (
    <section
      id="why-white-label"
      className="relative overflow-hidden bg-[#white-label] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-6">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="grid gap-10 lg:grid-cols-2 lg:gap-14"
        >
          <div className="space-y-4 sm:space-y-5">
            <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-white/60">
              {copy.title}
            </p>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-white"
              style={{ textWrap: "balance" }}
            >
              {copy.challengesTitle}
            </h2>
            <Reveal className="space-y-3 sm:space-y-4" stagger={0.1}>
              {copy.challenges.map((item) => (
                <div
                  key={item}
                  data-reveal-item
                  className="flex items-start gap-3 text-base sm:text-lg leading-relaxed text-white/75"
                >
                  <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                  <span>{item}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="flex flex-col justify-center gap-4 sm:gap-5">
            <h3 className="text-xl sm:text-2xl font-semibold text-white">
              {copy.solutionTitle}
            </h3>
            <p className="text-lg sm:text-xl leading-relaxed text-white/80">
              {copy.solution}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyWhiteLabel;
