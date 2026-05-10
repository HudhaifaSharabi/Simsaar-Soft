import { BRAND_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/constants";
import type { ServiceGroup } from "@/data/services";
import type { Post } from "@/data/posts";

type BreadcrumbItem = {
  name: string;
  url: string;
};

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: "وكالة تنفيذ رقمي وتسويقي متخصصة في تقديم خدمات White-Label للوكالات الرقمية في السعودية.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "SA",
  },
  sameAs: Object.values(SOCIAL_PROFILES),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@simsaarsoft.com",
      availableLanguage: ["en", "ar"],
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "خدمات التنفيذ بالباطن (White-Label)",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "تطوير المواقع والأنظمة المخصصة",
      },
    },
  ],
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BRAND_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
});

export const webPageSchema = ({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${url}#webpage`,
  url,
  name: title,
  description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
});

export const breadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const serviceSchema = (service: ServiceGroup) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.description,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: {
    "@type": "GeoShape",
    addressCountry: ["SA", "AE", "QA", "KW", "BH", "OM"],
  },
  offers: {
    "@type": "Offer",
    price: "Contact for estimate",
    priceCurrency: "USD",
    url: `${SITE_URL}/services/${service.slug}`,
    availability: "https://schema.org/InStock",
  },
});

const formatTimeRequired = (readTime: string) => {
  const minutes = parseInt(readTime.match(/(\d+)/)?.[1] ?? "5", 10);
  return `PT${minutes}M`;
};

export const articleSchema = (post: Post) => {
  const dateModified = post.updatedAt ?? post.publishedAt;
  const authorName = post.author?.name ?? BRAND_NAME;
  const authorRole = post.author?.role ?? "Editor";
  const locale = post.locale ?? "en";
  const image =
    post.image ?? post.hero ?? `${SITE_URL}/og?title=${encodeURIComponent(post.title)}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary ?? post.excerpt,
    datePublished: post.publishedAt,
    dateModified,
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/${locale}/blog/${post.slug}`,
    image: `${SITE_URL}${image}`,
    articleSection: post.category,
    keywords: post.tags,
    timeRequired: formatTimeRequired(post.readTime),
  };
};

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const toJsonLd = (schema: unknown) =>
  JSON.stringify(schema, (_, value) =>
    typeof value === "string" ? value : value,
  );
