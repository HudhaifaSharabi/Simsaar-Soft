"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Magnet from "@/Animations/Magnet/Magnet";
import { useState } from "react";

const COPY = {
  en: {
    title: "Ready to scale your agency?",
    subtitle: "Leave your details below. Our partnership team will contact you within 24 hours to discuss how we can become your silent execution arm.",
    nameLabel: "Your Name",
    agencyLabel: "Agency Name",
    phoneLabel: "Phone Number (WhatsApp)",
    submitText: "Request Partnership",
    submittingText: "Sending...",
    successMessage: "Thank you. We will be in touch shortly.",
  },
  ar: {
    title: "هل أنت مستعد لتوسيع نطاق وكالتك؟",
    subtitle: "اترك بياناتك أدناه. سيتواصل معك فريق الشراكات خلال 24 ساعة لنبدأ العمل كذراع تنفيذي خفي لك.",
    nameLabel: "الاسم الكريم",
    agencyLabel: "اسم الوكالة",
    phoneLabel: "رقم الجوال (واتساب)",
    submitText: "طلب شراكة تنفيذية",
    submittingText: "جاري الإرسال...",
    successMessage: "شكراً لك. سنتواصل معك في أقرب وقت.",
  },
} as const;

const CTASection = () => {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const isArabic = locale === "ar";
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section
      id="wl-cta"
      className="bg-[#080f0b] text-white py-24 sm:py-32 relative overflow-hidden"
    >
      {/* Decorative Gradients */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d4b87b]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d4b87b]/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4b87b]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-br from-[#f0f0f0] to-[#d4b87b] pb-2">
              {copy.title}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto">
              {copy.subtitle}
            </p>
          </div>

          <div className="bg-[#131c18] border border-[#253c3c]/50 rounded-[2rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4b87b]/5 blur-[80px] rounded-full pointer-events-none" />
            
            {isSuccess ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#d4b87b]/10 text-[#d4b87b] mb-6 border border-[#d4b87b]/20">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{copy.successMessage}</h3>
              </div>
            ) : (
              <form onSubmit={handleSubmit} dir={isArabic ? "rtl" : "ltr"} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-white/60 px-2">{copy.nameLabel}</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#d4b87b]/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/60 px-2">{copy.agencyLabel}</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#d4b87b]/50 focus:bg-white/10 transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm text-white/60 px-2">{copy.phoneLabel}</label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    className={`w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#d4b87b]/50 focus:bg-white/10 transition-all ${isArabic ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div className="pt-6 flex justify-center">
                  <Magnet padding={50} disabled={false} magnetStrength={5}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative group w-full sm:w-auto min-w-[240px]"
                    >
                      <span className="absolute -inset-1 rounded-full blur-lg bg-[#d4b87b]/30 opacity-50 group-hover:opacity-100 transition duration-300" />
                      <span className="relative z-10 block rounded-full px-10 py-5 text-lg font-bold bg-[#b89458] text-[#080f0b] hover:bg-[#d4b87b] shadow-xl transition-all duration-300 text-center">
                        {isSubmitting ? copy.submittingText : copy.submitText}
                      </span>
                    </button>
                  </Magnet>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
