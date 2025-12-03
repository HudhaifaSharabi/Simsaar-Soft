"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

const COPY = {
  en: {
    title: "Start White-Label Assessment",
    cta: "Begin",
  },
  ar: {
    title: "ابدأ تقييم الـ White-Label",
    cta: "ابدأ",
  },
} as const;

const CTASection = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];

  return (
    <section
      id="wl-cta"
      className="bg-[#0b0f0c] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/5 px-6 py-12 sm:px-10 sm:py-14 text-center shadow-[0_16px_42px_rgba(0,0,0,0.3)]">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6" style={{ textWrap: "balance" }}>
            {copy.title}
          </p>
          <Link
            href={`/${locale}/evaluate`}
            className="inline-flex items-center rounded-full px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-semibold bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
          >
            {copy.cta}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
