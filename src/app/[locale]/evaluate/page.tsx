import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import EvaluationForm from "./EvaluationForm";
import { StructuredData } from "@/components/seo/StructuredData";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale } from "@/lib/i18n";
import {
  buildCanonical,
  generateMetadata as buildMetadata,
  getPageStructuredData,
  getSeoValue,
} from "@/lib/seo";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.evaluate.title");
  const description = getSeoValue(
    dictionary,
    normalizedLocale,
    "seo.evaluate.description",
  );

  return buildMetadata({
    title,
    description,
    path: `/${normalizedLocale}/evaluate`,
    locale: normalizedLocale,
  });
};

export default async function EvaluatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const isArabic = normalizedLocale === "ar";
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.evaluate.title");
  const description = getSeoValue(
    dictionary,
    normalizedLocale,
    "seo.evaluate.description",
  );
  const structuredData = getPageStructuredData({
    title,
    description,
    path: `/${normalizedLocale}/evaluate`,
    breadcrumbs: [
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home"),
        url: buildCanonical(`/${normalizedLocale}`),
      },
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.evaluate"),
        url: buildCanonical(`/${normalizedLocale}/evaluate`),
      },
    ],
  });

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <StructuredData id={`ld-evaluate-${normalizedLocale}`} data={structuredData} />
      <Navbar />
      <section className="relative overflow-hidden border-b border-white/5 py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(193,161,106,0.25),_transparent_60%)]" />
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 text-center text-white">
          <div className="rounded-full border border-amber-200/40 bg-amber-200/10 px-6 py-3 text-sm text-amber-100/90">
            {isArabic
              ? "????? ?? ?????? ???? ??????? ???? 5 ???? ??? ????? ?????? ???????."
              : "Our architects begin the readiness review within 5 business days once the form is complete."}
          </div>
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.6em] text-[var(--brand-primary)]">
              Evaluation / {isArabic ? "???????" : "Readiness"}
            </p>
            <h1 className="text-4xl font-black leading-snug md:text-6xl" style={{ textWrap: "balance" }}>
              {title}
            </h1>
            <p className="text-lg text-white/70 md:text-xl">{description}</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="rounded-full px-10 py-6 text-base font-semibold shadow-[0_20px_40px_rgba(193,161,106,0.25)] bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
            >
              <Link href="#evaluation-form">
                {isArabic ? "???? ??? ???????" : "Start the readiness form"}
              </Link>
            </Button>
            <div className="rounded-full border border-white/20 px-6 py-4 text-sm text-white/70">
              {isArabic ? "??????? ???? 5 ????" : "Response inside 5 business days"}
            </div>
          </div>
        </div>
      </section>

      <EvaluationForm dir={isArabic ? "rtl" : "ltr"} />
    </main>
  );
}
