"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResultThanks() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }, cardRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className="rounded-3xl border border-white/10 bg-white/10 p-10 text-center text-white shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
        <CheckCircle className="h-10 w-10" />
      </div>
      <div className="mt-6 space-y-3">
        <h2 className="text-3xl font-black text-white">شكرًا! استلمنا تقييمك</h2>
        <p className="text-white/70">
          سيراجع الفريق إجاباتك يدويًا. في حال كانت الملاءمة عالية سنرتب معك
          جلسة تقييم مجانية خلال 24–48 ساعة، ونشاركك خطة الخطوات التالية.
        </p>
        <p className="text-sm text-white/50">
          تجد أدناه روابط مفيدة لو أحببت معرفة المزيد أثناء انتظارك لرسالتنا.
        </p>
      </div>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
        <Button
          asChild
          className="rounded-full px-10 py-6 text-base font-semibold shadow-[0_20px_40px_rgba(193,161,106,0.25)] bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
        >
          <Link href="/" className="inline-flex items-center gap-2">
            زيارة الموقع
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
        <Button
          asChild
          variant="ghost"
          className="rounded-full border border-white/20 px-8 py-5 text-white/80 hover:bg-white/10"
        >
          <Link href="/blog" className="inline-flex items-center gap-2">
            مقالات & دراسات
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

