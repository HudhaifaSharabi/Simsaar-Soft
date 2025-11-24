"use client";

import { Button } from "@/components/ui/button";
import Magnet from "@/Animations/Magnet/Magnet";
import { ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

const COPY = {
  en: {
    heading: "Your work deserves to rise",
    body: "Whether you need a single service or a full partnership—we elevate the part you trust us with, delivering clarity, consistency, and execution that matches the value of your brand",
    cta: "Start the evaluation",
  },
  ar: {
    heading: "مستوى عملك… يستحق أن يرتفع",
    body: "سواء كنت تحتاج خدمة واحدة أو شراكة كاملة—نرفع الجزء الذي تضعه بين أيدينا، ونجعله يعمل كما يجب: بوضوح، واتساق، وتنفيذ يليق بقيمة مشروعك",
    cta: "ابدأ التقييم",
  },
} as const;

const FinalCtaSection = () => {
  const router = useRouter();
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  return (
    <section className="sticky top-0 z-0 min-h-[90vh] md:min-h-screen">
      <div className="absolute inset-0 bg-[var(--muted)] dark:bg-[var(--background)] transition-colors duration-300" />
      <div
        className="absolute inset-0 z-0 opacity-0 dark:opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(212,184,123,0.15) 0%, rgba(212,184,123,0) 50%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen p-8 text-center">
        <div className="max-w-3xl">
          <h2
            className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--foreground)] to-[var(--foreground)]/70 dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] leading-normal md:leading-normal"
            style={{ textWrap: "balance" }}
          >
            {copy.heading}
          </h2>
          <p
            className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 max-w-xl mx-auto"
            style={{ textWrap: "balance" }}
            dir={isArabic ? "rtl" : "ltr"}
          >
            {copy.body}
          </p>
          <div className="mt-12 flex justify-center">
            <Magnet padding={120} disabled={false} magnetStrength={18}>
              <div className="relative group w-full sm:w-auto">
                <span className="absolute -inset-0.5 rounded-full blur-lg bg-[var(--brand-primary)]/40 opacity-70 group-hover:opacity-100 transition duration-300" />
                <Button
                  size="lg"
                  className="relative z-10 rounded-full px-10 py-8 text-lg bg-[var(--brand-primary)] text-[var(--brand-dark)] font-bold hover:bg-[var(--brand-accent)] shadow-xl shadow-[var(--brand-primary)]/20 transition-all duration-300"
                  data-action="open-reviews"
                  onClick={() => router.push(`/${locale}/evaluate?open=form`)}
                >
                  {copy.cta}
                  <ArrowDown
                    className={`${
                      isArabic ? "ml-2" : "mr-2"
                    } h-5 w-5 inline-block animate-bounce`}
                  />
                </Button>
              </div>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
