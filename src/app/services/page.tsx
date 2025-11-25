import type { Metadata } from "next";

import ServicesPageClient from "@/components/services/ServicesPageClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceCategories } from "@/data/services";
import { buildCanonical, getOgImage } from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const title = `Services | ${BRAND_NAME}`;
const description =
  "النظام الواحد للتسويق والإنتاج والتقنية والاستشارات وتشغيل الـ White-label. نرفع مستوى منظمتك باسمك، مع وضوح ومساءلة ونتائج قابلة للقياس.";
const canonicalPath = "/services";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: buildCanonical(canonicalPath) },
  openGraph: {
    title,
    description,
    url: buildCanonical(canonicalPath),
    type: "website",
    images: [getOgImage(title)],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [getOgImage(title)],
  },
};

const structuredData = [
  webPageSchema({
    title,
    description,
    url: buildCanonical(canonicalPath),
  }),
  breadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Services", url: buildCanonical(canonicalPath) },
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
    url: buildCanonical(`/services/${service.slug}`),
  })),
];

export default function ServicesPage() {
  return (
    <>
      <StructuredData id="ld-services" data={structuredData} />
      <ServicesPageClient />
    </>
  );
}
