"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export const OFFER = {
  ar: "🚀 ارتقِ بأعمالك لمستوى جديد: احصل على جلسة استشارية استراتيجية وتقييم شامل لمشروعك مجاناً لفترة محدودة!",
  en: "🚀 Elevate your business to the next level: Claim your complimentary strategic consultation and comprehensive project assessment today!",
};

export default function AnnouncementBar() {
  const { language } = useLanguage();
  const text = OFFER[language === "ar" ? "ar" : "en"];

  // Create enough duplicates to ensure a seamless loop
  const items = Array(10).fill(text);

  return (
    <div className="bg-[#b89458] text-[#080f0b] py-2 overflow-hidden flex whitespace-nowrap w-full relative z-[202]">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marquee 25s linear infinite;
          /* If RTL, direction might be reversed but since it's a fixed translation, we ensure it flows smoothly */
        }
        [dir="rtl"] .animate-marquee-fast {
          animation: marquee-rtl 25s linear infinite;
        }
        @keyframes marquee-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }
      `}</style>
      <div className="flex animate-marquee-fast w-max">
        {items.map((item, i) => (
          <span key={i} className="font-bold text-sm tracking-wide px-8">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
