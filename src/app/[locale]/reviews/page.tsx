import type { Metadata } from "next";
import { Suspense } from "react";
import ReviewsClient from "./ReviewsClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { calculateStats, getReviewsSnapshot } from "@/lib/reviews";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
  const title = getSeoValue(dictionary, normalizedLocale, "seo.reviews.title");
  const description = getSeoValue(
    dictionary,
    normalizedLocale,
    "seo.reviews.description",
  );
  const keywords = getSeoValue(dictionary, normalizedLocale, "seo.keywords")
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  return buildMetadata({
    title,
    description,
    path: `/${normalizedLocale}/reviews`,
    locale: normalizedLocale,
    type: "article",
    keywords,
  });
};


export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const initialItems = getReviewsSnapshot();
  const initialStats = calculateStats(initialItems);
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.reviews.title");
  const description = getSeoValue(
    dictionary,
    normalizedLocale,
    "seo.reviews.description",
  );
  const structuredData = getPageStructuredData({
    title,
    description,
    path: `/${normalizedLocale}/reviews`,
    breadcrumbs: [
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home"),
        url: buildCanonical(`/${normalizedLocale}`),
      },
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.reviews"),
        url: buildCanonical(`/${normalizedLocale}/reviews`),
      },
    ],
  });

  return (
    <main
      dir={normalizedLocale === "ar" ? "rtl" : "ltr"}
      className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <StructuredData
        id={`ld-reviews-${normalizedLocale}`}
        data={structuredData}
      />
      <section className="relative overflow-hidden border-b border-white/5 bg-[radial-gradient(circle_at_top,_rgba(193,161,106,.25),_transparent_55%)] py-16 md:py-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-72 opacity-70 blur-3xl">
          <div className="mx-auto h-full w-2/3 bg-gradient-to-b from-[var(--brand-primary)]/20 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[var(--brand-primary)]">
            Reviews / التقييم
          </p>
          <div className="space-y-6">
            <h1
              className="text-4xl font-black leading-tight text-white md:text-6xl"
              style={{ textWrap: "balance" }}
            >
              آراء عملائنا هي الدليل على شراكات النمو الواعية
            </h1>
            <p className="text-lg text-white/70 md:text-xl">
              تجارب حقيقية، نتائج ملموسة، وفريق يرافق العملاء خطوة بخطوة من
              أول جلسة تشخيص حتى مرحلة التشغيل المتكامل.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className={cn(
                "rounded-full px-10 py-6 text-lg font-semibold shadow-[0_15px_40px_rgba(193,161,106,0.2)]",
                "bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
              )}
              data-action="open-reviews"
            >
              أضف تقييمك
            </Button>
            <div className="rounded-full border border-white/15 px-6 py-4 text-sm text-white/70 md:text-base">
              متوسط التقييم الحالي{" "}
              <span className="font-semibold text-[var(--brand-primary)]">
                {initialStats.average}/5
              </span>{" "}
              عبر {initialStats.total} تقييم.
            </div>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-24 text-center text-white/70">جارٍ تحميل آراء العملاء...</div>
        }
      >
        <ReviewsClient
          initialItems={initialItems}
          initialStats={initialStats}
          locale={normalizedLocale}
        />
      </Suspense>
    </main>
  );
}
