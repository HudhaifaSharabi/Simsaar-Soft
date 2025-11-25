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

export default function ServicesPageClient() {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const evaluateHref = useMemo(() => `/${locale}/evaluate`, [locale]);
  const talkHref = "mailto:hello@simsaarsoft.com";

  const copy = useMemo(
    () => ({
      en: {
        heroBadges: ["Raise your level", "Operate as one system", "Make outcomes repeatable"],
        heroTitle: "Services designed to raise your organization’s level.",
        heroSubtitle:
          "We build, operate, and improve your marketing, production, software, and operations — as one integrated system.",
        primaryCta: "Start Evaluation",
        secondaryCta: "Explore Services",
        coreKicker: "Our core service groups",
        coreTitle: "Marketing systems, production, tech, consulting, white-label.",
        moreLabel: "View details",
        extraLabel: "+ More inside the page",
        whyKicker: "Why SimSaar?",
        whyTitle: "Product. Ops. GTM. Working together.",
        howKicker: "How we deliver your work",
        howTitle: "A clear, staged delivery rhythm",
        readyKicker: "Ready?",
        readyTitle: "Ready to raise your organization’s level?",
        talkCta: "Talk to SimSaar",
        whyCards: [
          "Systems that serve outcomes—not just code.",
          "Product + ops + marketing aligned under one plan.",
          "We run the motion with your team, not beside it.",
          "Execution with dashboards, playbooks, and QA.",
          "Security, bilingual delivery, and reliability.",
        ],
        deliverySteps: [
          "Discovery & Evaluation",
          "System Design",
          "Content + Production Setup",
          "Marketing Operations",
          "Software & Integrations",
          "Performance Review & Improvement",
        ],
      },
      ar: {
        heroBadges: ["نرفع المستوى", "نشتغل باسم الفريق الواحد", "نُشغل المستويات"],
        heroTitle: "خدمات مصممة لرفع مستوى منظمتك.",
        heroSubtitle:
          "نبني ونشغّل ونحسّن التسويق والإنتاج والتقنية والعمليات كنظام واحد متكامل.",
        primaryCta: "ابدأ التقييم",
        secondaryCta: "استكشف الخدمات",
        coreKicker: "مجموعات خدماتنا الأساسية",
        coreTitle: "النظام الواحد: تسويق، إنتاج، تقنية، استشارات، White-label.",
        moreLabel: "عرض التفاصيل",
        extraLabel: "+ المزيد داخل الصفحة",
        whyKicker: "لماذا سمسار؟",
        whyTitle: "منتج. تشغيل. GTM. يعملون معًا.",
        howKicker: "كيف ننفذ عملك",
        howTitle: "إيقاع تسليم واضح ومتدرج",
        readyKicker: "جاهز؟",
        readyTitle: "جاهز لرفع مستوى منظمتك؟",
        talkCta: "تحدث مع سمسار",
        whyCards: [
          "أنظمة تخدم النتائج—not مجرد كود.",
          "منتج وتشغيل وتسويق تحت خطة واحدة.",
          "نشغل الحركة مع فريقك، وليس بجانبه.",
          "تنفيذ مع لوحات تحكم و Playbooks وجودة.",
          "أمان، تسليم ثنائي اللغة، واعتمادية.",
        ],
        deliverySteps: [
          "Discovery & Evaluation",
          "System Design",
          "Content + Production Setup",
          "Marketing Operations",
          "Software & Integrations",
          "Performance Review & Improvement",
        ],
      },
    }),
    []
  );

  const localizedServices = useMemo(() => {
    const serviceCopy: Record<
      string,
      {
        title?: string;
        summary?: string;
        subServices?: string[];
      }
    > = {
      "marketing-systems":
        locale === "ar"
          ? {
              title: "أنظمة تسويق متكاملة",
              summary: "حملات وتشغيل تسويق حقيقي—not النظام الكامل باسمك.",
              subServices: [
                "إدارة الحملات الإعلانية (Meta, Google, TikTok)",
                "صناعة المحتوى الوبجي",
                "تصوير وإنتاج إعلانات أدائية",
                "إدارة محتوى التواصل",
              ],
            }
          : {
              title: "End-to-End Marketing Systems",
              summary: "Always-on marketing systems, not isolated campaigns.",
              subServices: [
                "Performance campaigns (Meta, Google, TikTok)",
                "Creative and content engine",
                "Ad production & versioning",
                "CRM & ops automation",
              ],
            },
      "digital-production":
        locale === "ar"
          ? {
              title: "إنتاج رقمي كامل",
              summary: "الإنتاج البصري الذي يرفع نبرة البراند.",
              subServices: [
                "Motion Graphics",
                "Visual Storytelling",
                "Scriptwriting + Creative Direction",
                "إدارة قنوات المحتوى",
              ],
            }
          : {
              title: "Full Digital Production",
              summary: "Brand-safe motion, storytelling, and fast turnarounds.",
              subServices: [
                "Motion graphics & visual storytelling",
                "Scriptwriting + creative direction",
                "Channel-ready assets",
                "Versioning for paid & social",
              ],
            },
      "software-development":
        locale === "ar"
          ? {
              title: "تقنية و تطوير برمجي",
              summary: "برمجة تخدم النمو—not مجرد كود.",
              subServices: [
                "واجهات Next.js / React",
                "Landing Pages",
                "تكاملات ERPNext / Frappe",
                "تطبيقات ويب وموبايل",
              ],
            }
          : {
              title: "Tech & Software Development",
              summary: "Reliable web experiences and systems built for growth.",
              subServices: [
                "Next.js / React web experiences",
                "Landing pages & microsites",
                "ERPNext / Frappe customizations",
                "Web & mobile applications",
              ],
            },
      consulting:
        locale === "ar"
          ? {
              title: "استشارات و تصميم أنظمة",
              summary: "استشارات مبنية على تشغيل—not شرائح.",
              subServices: [
                "تشخيص عنق الزجاجة",
                "تصميم النظام و الـ KPIs",
                "Playbooks تشغيلية",
                "حوكمة ومتابعة",
              ],
            }
          : {
              title: "Consulting & System Design",
              summary: "Operating playbooks and governance, not slides.",
              subServices: [
                "Bottleneck diagnostics",
                "System blueprints & KPIs",
                "Execution playbooks",
                "Coaching & governance",
              ],
            },
      "white-label":
        locale === "ar"
          ? {
              title: "خدمات White-label",
              summary: "ننفّذ باسمك لعملائك بأمان.",
              subServices: [
                "تنفيذ باسم البراند",
                "أنظمة تسويق وإنتاج",
                "تطوير مواقع وتكاملات",
                "إدارة تسليم وسرية",
              ],
            }
          : {
              title: "White-Label Services",
              summary: "Your brand forward; we deliver in the background.",
              subServices: [
                "Brand-aligned execution",
                "Marketing & production pods",
                "Web builds & integrations",
                "Stealth delivery & handoff",
              ],
            },
    };

    return serviceCategories.map((service) => {
      const localized = serviceCopy[service.slug];
      return {
        ...service,
        title: localized?.title ?? service.title,
        summary: localized?.summary ?? service.summary,
        subServices: localized?.subServices ?? service.subServices.slice(0, 4),
      };
    });
  }, [locale]);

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
              <span>{copy[locale].heroBadges[0]}</span>
              <span className="h-px w-10 bg-emerald-200/60" />
              <span>{copy[locale].heroBadges[1]}</span>
              <span className="h-px w-10 bg-emerald-200/60" />
              <span>{copy[locale].heroBadges[2]}</span>
            </div>
            <h1 className="text-4xl font-black leading-[1.06] text-white md:text-5xl">
              {copy[locale].heroTitle}
            </h1>
            <p className="max-w-3xl text-lg text-white/75 md:text-xl">
              {copy[locale].heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={evaluateHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-[var(--brand-dark)] shadow-[0_18px_45px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                {copy[locale].primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#core-services"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                {copy[locale].secondaryCta}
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
                {copy[locale].coreKicker}
              </p>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                {copy[locale].coreTitle}
              </h2>
            </div>
          </div>
          <div
            ref={gridStagger}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {localizedServices.map((category) => (
              <Link
                key={category.slug}
                href={`/${locale}/services/${category.slug}`}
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
                  <p className="text-emerald-100">{copy[locale].extraLabel}</p>
                </div>
                <span className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition group-hover:gap-3">
                  {copy[locale].moreLabel}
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
              {copy[locale].whyKicker}
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">
              {copy[locale].whyTitle}
            </h3>
          </div>
          <div
            ref={whyStagger}
            className="grid gap-3 md:grid-cols-2"
          >
            {copy[locale].whyCards.map((card) => (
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
              {copy[locale].howKicker}
            </p>
            <h3 className="text-2xl font-semibold md:text-3xl">
              {copy[locale].howTitle}
            </h3>
          </div>
          <div
            ref={timelineStagger}
            className="relative grid gap-4 md:grid-cols-2"
          >
            {copy[locale].deliverySteps.map((step, idx) => (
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
                    {locale === "ar"
                      ? "نعمل بتسلسل واضح لتقليل المخاطر وزيادة الاعتمادية."
                      : "A clear, staged path that reduces risk and adds reliability."}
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
                {copy[locale].readyKicker}
              </p>
              <h3 className="text-2xl font-semibold text-white md:text-3xl">
                {copy[locale].readyTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={evaluateHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 py-3 text-[var(--brand-dark)] font-semibold shadow-[0_16px_45px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                {copy[locale].primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={talkHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-white font-semibold transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                {copy[locale].talkCta}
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
