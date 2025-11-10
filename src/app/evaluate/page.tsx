import type { Metadata } from "next";
import Link from "next/link";
import EvaluationForm from "./EvaluationForm";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "تقييم العميل | Simsaar Soft",
  description: "أجب عن أسئلة قصيرة لنعرف مدى جاهزيتك للتعاون معنا.",
};

export default function EvaluatePage() {
  return (
    <main
      dir="rtl"
      className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <section className="relative overflow-hidden border-b border-white/5 py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(193,161,106,0.25),_transparent_60%)]" />
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 text-center text-white">
          <div className="rounded-full border border-amber-200/40 bg-amber-200/10 px-6 py-3 text-sm text-amber-100/90">
            تنبيه: في حال كان تقييمك متوافقًا معنا ستحصل على جلسة تقييم مجانية.
          </div>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.6em] text-[var(--brand-primary)]">
              Evaluation / التقييم
            </p>
            <h1
              className="text-4xl font-black leading-snug md:text-6xl"
              style={{ textWrap: "balance" }}
            >
              هل مشروعك مناسب للتعاون معنا؟
            </h1>
            <p className="text-lg text-white/70 md:text-xl">
              جاوب باختصار لنفهم ملاءمة مشروعك ومرحلة جاهزيتك. فريقنا يراجع كل
              تقديم يدويًا ويعاود التواصل خلال 24–48 ساعة.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="rounded-full px-10 py-6 text-base font-semibold shadow-[0_20px_40px_rgba(193,161,106,0.25)] bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
            >
              <Link href="#evaluation-form">ابدأ التقييم الآن</Link>
            </Button>
            <div className="rounded-full border border-white/20 px-6 py-4 text-sm text-white/70">
              يستغرق أقل من 5 دقائق • لا حاجة لبيانات حساسة
            </div>
          </div>
        </div>
      </section>

      <EvaluationForm dir="rtl" />
    </main>
  );
}
