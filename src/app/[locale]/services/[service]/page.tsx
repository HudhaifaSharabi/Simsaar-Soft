import { notFound } from "next/navigation";
import type { Metadata } from "next";

import ServiceDetailPage from "@/components/services/ServiceDetailPage";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceDetails, type ServiceSlug } from "@/data/services";
import { normalizeLocale } from "@/lib/i18n";
import { buildCanonical, getOgImage } from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const serviceSlugs: ServiceSlug[] = [
  "marketing-systems",
  "digital-production",
  "software-development",
  "consulting",
  "white-label",
];

const isServiceSlug = (value: string): value is ServiceSlug =>
  serviceSlugs.includes(value as ServiceSlug);

export async function generateStaticParams() {
  return serviceSlugs.map((service) => ({ service }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; service: string }>;
}): Promise<Metadata> {
  const { locale, service } = await params;
  if (!isServiceSlug(service)) {
    return {
      title: "Service not found",
      description: "The requested service is not available.",
    };
  }

  const normalizedLocale = normalizeLocale(locale);
  const detail = serviceDetails[service];
  const path = `/${normalizedLocale}/services/${service}`;
  const ogImage = getOgImage(detail.title);

  return {
    title: `${detail.title} | Services | ${BRAND_NAME}`,
    description: detail.description,
    alternates: { canonical: buildCanonical(path) },
    openGraph: {
      title: `${detail.title} | Services | ${BRAND_NAME}`,
      description: detail.description,
      url: buildCanonical(path),
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${detail.title} | Services | ${BRAND_NAME}`,
      description: detail.description,
      images: [ogImage],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; service: string }>;
}) {
  const { locale, service } = await params;
  const normalizedLocale = normalizeLocale(locale);
  if (!isServiceSlug(service)) notFound();

  const detail = serviceDetails[service];
  const canonicalUrl = buildCanonical(`/${normalizedLocale}/services/${service}`);
  const structuredData = [
    webPageSchema({
      title: `${detail.title} | Services`,
      description: detail.description,
      url: canonicalUrl,
    }),
    breadcrumbSchema([
      { name: "Home", url: buildCanonical(`/${normalizedLocale}`) },
      { name: "Services", url: buildCanonical(`/${normalizedLocale}/services`) },
      { name: detail.title, url: canonicalUrl },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: detail.title,
      description: detail.description,
      serviceType: "B2B Services",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "GeoShape",
        addressCountry: ["SA", "AE", "QA", "KW", "BH", "OM"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: detail.title,
        itemListElement: detail.subServices.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item },
        })),
      },
      url: canonicalUrl,
    },
  ];

  return (
    <>
      <StructuredData id={`ld-service-${normalizedLocale}-${service}`} data={structuredData} />
      <ServiceDetailPage detail={detail} />
    </>
  );
}
