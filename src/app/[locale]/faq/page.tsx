import type { Metadata } from "next";

import { StructuredData } from "@/components/seo/StructuredData";
import FaqPageClient from "@/components/pages/FaqPageClient";
import { getDictionary } from "@/lib/get-dictionary";
import { getFaqEntries } from "@/lib/faq";
import { normalizeLocale } from "@/lib/i18n";
import {
  buildCanonical,
  generateMetadata as buildMetadata,
  getFaqStructuredData,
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
  const title = getSeoValue(dictionary, normalizedLocale, "seo.faq.title");
  const description = getSeoValue(dictionary, normalizedLocale, "seo.faq.description");
  const keywords = getSeoValue(dictionary, normalizedLocale, "seo.keywords")
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  return buildMetadata({
    title,
    description,
    path: `/${normalizedLocale}/faq`,
    locale: normalizedLocale,
    type: "article",
    keywords,
  });
};

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.faq.title");
  const description = getSeoValue(dictionary, normalizedLocale, "seo.faq.description");
  const items = getFaqEntries(normalizedLocale);
  const structuredData = getFaqStructuredData({
    title,
    description,
    path: `/${normalizedLocale}/faq`,
    faqs: items,
    breadcrumbs: [
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home"),
        url: buildCanonical(`/${normalizedLocale}`),
      },
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.faq"),
        url: buildCanonical(`/${normalizedLocale}/faq`),
      },
    ],
  });

  return (
    <>
      <StructuredData
        id={`ld-faq-${normalizedLocale}`}
        data={structuredData}
      />
      <FaqPageClient locale={normalizedLocale} />
    </>
  );
}
