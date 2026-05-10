"use client";

import { useState, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQ_COPY = {
  ar: {
    title: "إجابات مباشرة ومحددة",
    subtitle: "وضوح تام يبني الثقة—كيف يعمل نموذج الشريك التنفيذي الخفي",
    questions: [
      {
        q: "كيف نضمن سرية العمل؟",
        a: "نوقع اتفاقية عدم إفشاء صارمة (NDA) قانونية قبل البدء. نحن نعمل كفريق داخلي لك وتحت اسم وكالتك بالكامل، ولا ننسب أي عمل لأنفسنا أبداً.",
      },
      {
        q: "هل سيعرف عميلي أن 'سمسار' هي من تنفذ العمل؟",
        a: "مستحيل. مخرجاتنا، ملفاتنا، وحتى تواصلنا (إن لزم) يكون دائماً بهوية وكالتك. نحن الذراع التنفيذية الصامتة التي ترفع من قدرتك الاستيعابية دون ترك أي بصمة.",
      },
      {
        q: "كيف تضمنون جودة تليق باسم وكالتنا؟",
        a: "عملياتنا تعتمد على (Quality Assurance) صارم قبل تسليمك أي مهمة. نحن لا نسرع على حساب الجودة، بل نضبط مسار العمل ليكون جاهزاً للعرض المباشر على عميلك.",
      },
      {
        q: "كيف يتم حساب التكاليف في التنفيذ بالباطن (White-Label)؟",
        a: "نقدم تسعيراً واضحاً ومخصصاً لوكالات الـ B2B يتيح لك إضافة هامش ربحك (Markup) بأريحية تامة، لترفع من أرباحك دون تحمل تكاليف الموظفين الثابتة.",
      },
    ],
  },
  en: {
    title: "Direct & Clear Answers",
    subtitle: "Absolute clarity builds trust—how our silent execution model works",
    questions: [
      {
        q: "How do we guarantee confidentiality?",
        a: "We sign a strict, legally binding Non-Disclosure Agreement (NDA) before starting. We operate entirely under your agency's name and never claim the work as our own.",
      },
      {
        q: "Will my clients ever know Simsaar is executing the work?",
        a: "Never. All deliverables, files, and communications are strictly branded as your agency. We are your silent execution arm, expanding your capacity without leaving a footprint.",
      },
      {
        q: "How do you ensure the quality matches our agency standards?",
        a: "Our operations rely on rigorous internal Quality Assurance before anything reaches you. We don't rush blindly; we refine the output so it's instantly ready for your client.",
      },
      {
        q: "How does pricing work for White-Label execution?",
        a: "We provide clear, predictable B2B wholesale rates, allowing you to comfortably add your markup. You increase your margins without the risk of fixed overhead costs.",
      },
    ],
  },
} as const;

export default function HomeFaqSection() {
  const { language } = useLanguage();
  const isAr = language === "ar";
  const t = FAQ_COPY[isAr ? "ar" : "en"];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const qElements = gsap.utils.toArray<HTMLElement>(".faq-item");
      
      gsap.fromTo(
        qElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    },
    { scope: containerRef }
  );

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // توليد JSON-LD FAQ لتحسين الذكاء الاصطناعي (AIO)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      ref={containerRef}
      className="relative py-24 px-6 overflow-hidden bg-transparent"
      dir={isAr ? "rtl" : "ltr"}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,1)_0%,transparent_50%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#f0f0f0] to-[#d4b87b] leading-tight mb-6 pb-2"
            style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}
          >
            {t.title}
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-medium">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {t.questions.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="faq-item group border border-white/10 bg-white/5 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-[#d4b87b]/30"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-start px-6 py-5 flex items-center justify-between gap-4 outline-none"
                >
                  <h3 className={`text-lg md:text-xl font-bold transition-colors duration-300 ${isOpen ? "text-[#d4b87b]" : "text-[#f0f0f0] group-hover:text-white"}`}>
                    {item.q}
                  </h3>
                  <div
                    className={`relative shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${
                      isOpen ? "bg-[#d4b87b]/20 border-[#d4b87b]/50 rotate-45" : "bg-transparent group-hover:bg-white/10"
                    }`}
                  >
                    <span className={`absolute w-3 h-[2px] rounded-full transition-colors ${isOpen ? "bg-[#d4b87b]" : "bg-white"}`} />
                    <span className={`absolute h-3 w-[2px] rounded-full transition-colors ${isOpen ? "bg-[#d4b87b]" : "bg-white"}`} />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pt-0 text-base md:text-lg text-[#f0f0f0]/80 leading-relaxed font-medium">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
