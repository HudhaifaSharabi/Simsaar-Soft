import { BRAND_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/constants";
import type { Service } from "@/data/services";
import type { Post } from "@/data/posts";

type BreadcrumbItem = {
  name: string;
  url: string;
};

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: Object.values(SOCIAL_PROFILES),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@simsaarsoft.com",
      availableLanguage: ["en", "ar"],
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

export const serviceSchema = (service: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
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
    url: `${SITE_URL}${service.href}`,
    availability: "https://schema.org/InStock",
  },
});

export const articleSchema = (post: Post) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: post.title,
  description: post.summary,
  datePublished: post.publishedAt,
  dateModified: post.updatedAt,
  inLanguage: post.locale,
  author: {
    "@type": "Person",
    name: post.author.name,
    jobTitle: post.author.role,
  },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  image: `${SITE_URL}${post.hero}`,
});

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

