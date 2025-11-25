import type { Metadata } from "next";

import ServicesPageClient from "@/components/services/ServicesPageClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceCategories } from "@/data/services";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale } from "@/lib/i18n";
import { buildCanonical, getOgImage, getSeoValue } from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

type PageParams = Promise<{ locale: string }>;

export const generateMetadata = async ({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);

  const title =
    getSeoValue(dictionary, normalizedLocale, "seo.services.title") ||
    `Services | ${BRAND_NAME}`;
  const description =
    getSeoValue(dictionary, normalizedLocale, "seo.services.description") ||
    "Services across marketing systems, production, software, consulting, and white-label.";
  const canonicalPath = `/${normalizedLocale}/services`;
  const ogImage = getOgImage(title);

  return {
    title,
    description,
    alternates: { canonical: buildCanonical(canonicalPath) },
    openGraph: {
      title,
      description,
      url: buildCanonical(canonicalPath),
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
};

export default async function ServicesPage({
  params,
}: {
  params: PageParams;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);

  const title =
    getSeoValue(dictionary, normalizedLocale, "seo.services.title") ||
    `Services | ${BRAND_NAME}`;
  const description =
    getSeoValue(dictionary, normalizedLocale, "seo.services.description") ||
    "Services across marketing systems, production, software, consulting, and white-label.";
  const canonical = buildCanonical(`/${normalizedLocale}/services`);
  const homeLabel =
    getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home") || "Home";
  const servicesLabel =
    getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.services") || "Services";

  const structuredData = [
    webPageSchema({
      title,
      description,
      url: canonical,
    }),
    breadcrumbSchema([
      { name: homeLabel, url: buildCanonical(`/${normalizedLocale}`) },
      { name: servicesLabel, url: canonical },
    ]),
    ...serviceCategories.map((service) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: "B2B Services",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "GeoShape",
        addressCountry: ["SA", "AE", "QA", "KW", "BH", "OM"],
      },
      url: buildCanonical(`/${normalizedLocale}/services/${service.slug}`),
    })),
  ];

  return (
    <>
      <StructuredData id={`ld-services-${normalizedLocale}`} data={structuredData} />
      <ServicesPageClient />
    </>
  );
}
