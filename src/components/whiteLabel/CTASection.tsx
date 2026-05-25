"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import Magnet from "@/Animations/Magnet/Magnet";
import { useState } from "react";
import { OFFER } from "@/components/AnnouncementBar";

const COPY = {
  en: {
    title: "Ready to scale your agency?",
    subtitle: "Leave your details below. Our partnership team will contact you within 24 hours to discuss how we can become your silent execution arm.",
    fields: {
      name: "Name",
      company: "Agency / Company Name",
      contact: "Contact Number or Email",
      service: "Services of Interest (You can select multiple)",
    },
    services: ["Marketing", "Design", "Development", "Other"],
    submitText: "Request Partnership",
    submittingText: "Sending...",
    successMessage: "Thank you. We will be in touch shortly.",
  },
  ar: {
    title: "هل أنت مستعد لتوسيع نطاق وكالتك؟",
    subtitle: "اترك بياناتك أدناه. سيتواصل معك فريق الشراكات خلال 24 ساعة لنبدأ العمل كذراع تنفيذي خفي لك.",
    fields: {
      name: "الاسم",
      company: "اسم الوكالة / الشركة",
      contact: "رقم التواصل أو البريد الإلكتروني",
      service: "الخدمات المهتم بها (يمكنك اختيار أكثر من خدمة)",
    },
    services: ["تسويق", "تصميم", "تطوير", "أخرى"],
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
  
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    contact: "",
    services: [] as string[],
  });
  const [errors, setErrors] = useState({
    name: false,
    company: false,
    contact: false,
    services: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: !formData.name.trim(),
      company: !formData.company.trim(),
      contact: !formData.contact.trim(),
      services: formData.services.length === 0,
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry");
      }

      setIsSuccess(true);
    } catch (error) {
      console.error("Submission Error:", error);
      alert(isArabic ? "حدث خطأ أثناء الإرسال. الرجاء المحاولة مرة أخرى." : "An error occurred during submission. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: false }));
    }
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
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-[#d4b87b]/30 bg-[#d4b87b]/10 text-[#d4b87b] text-sm md:text-base font-semibold shadow-[0_0_20px_rgba(212,184,123,0.15)]">
              {OFFER[isArabic ? "ar" : "en"]}
            </div>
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
                    <label className="text-sm text-white/60 px-2">{copy.fields.name}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: false });
                      }}
                      className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none focus:bg-white/10 transition-all ${
                        errors.name ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-[#d4b87b]/50"
                      }`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/60 px-2">{copy.fields.company}</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => {
                        setFormData({ ...formData, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: false });
                      }}
                      className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none focus:bg-white/10 transition-all ${
                        errors.company ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-[#d4b87b]/50"
                      }`}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm text-white/60 px-2">{copy.fields.contact}</label>
                  <input
                    type="text"
                    required
                    dir={isArabic ? "rtl" : "ltr"}
                    value={formData.contact}
                    onChange={(e) => {
                      setFormData({ ...formData, contact: e.target.value });
                      if (errors.contact) setErrors({ ...errors, contact: false });
                    }}
                    className={`w-full bg-white/5 border rounded-2xl px-5 py-4 text-white focus:outline-none focus:bg-white/10 transition-all ${isArabic ? 'text-right' : 'text-left'} ${
                      errors.contact ? "border-red-500 focus:border-red-400" : "border-white/10 focus:border-[#d4b87b]/50"
                    }`}
                  />
                </div>

                <div className="space-y-3">
                  <label className={`text-sm px-2 block transition-colors ${errors.services ? "text-red-500" : "text-white/60"}`}>
                    {copy.fields.service}
                  </label>
                  <div className="flex flex-wrap gap-2 px-2">
                    {copy.services.map((service, idx) => {
                      const isSelected = formData.services.includes(service);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`px-4 py-2 rounded-full border transition-all text-sm font-medium ${
                            isSelected
                              ? "border-[#d4b87b] bg-[#d4b87b]/10 text-[#d4b87b]"
                              : errors.services
                                ? "border-red-500/50 text-red-500/80 hover:border-red-500 hover:text-red-500 bg-white/5"
                                : "border-white/10 text-white/60 hover:border-white/30 hover:text-white bg-white/5"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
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
