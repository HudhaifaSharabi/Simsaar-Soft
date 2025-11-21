"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Locale } from "@/lib/i18n";
import {
  getFaqEntries,
  getFaqHeroCopy,
  getFaqHighlights,
  type FaqEntry,
} from "@/lib/faq";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FaqPageClientProps = {
  locale: Locale;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

const createColumnLayout = (items: FaqEntry[]) => {
  const columns: FaqEntry[][] = [[], []];
  items.forEach((item, index) => {
    columns[index % 2].push(item);
  });
  return columns;
};

const FaqPageClient = ({ locale }: FaqPageClientProps) => {
  const entries = getFaqEntries(locale);
  const heroCopy = getFaqHeroCopy(locale);
  const highlights = getFaqHighlights(locale);
  const isArabic = locale === "ar";
  const [activeId, setActiveId] = useState(entries[0]?.id ?? "");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gradientRef = useRef<HTMLDivElement | null>(null);
  const columns = useMemo(() => createColumnLayout(entries), [entries]);
  const localePrefix = `/${locale}`;

  useGSAP(
    (context) => {
      if (prefersReducedMotion()) {
        return undefined;
      }
      const cards = context.selector?.(".faq-card") as HTMLElement[];
      if (cards?.length) {
        gsap.fromTo(
          cards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: cards[0].closest("section"),
              start: "top 80%",
            },
          }
        );
      }

      if (gradientRef.current) {
        gsap.to(gradientRef.current, {
          rotate: 4,
          scale: 1.05,
          yPercent: -8,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <>
      <Navbar />
      <div
        ref={containerRef}
        className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]"
      >
        <section
          id="hero"
          className="relative overflow-hidden border-b border-white/5 bg-[radial-gradient(circle_at_top,_rgba(193,161,106,0.25),_transparent_60%)] py-16 md:py-28"
          dir={isArabic ? "rtl" : "ltr"}
        >
          <div
            ref={gradientRef}
            className="pointer-events-none absolute inset-0 -z-10 opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 20% -10%, rgba(111,160,138,0.45), transparent 55%), radial-gradient(circle at 80% 0%, rgba(193,161,106,0.45), transparent 50%)",
            }}
          />
          <div
            className={`mx-auto flex max-w-6xl flex-col gap-10 px-6 ${
              isArabic ? "text-right md:text-right" : "text-center md:text-left"
            }`}
          >
            <span className="inline-flex w-fit items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.4em] text-[var(--brand-primary)]">
              {heroCopy.kicker}
            </span>
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
                {heroCopy.pill}
              </p>
              <h1
                className="text-4xl font-black leading-tight text-white md:text-6xl"
                style={{ textWrap: "balance" }}
              >
                {heroCopy.title}
              </h1>
              <p className="text-base text-white/70 md:text-xl">
                {heroCopy.subtitle}
              </p>
            </div>
            <div
              className={`flex flex-col gap-4 md:flex-row ${
                isArabic
                  ? "items-center md:justify-end md:self-end"
                  : "items-center md:justify-start"
              }`}
            >
              <Link
                href={`${localePrefix}/evaluate`}
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--brand-primary)] px-8 py-4 text-base font-semibold text-[var(--brand-dark)] shadow-[0_15px_35px_rgba(193,161,106,0.35)] transition hover:bg-[var(--brand-accent)] md:w-auto"
              >
                {heroCopy.ctaPrimary}
              </Link>
              <Link
                href={`${localePrefix}/reviews`}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] md:w-auto"
              >
                {heroCopy.ctaSecondary}
              </Link>
            </div>

            <div
              className={`grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:grid-cols-3 ${
                isArabic ? "text-right" : "text-left"
              }`}
              dir={isArabic ? "rtl" : "ltr"}
            >
              {highlights.map((item) => (
                <div key={item.label} className="space-y-1 text-white">
                  <p className="text-3xl font-black">{item.value}</p>
                  <p className="text-sm uppercase tracking-[0.4em] text-white/60">
                    {item.label}
                  </p>
                  <p className="text-sm text-white/70">{item.helper}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="philosophy" className="relative py-16 md:py-24">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/10 to-transparent" />
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
            <div className="text-center md:text-left">
              <p className="text-sm uppercase tracking-[0.4em] text-[var(--brand-primary)]">
                {locale === "ar" ? "الإجابات" : "Answers"}
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                {locale === "ar"
                  ? "تفاصيل تبقي التنفيذ هادئًا منذ اليوم الأول"
                  : "Details that keep delivery calm from day one"}
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {columns.map((column, columnIndex) => (
                <div key={`col-${columnIndex}`} className="space-y-4">
                  {column.map((entry) => {
                    const isOpen = activeId === entry.id;
                    return (
                      <article
                        key={entry.id}
                        className="faq-card relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
                            {entry.badge}
                          </span>
                          <button
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
                            onClick={() =>
                              setActiveId((prev) =>
                                prev === entry.id ? "" : entry.id
                              )
                            }
                            aria-expanded={isOpen}
                            aria-controls={`${entry.id}-content`}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            >
                              <path d="M12 5v14" />
                              <path d="M5 12h14" />
                            </svg>
                          </button>
                        </div>

                        <div className="mt-4 space-y-3">
                          <div className="space-y-2">
                            <h3 className="text-xl font-semibold text-white">
                              {entry.question}
                            </h3>
                            <p className="text-sm text-white/70">{entry.answer}</p>
                          </div>
                          <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                            {entry.signal}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-we-work" className="relative overflow-hidden py-16">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[40px] border border-white/15 bg-gradient-to-br from-[var(--brand-primary)]/20 via-black to-black px-8 py-12 text-center text-white shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <p className="text-sm uppercase tracking-[0.5em] text-white/70">
              {locale === "ar" ? "جاهز للخطوة التالية؟" : "Ready for the next step?"}
            </p>
            <h3
              className="text-3xl font-black md:text-4xl"
              style={{ textWrap: "balance" }}
            >
              {locale === "ar"
                ? "شارك إعدادك الحالي وسنرسل خطة جاهزية ثنائية اللغة خلال ٤٨ ساعة."
                : "Share your current stack and we will deliver a bilingual plan within 48 hours."}
            </h3>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href={`${localePrefix}/evaluate`}
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-[var(--brand-dark)] transition hover:bg-white/90"
              >
                {locale === "ar" ? "ابدأ التقييم" : "Start evaluation"}
              </Link>
              <a
                href="mailto:info@simsaarsoft.com"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3 text-base font-semibold text-white transition hover:border-white"
              >
                {locale === "ar" ? "تواصل سريع" : "Fast contact"}
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default FaqPageClient;
