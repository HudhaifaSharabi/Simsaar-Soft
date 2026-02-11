"use client";

import { MessageCircle, Sparkles } from "lucide-react";
import { trackClick, WHATSAPP_URL } from "@/lib/event-tracking";

export function HeroCta() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          void trackClick("hero_section");
        }}
        className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#25D366] px-8 py-5 text-lg font-bold text-white shadow-[0_20px_55px_rgba(37,211,102,0.45)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-[0_26px_65px_rgba(37,211,102,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 sm:w-auto"
        aria-label="استفسر عن العرض عبر الواتساب"
      >
        <span className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/20 blur-2xl" />
        <span className="relative z-10 flex items-center gap-2">
          <MessageCircle className="h-6 w-6 animate-pulse" />
          استفسر عن العرض واتساب
        </span>
      </a>

      <div className="flex flex-col items-start justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80 shadow-lg backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span className="font-semibold text-white">ضمان ذهبي:</span>
        </div>
        <span>الدفع بعد الاتفاق </span>
      </div>
    </div>
  );
}
