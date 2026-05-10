"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "./Reveal";
import Image from "next/image";

const COPY = {
  en: {
    hook: "Your Silent Partner",
    title: "We are the execution arm behind successful agencies.",
    description: "We understand the pressure of maintaining quality while scaling. For years, we've quietly operated behind the scenes for top agencies, delivering premium work that makes them look brilliant. Our success is your success.",
    bullets: [
      { title: "Zero Footprint", desc: "Our team never communicates with your clients. You take all the credit." },
      { title: "Brand-Aligned", desc: "We study and adapt to your agency's unique voice and style guidelines." },
      { title: "Instant Capacity", desc: "Access a full team of experts immediately without the hiring overhead." },
    ],
    summary: "We elevate the work you trust us with—and deliver it under your brand.",
  },
  ar: {
    hook: "شريكك الخفي",
    title: "نحن الذراع التنفيذي خلف نجاح أفضل الوكالات.",
    description: "ندرك تماماً حجم الضغط للحفاظ على الجودة أثناء التوسع. لسنوات، عملنا بهدوء خلف الكواليس لوكالات رائدة، ننتج أعمالاً فاخرة تجعلهم يبرزون. نجاحنا هو أن تنجح أنت باسمك.",
    bullets: [
      { title: "ظهور صفري", desc: "فريقنا لا يتواصل أبداً مع عملائك. أنت من يحصد كل التقدير والنجاح." },
      { title: "تنفيذ يشبه هويتك", desc: "ندرس أسلوب وكالتك ونتكيف معه لنقدم المخرجات بنفس معاييرك ولغتك." },
      { title: "قدرة استيعابية فورية", desc: "احصل على فريق كامل من الخبراء فوراً دون تكاليف ومخاطر التوظيف." },
    ],
    summary: "نرفع جودة الأعمال التي تضع ثقتك بنا لتنفيذها—ونسلمها باسمك.",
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
      className="bg-[#080f0b] text-white py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#d4b87b]/[0.02]" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div
          dir={isArabic ? "rtl" : "ltr"}
          className="grid gap-12 lg:grid-cols-2 items-center"
        >
          {/* Image Content */}
          <div className="relative w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden order-2 lg:order-1">
            <div className="absolute inset-0 bg-[#d4b87b]/10 z-10 mix-blend-overlay" />
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
              alt="Professional partnership"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-8 order-1 lg:order-2">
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
              <p className="text-lg text-white/70 leading-relaxed">
                {copy.description}
              </p>
            </div>

            <Reveal className="space-y-6" stagger={0.15}>
              {copy.bullets.map((item, idx) => (
                <div
                  key={idx}
                  data-reveal-item
                  className="flex flex-col gap-1 p-5 rounded-2xl bg-[#131c18] border border-[#253c3c]/50 hover:border-[#d4b87b]/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center h-6 w-6 rounded-full bg-[#d4b87b]/20 text-[#d4b87b]">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-base text-white/60 mr-9 ml-9">{item.desc}</p>
                </div>
              ))}
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySimSaar;
