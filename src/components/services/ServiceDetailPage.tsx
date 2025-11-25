"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  useFadeIn,
  useFadeUp,
  useParallax,
  useScaleIn,
  useStagger,
} from "@/components/animations/gsap";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ServiceGroup } from "@/data/services";

type ServiceDetailPageProps = {
  detail: ServiceGroup;
};

export default function ServiceDetailPage({ detail }: ServiceDetailPageProps) {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const evaluateHref = `/${locale}/evaluate`;
  const meetingHref = "mailto:hello@simsaarsoft.com";

  const heroFade = useFadeUp();
  const heroParallax = useParallax<HTMLDivElement>({ scrub: true });
  const itemsStagger = useStagger({ stagger: 0.12, y: 22 });
  const outcomesStagger = useStagger({ stagger: 0.1, x: 18, y: 0 });
  const workflowStagger = useStagger({ stagger: 0.1, y: 18 });
  const ctaScale = useScaleIn();
  const introFade = useFadeIn({ duration: 1 });

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <main className="mx-auto flex max-w-5xl flex-col gap-12 px-4 pb-16 pt-12 md:px-6 md:pt-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-12 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:px-10">
          <div
            ref={heroParallax}
            className="pointer-events-none absolute inset-0 opacity-60"
          >
            <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-emerald-400/14 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div ref={heroFade} className="relative z-10 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-100">
              Services / {detail.title}
            </p>
            <h1 className="text-4xl font-black leading-[1.05] md:text-5xl">
              {detail.title}
            </h1>
            <p className="text-lg text-white/70 md:text-xl">{detail.summary}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={evaluateHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-[var(--brand-dark)] shadow-[0_18px_45px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Evaluation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Back to Services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          ref={introFade}
          className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:p-8"
        >
          <p className="text-lg text-white/80">{detail.heroIntro}</p>
          <p className="text-sm text-white/65">{detail.description}</p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-100">
                What this service covers
              </p>
              <h3 className="text-2xl font-semibold md:text-3xl">التفاصيل</h3>
            </div>
          </div>
          <div
            ref={itemsStagger}
            className="grid gap-4 md:grid-cols-2"
          >
            {detail.subServices.map((item) => (
              <div
                key={item}
                className="group relative flex gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-200 hover:-translate-y-1 hover:border-emerald-200/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-amber-200/12 opacity-0 transition group-hover:opacity-100" />
                <Check className="relative z-10 mt-0.5 h-4 w-4 text-emerald-200" />
                <p className="relative z-10 text-sm text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100">
              Outcomes we deliver
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">النتائج</h3>
          </div>
          <div
            ref={outcomesStagger}
            className="grid gap-3 md:grid-cols-2"
          >
            {detail.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-emerald-200/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-transparent to-amber-300/12 opacity-0 transition group-hover:opacity-100" />
                <div className="relative z-10 flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-emerald-200" />
                  <p className="text-sm text-white/80">{outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100">
              How we work
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">مسار التنفيذ المصغّر</h3>
          </div>
          <div
            ref={workflowStagger}
            className="grid gap-3 md:grid-cols-2"
          >
            {detail.workflow.map((step, idx) => (
              <div
                key={step}
                className="group relative flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-100 font-semibold">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{step}</p>
                  <p className="text-xs text-white/65">
                    جزء من الرتم التشغيلي لضمان وضوح وسرعة التنفيذ.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {detail.proof && detail.proof.length > 0 && (
          <section className="space-y-3">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-100">
                Proof / Authority
              </p>
              <h3 className="text-2xl font-semibold md:text-3xl">أدلة العمل</h3>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {detail.proof.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>
        )}

        <section
          ref={ctaScale}
          className="overflow-hidden rounded-3xl border border-amber-200/30 bg-gradient-to-r from-emerald-600/15 via-emerald-500/10 to-white/10 p-8 shadow-[0_18px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-900/80">
                Next Step
              </p>
              <h3 className="text-2xl font-semibold text-white md:text-3xl">
                Ready to start the evaluation?
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={evaluateHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-[var(--brand-dark)] font-semibold shadow-[0_16px_45px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Evaluation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href={meetingHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-white font-semibold transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Book a Meeting
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
