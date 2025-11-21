import { StructuredData } from "@/components/seo/StructuredData";
import LandingPageClient from "@/components/pages/LandingPageClient";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale } from "@/lib/i18n";
import { buildCanonical, getPageStructuredData, getSeoValue } from "@/lib/seo";

export default async function LocaleHome({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.title");
  const description = getSeoValue(dictionary, normalizedLocale, "seo.description");
  const structuredData = getPageStructuredData({
    title,
    description,
    path: `/${normalizedLocale}`,
    breadcrumbs: [
      {
        name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home"),
        url: buildCanonical(`/${normalizedLocale}`),
      },
    ],
  });

  return (
    <>
      <StructuredData
        id={`ld-home-${normalizedLocale}`}
        data={structuredData}
      />
      <LandingPageClient locale={normalizedLocale} />
    </>
  );
}
