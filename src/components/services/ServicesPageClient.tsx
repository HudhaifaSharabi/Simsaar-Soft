"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Workflow,
  Rocket,
  Code2,
  Wand2,
  ShieldCheck,
  Check,
} from "lucide-react";
import { useMemo } from "react";
import type { JSX } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  useFadeUp,
  useParallax,
  useScaleIn,
  useStagger,
} from "@/components/animations/gsap";
import { useLanguage } from "@/contexts/LanguageContext";
import { serviceCategories } from "@/data/services";

const icons: Record<string, JSX.Element> = {
  "marketing-systems": <Workflow className="h-5 w-5 text-emerald-200" />,
  "digital-production": <Rocket className="h-5 w-5 text-amber-200" />,
  "software-development": <Code2 className="h-5 w-5 text-sky-200" />,
  consulting: <Wand2 className="h-5 w-5 text-emerald-200" />,
  "white-label": <ShieldCheck className="h-5 w-5 text-amber-200" />,
};

const whyCards = [
  "نرفع المستوى—not ننفّذ مهام.",
  "نظام واحد يجمع التسويق + الإنتاج + التقنية + العمليات.",
  "نشتغل باسم الجهة أو باسم SimSaar.",
  "نأخذ عدد محدود لضمان التركيز والنتائج.",
  "وضوح، مساءلة، ومخرجات متقنة.",
];

const deliverySteps = [
  "Discovery & Evaluation",
  "System Design",
  "Content + Production Setup",
  "Marketing Operations",
  "Software & Integrations",
  "Performance Review & Improvement",
];

export default function ServicesPageClient() {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const evaluateHref = useMemo(() => `/${locale}/evaluate`, [locale]);
  const talkHref = "mailto:hello@simsaarsoft.com";

  const heroFade = useFadeUp({ y: 26 });
  const heroParallax = useParallax<HTMLDivElement>({ scrub: true });
  const gridStagger = useStagger({ stagger: 0.12, y: 28 });
  const whyStagger = useStagger({ stagger: 0.12, y: 18 });
  const timelineStagger = useStagger({ stagger: 0.1, x: 20, y: 0 });
  const ctaScale = useScaleIn();

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <main className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pb-16 pt-10 md:px-6 md:pt-14">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-14 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:px-10">
          <div
            ref={heroParallax}
            className="pointer-events-none absolute inset-0 opacity-60"
          >
            <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-emerald-400/14 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div ref={heroFade} className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-100">
              <span>النظام الواحد</span>
              <span className="h-px w-10 bg-emerald-200/60" />
              <span>نشتغل باسم الجهة</span>
              <span className="h-px w-10 bg-emerald-200/60" />
              <span>نرفع المستوى، مش نبيع باقات</span>
            </div>
            <h1 className="text-4xl font-black leading-[1.06] text-white md:text-5xl">
              Services designed to raise your organization’s level.
            </h1>
            <p className="max-w-3xl text-lg text-white/75 md:text-xl">
              We build, operate, and improve your marketing, production, software, and
              operations — as one integrated system.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={evaluateHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-[var(--brand-dark)] shadow-[0_18px_45px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Start Evaluation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#core-services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Explore Services
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Core service groups */}
        <section id="core-services" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-100">
                Our Core Service Groups
              </p>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                النظام الواحد — تسويق، إنتاج، تقنية، استشارات، White-label
              </h2>
            </div>
          </div>
          <div
            ref={gridStagger}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {serviceCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/services/${category.slug}`}
                className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_55px_rgba(0,0,0,0.35)] transition duration-200 hover:-translate-y-1 hover:border-emerald-200/60 hover:shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-white/10 opacity-0 transition duration-200 group-hover:opacity-100" />
                <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                  {icons[category.slug]}
                  {category.title}
                </div>
                <p className="relative z-10 text-sm text-white/75">
                  {category.summary}
                </p>
                <div className="relative z-10 space-y-2 text-sm text-white/75">
                  {category.subServices.slice(0, 4).map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-emerald-200" />
                      <span>{item}</span>
                    </div>
                  ))}
                  <p className="text-emerald-100">+ المزيد داخل الصفحة</p>
                </div>
                <span className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition group-hover:gap-3">
                  View details
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Why SimSaar */}
        <section className="space-y-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-100">
              Why SimSaar?
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">
              نظام واحد. باسم الجهة. نتائج واضحة.
            </h3>
          </div>
          <div
            ref={whyStagger}
            className="grid gap-3 md:grid-cols-2"
          >
            {whyCards.map((card) => (
              <div
                key={card}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_14px_40px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-emerald-200/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-transparent to-white/10 opacity-0 transition group-hover:opacity-100" />
                <div className="relative z-10 flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-200" />
                  <p className="text-sm text-white/80">{card}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How we deliver */}
        <section className="space-y-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-100">
              How we deliver your work
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">
              خطوات تشغيل واضحة برتم واحد
            </h3>
          </div>
          <div
            ref={timelineStagger}
            className="relative grid gap-4 md:grid-cols-2"
          >
            {deliverySteps.map((step, idx) => (
              <div
                key={step}
                className="group relative flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-100 font-semibold">
                  {idx + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{step}</p>
                  <p className="text-xs text-white/65">
                    جزء من النظام الواحد الذي يضمن وضوح التشغيل ومساءلة النتائج.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          ref={ctaScale}
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-600/15 via-emerald-500/10 to-white/10 p-8 shadow-[0_18px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-900/80">
                Ready?
              </p>
              <h3 className="text-2xl font-semibold text-white md:text-3xl">
                Ready to raise your organization’s level?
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
              <a
                href={talkHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-white font-semibold transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                Talk to SimSaar
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
