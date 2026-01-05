import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "967784200010";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed z-50 flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(16,185,129,0.45)] ring-1 ring-white/30 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(16,185,129,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:translate-y-0 relative isolate overflow-hidden"
      style={{ insetInlineEnd: "1.5rem", bottom: "1.5rem" }}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-700" />
      <span className="pointer-events-none absolute inset-0 opacity-80 mix-blend-screen bg-[radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.25)_35%,rgba(255,255,255,0)_70%)]" />
      <span className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-10px_18px_rgba(0,0,0,0.28)]" />
      <span className="relative z-10 flex items-center gap-2">
        <MessageCircle
          className="h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]"
          aria-hidden="true"
        />
        <span>تواصل واتساب</span>
      </span>
    </a>
  );
}
