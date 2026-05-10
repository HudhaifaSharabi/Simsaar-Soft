"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/contexts/LanguageContext";
import Magnet from "@/Animations/Magnet/Magnet";

gsap.registerPlugin(ScrollTrigger);

const COPY = {
  ar: {
    heading: "شاركنا توجيهاتك.. ودع التنفيذ علينا",
    subtext: "أدخل بياناتك الأساسية، وسيتواصل معك فريقنا لمناقشة كيف يمكننا أن نكون ذراعك التنفيذية.",
    fields: {
      name: "الاسم",
      company: "اسم الوكالة / الشركة",
      contact: "رقم التواصل أو البريد الإلكتروني",
      service: "الخدمة المهتم بها",
    },
    services: ["تسويق", "تصميم", "تطوير", "أخرى"],
    button: "اطلب تواصلنا الآن",
  },
  en: {
    heading: "Share your directions.. leave the execution to us",
    subtext: "Enter your basic details, and our team will contact you to discuss how we can be your execution arm.",
    fields: {
      name: "Name",
      company: "Agency / Company Name",
      contact: "Contact Number or Email",
      service: "Service of Interest",
    },
    services: ["Marketing", "Design", "Development", "Other"],
    button: "Request contact now",
  },
} as const;

const FinalCtaSection = () => {
  const { language } = useLanguage();
  const isAr = language === "ar";
  const copy = COPY[isAr ? "ar" : "en"];
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(".form-element", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      className="lead-form-section relative min-h-screen flex items-center justify-center bg-[#080f0b] text-[#f0f0f0] px-6 py-20 overflow-hidden"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Background Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(circle at center, rgba(212,184,123,0.08) 0%, rgba(8,15,11,1) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <div className="text-center mb-16 form-element">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-br from-[#f0f0f0] to-[#d4b87b] pb-4 leading-normal md:leading-normal"
            style={{ textWrap: "balance" }}
          >
            {copy.heading}
          </h2>
          <p className="text-lg md:text-xl text-[#f0f0f0]/60 max-w-xl mx-auto">
            {copy.subtext}
          </p>
        </div>

        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col form-element">
              <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.name}</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-[#253c3c] px-2 py-3 text-[#f0f0f0] outline-none focus:border-[#d4b87b] transition-colors duration-300 placeholder-[#f0f0f0]/20"
                placeholder={copy.fields.name}
              />
            </div>

            <div className="flex flex-col form-element">
              <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.company}</label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-[#253c3c] px-2 py-3 text-[#f0f0f0] outline-none focus:border-[#d4b87b] transition-colors duration-300 placeholder-[#f0f0f0]/20"
                placeholder={copy.fields.company}
              />
            </div>
          </div>

          <div className="flex flex-col form-element">
            <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.contact}</label>
            <input
              type="text"
              className="w-full bg-transparent border-b border-[#253c3c] px-2 py-3 text-[#f0f0f0] outline-none focus:border-[#d4b87b] transition-colors duration-300 placeholder-[#f0f0f0]/20"
              placeholder={copy.fields.contact}
            />
          </div>

          <div className="flex flex-col form-element">
            <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.service}</label>
            <select
              className="w-full bg-transparent border-b border-[#253c3c] px-2 py-3 text-[#f0f0f0] outline-none focus:border-[#d4b87b] transition-colors duration-300 appearance-none cursor-pointer"
            >
              <option value="" className="bg-[#080f0b] text-[#f0f0f0]/50">--</option>
              {copy.services.map((service, idx) => (
                <option key={idx} value={service} className="bg-[#080f0b] text-[#f0f0f0]">
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-10 flex justify-center form-element">
            <Magnet padding={100} disabled={false} magnetStrength={15}>
              <button
                type="submit"
                className="relative z-10 w-full sm:w-auto rounded-full px-14 py-5 text-lg font-bold bg-[#b89458] text-[#080f0b] hover:bg-[#d4b87b] transition-all duration-300 shadow-[0_0_30px_rgba(184,148,88,0.2)] hover:shadow-[0_0_40px_rgba(212,184,123,0.4)]"
              >
                {copy.button}
              </button>
            </Magnet>
          </div>
        </form>
      </div>
    </section>
  );
};

export default FinalCtaSection;
