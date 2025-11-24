"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Sparkles } from "lucide-react";

import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Post } from "@/data/posts";

gsap.registerPlugin(useGSAP);

type BlogHeroProps = {
  highlight: Post;
  locale: Locale;
};

const HERO_COPY = {
  en: {
    eyebrow: "Growth partner content hub",
    title: "Insights that move organizations forward.",
    subtitle:
      "Deep, practical articles for leaders who want to fix what is broken, strengthen what works, and move their organization to the next level.",
    primary: "Start Reading",
    secondary: "Get Weekly Insights",
    highlighted: "Highlighted article",
    outcomeLabel: "Outcome focus",
    published: "Published",
    writtenFor:
      "Written for founders, CEOs, directors, and department heads who want clarity on what to change next.",
    readInsight: "Read the insight",
  },
  ar: {
    eyebrow: "مركز محتوى شريك النمو",
    title: "رؤى تدفع مؤسستك إلى الأمام.",
    subtitle:
      "مقالات عميقة وعملية للقيادات التي تريد إصلاح ما لا يعمل، تعزيز ما يعمل، والارتقاء بالمؤسسة للمرحلة التالية.",
    primary: "ابدأ القراءة",
    secondary: "احصل على رؤى أسبوعية",
    highlighted: "مقال مميز",
    outcomeLabel: "النتيجة المتوقعة",
    published: "تاريخ النشر",
    writtenFor:
      "موجهة للمديرين التنفيذيين ورؤساء الأقسام ممن يحتاجون وضوح الخطوة التالية.",
    readInsight: "اقرأ المقال",
  },
} as const;

export function BlogHero({ highlight, locale }: BlogHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const copy = HERO_COPY[locale] ?? HERO_COPY.en;

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-fade", {
          opacity: 0,
          y: 26,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
        });

        gsap.to(".hero-blob", {
          y: 12,
          x: 8,
          repeat: -1,
          yoyo: true,
          duration: 6,
          ease: "sine.inOut",
        });

        gsap.to(".hero-blob-alt", {
          y: -10,
          x: -6,
          repeat: -1,
          yoyo: true,
          duration: 7,
          ease: "sine.inOut",
        });
      }, heroRef);

      return () => ctx.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-white/10",
        "bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950",
        "px-6 py-14 md:px-10 md:py-16 text-white shadow-2xl",
      )}
    >
      <div className="absolute inset-0 opacity-60">
        <div className="hero-blob absolute -left-10 top-0 h-56 w-56 rounded-full bg-emerald-400/30 blur-3xl" />
        <div className="hero-blob-alt absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.08),transparent_30%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(16,185,129,.12),transparent_26%)]" />
      </div>

      <div className="relative z-10 grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <div className="hero-fade inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-50 shadow-[0_10px_45px_rgba(16,185,129,0.25)] backdrop-blur">
            <Sparkles className="h-4 w-4 text-amber-200" />
            {copy.eyebrow}
          </div>
          <h1 className="hero-fade text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-[52px]">
            {copy.title}
          </h1>
          <p className="hero-fade text-lg text-white/70 md:text-xl">
            {copy.subtitle}
          </p>

          <div className="hero-fade flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <a
              href="#articles"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-[var(--brand-dark)] font-semibold shadow-[0_15px_45px_rgba(52,211,153,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              {copy.primary}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              {copy.secondary}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <p className="hero-fade text-sm text-white/60">{copy.writtenFor}</p>
        </div>

        <div className="hero-fade relative">
          <div className="absolute -inset-4 rounded-[26px] bg-gradient-to-br from-white/10 via-white/5 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-white/10 p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              <span>{copy.highlighted}</span>
              <span className="rounded-full bg-black/30 px-3 py-1 text-amber-100">
                {highlight.category}
              </span>
            </div>
            <h3 className="text-2xl font-semibold leading-tight text-white">
              {highlight.title}
            </h3>
            <p className="mt-3 text-base text-white/70">{highlight.excerpt}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span className="rounded-full bg-white/10 px-3 py-1">Featured</span>
              <span className="rounded-full bg-white/5 px-3 py-1">{highlight.readTime}</span>
            </div>
            <Link
              href={`/${locale}/blog/${highlight.slug}`}
              className="mt-6 inline-flex items-center gap-2 text-emerald-200 transition hover:gap-3"
            >
              {copy.readInsight}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/70">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs uppercase tracking-[0.16em] text-emerald-100">
                  {copy.outcomeLabel}
                </p>
                <p className="mt-1 font-semibold text-white">
                  {highlight.outcome ?? highlight.excerpt}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs uppercase tracking-[0.16em] text-emerald-100">
                  {copy.published}
                </p>
                <p className="mt-1 font-semibold text-white">
                  {new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }).format(new Date(highlight.publishedAt))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
