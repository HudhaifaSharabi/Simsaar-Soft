import type { Metadata } from "next";

import ServicesPageClient from "@/components/services/ServicesPageClient";
import { StructuredData } from "@/components/seo/StructuredData";
import { serviceCategories } from "@/data/services";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale } from "@/lib/i18n";
import { buildCanonical, getOgImage } from "@/lib/seo";
import { BRAND_NAME } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

type PageParams = Promise<{ locale: string }>;

export const generateMetadata = async ({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const title = `Services | ${BRAND_NAME}`;
  const description =
    "النظام الواحد للتسويق والإنتاج والتقنية والاستشارات وتشغيل الـ White-label. نرفع مستوى منظمتك باسمك، مع وضوح ومساءلة ونتائج قابلة للقياس.";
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
  const canonical = buildCanonical(`/${normalizedLocale}/services`);

  const structuredData = [
    webPageSchema({
      title: `Services | ${BRAND_NAME}`,
      description:
        "النظام الواحد للتسويق والإنتاج والتقنية والاستشارات وتشغيل الـ White-label. نرفع مستوى منظمتك باسمك، مع وضوح ومساءلة ونتائج قابلة للقياس.",
      url: canonical,
    }),
    breadcrumbSchema([
      { name: "Home", url: buildCanonical(`/${normalizedLocale}`) },
      { name: "Services", url: canonical },
    ]),
    ...serviceCategories.map((service) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: "B2B Services",
      provider: { "@id": `${buildCanonical("")}#organization` },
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
