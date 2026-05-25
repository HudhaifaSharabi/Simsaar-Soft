"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/contexts/LanguageContext";
import Magnet from "@/Animations/Magnet/Magnet";
import { OFFER } from "@/components/AnnouncementBar";

gsap.registerPlugin(ScrollTrigger);

const COPY = {
  ar: {
    heading: "شاركنا توجيهاتك.. ودع التنفيذ علينا",
    subtext: "أدخل بياناتك الأساسية، وسيتواصل معك فريقنا لمناقشة كيف يمكننا أن نكون ذراعك التنفيذية.",
    fields: {
      name: "الاسم",
      company: "اسم الوكالة / الشركة",
      contact: "رقم التواصل أو البريد الإلكتروني",
      service: "الخدمات المهتم بها (يمكنك اختيار أكثر من خدمة)",
    },
    services: ["تسويق", "تصميم", "تطوير", "أخرى"],
    button: "اطلب تواصلنا الآن",
    submitting: "جاري الإرسال...",
    success: "شكراً لك. سنتواصل معك في أقرب وقت.",
  },
  en: {
    heading: "Share your directions.. leave the execution to us",
    subtext: "Enter your basic details, and our team will contact you to discuss how we can be your execution arm.",
    fields: {
      name: "Name",
      company: "Agency / Company Name",
      contact: "Contact Number or Email",
      service: "Services of Interest (You can select multiple)",
    },
    services: ["Marketing", "Design", "Development", "Other"],
    button: "Request contact now",
    submitting: "Sending...",
    success: "Thank you. We will be in touch shortly.",
  },
} as const;

const FinalCtaSection = () => {
  const { language } = useLanguage();
  const isAr = language === "ar";
  const copy = COPY[isAr ? "ar" : "en"];
  const sectionRef = useRef<HTMLElement>(null);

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
      alert(isAr ? "حدث خطأ أثناء الإرسال. الرجاء المحاولة مرة أخرى." : "An error occurred during submission. Please try again.");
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
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-[#d4b87b]/30 bg-[#d4b87b]/10 text-[#d4b87b] text-sm md:text-base font-semibold shadow-[0_0_20px_rgba(212,184,123,0.15)]">
            {OFFER[isAr ? "ar" : "en"]}
          </div>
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

        {isSuccess ? (
          <div className="text-center py-12 form-element">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#d4b87b]/10 text-[#d4b87b] mb-6 border border-[#d4b87b]/20">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#f0f0f0] mb-4">{copy.success}</h3>
          </div>
        ) : (
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col form-element">
                <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: false });
                  }}
                  className={`w-full bg-transparent border-b px-2 py-3 text-[#f0f0f0] outline-none transition-colors duration-300 placeholder-[#f0f0f0]/20 ${
                    errors.name ? "border-red-500 focus:border-red-400" : "border-[#253c3c] focus:border-[#d4b87b]"
                  }`}
                  placeholder={copy.fields.name}
                />
              </div>

              <div className="flex flex-col form-element">
                <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.company}</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => {
                    setFormData({ ...formData, company: e.target.value });
                    if (errors.company) setErrors({ ...errors, company: false });
                  }}
                  className={`w-full bg-transparent border-b px-2 py-3 text-[#f0f0f0] outline-none transition-colors duration-300 placeholder-[#f0f0f0]/20 ${
                    errors.company ? "border-red-500 focus:border-red-400" : "border-[#253c3c] focus:border-[#d4b87b]"
                  }`}
                  placeholder={copy.fields.company}
                />
              </div>
            </div>

            <div className="flex flex-col form-element">
              <label className="text-sm text-[#f0f0f0]/50 mb-2 font-medium">{copy.fields.contact}</label>
              <input
                type="text"
                required
                value={formData.contact}
                onChange={(e) => {
                  setFormData({ ...formData, contact: e.target.value });
                  if (errors.contact) setErrors({ ...errors, contact: false });
                }}
                className={`w-full bg-transparent border-b px-2 py-3 text-[#f0f0f0] outline-none transition-colors duration-300 placeholder-[#f0f0f0]/20 ${
                  errors.contact ? "border-red-500 focus:border-red-400" : "border-[#253c3c] focus:border-[#d4b87b]"
                }`}
                placeholder={copy.fields.contact}
              />
            </div>

            <div className="flex flex-col form-element">
              <label className={`text-sm mb-4 font-medium transition-colors ${errors.services ? "text-red-500" : "text-[#f0f0f0]/50"}`}>{copy.fields.service}</label>
              <div className="flex flex-wrap gap-3">
                {copy.services.map((service, idx) => {
                  const isSelected = formData.services.includes(service);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`px-5 py-2.5 rounded-full border transition-all duration-300 text-sm font-medium ${
                        isSelected
                          ? "border-[#d4b87b] bg-[#d4b87b]/10 text-[#d4b87b]"
                          : errors.services 
                            ? "border-red-500/50 text-red-500/80 hover:border-red-500 hover:text-red-500" 
                            : "border-[#253c3c] text-[#f0f0f0]/60 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-10 flex justify-center form-element">
              <Magnet padding={100} disabled={false} magnetStrength={15}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative z-10 w-full sm:w-auto rounded-full px-14 py-5 text-lg font-bold bg-[#b89458] text-[#080f0b] hover:bg-[#d4b87b] transition-all duration-300 shadow-[0_0_30px_rgba(184,148,88,0.2)] hover:shadow-[0_0_40px_rgba(212,184,123,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? copy.submitting : copy.button}
                </button>
              </Magnet>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default FinalCtaSection;
