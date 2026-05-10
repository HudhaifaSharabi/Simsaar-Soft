"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Magnet from "@/Animations/Magnet/Magnet";

const COPY = {
  en: {
    hook: "White-Label Execution",
    title: "Scaling your agency shouldn't mean more stress.",
    sub: "Are increasing client requests overwhelming your team? We are your silent execution arm, delivering premium work under your brand.",
    cta: "Become a Partner Today",
  },
  ar: {
    hook: "تنفيذ White-Label",
    title: "نمو وكالتك لا يجب أن يعني ضغطاً أكثر على فريقك.",
    sub: "هل كثرة الطلبات تستنزف وقتك وتقلل الجودة؟ نحن ذراعك التنفيذي الخفي، نسلّم لك مخرجات فاخرة وتعمل باسمك بالكامل.",
    cta: "ابدأ شراكتك التنفيذية اليوم",
  },
} as const;

const Hero = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const items = ref.current.querySelectorAll<HTMLElement>("[data-hero-line]");
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.2 }
      );
      gsap.fromTo(
        ".hero-image",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out", delay: 0.3 }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="wl-hero"
      className="relative min-h-screen overflow-hidden bg-[#080f0b] text-[#f0f0f0] pt-24 pb-12 flex items-center"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 pointer-events-none opacity-50 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_-5%,rgba(212,184,123,0.15),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(37,60,60,0.35),transparent_52%)]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Column */}
          <div className="w-full space-y-8 md:space-y-10 order-2 lg:order-1 text-center lg:text-start">
            <div className="flex justify-center lg:justify-start">
              <span
                data-hero-line
                className="hero-hook inline-flex items-center gap-2 rounded-full border border-[#d4b87b]/30 bg-[#d4b87b]/10 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#d4b87b] font-medium"
              >
                {copy.hook}
              </span>
            </div>
            
            <h1
              data-hero-line
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight md:leading-tight lg:leading-tight text-transparent bg-clip-text bg-gradient-to-br from-[#f0f0f0] to-[#f0f0f0]/60 pb-4"
              style={{ textWrap: "balance" }}
            >
              {copy.title}
            </h1>
            
            <p
              data-hero-line
              className="text-lg sm:text-xl text-[#f0f0f0]/80 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              style={{ textWrap: "balance" }}
            >
              {copy.sub}
            </p>

            <div data-hero-line className="pt-4 flex justify-center lg:justify-start">
              <Magnet padding={80} disabled={false} magnetStrength={10}>
                <button
                  onClick={() => document.getElementById("wl-cta")?.scrollIntoView({ behavior: "smooth" })}
                  className="relative group w-full sm:w-auto"
                >
                  <span className="absolute -inset-1 rounded-full blur-lg bg-[#d4b87b]/40 opacity-50 group-hover:opacity-100 transition duration-300" />
                  <span className="relative z-10 block rounded-full px-10 py-5 text-lg font-bold bg-[#b89458] text-[#080f0b] hover:bg-[#d4b87b] shadow-xl transition-all duration-300 w-full text-center">
                    {copy.cta}
                  </span>
                </button>
              </Magnet>
            </div>
          </div>

          {/* Image Column */}
          <div className="hero-image relative order-1 lg:order-2 w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-[#d4b87b]/5 border border-[#ffffff]/10 group">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200"
              alt="Execution team"
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080f0b] via-transparent to-transparent opacity-80" />
            <div className="absolute inset-0 bg-[#080f0b]/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
