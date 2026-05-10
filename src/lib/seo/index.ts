import type { Metadata } from "next";

import arMessages from "@/locales/ar.json";
import enMessages from "@/locales/en.json";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import {
  BRAND_NAME,
  DEFAULT_AR_META,
  DEFAULT_EN_META,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/seo/constants";
import {
  organizationSchema,
  websiteSchema,
  webPageSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/seo/schema";

export type Dictionary = Record<string, string>;

const fallbackMessages: Record<Locale, Dictionary> = {
  en: enMessages as Dictionary,
  ar: arMessages as Dictionary,
};

const sanitizePath = (path: string) => path.split("#")[0]?.split("?")[0] ?? "/";

export const absoluteUrl = (path = "/") => {
  if (/^https?:\/\//i.test(path)) return path;
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalised}`.replace(/(?<!:)\/{2,}/g, "/").replace("https:/", "https://");
};

export const buildCanonical = (path: string) => absoluteUrl(sanitizePath(path || "/"));

const buildLanguageAlternates = (basePath: string) => {
  const alternates: Record<string, string> = {};
  locales.forEach((localeCode) => {
    alternates[localeCode] = buildCanonical(
      basePath === "/" ? `/${localeCode}` : `/${localeCode}${basePath}`,
    );
  });
  alternates["x-default"] = alternates[defaultLocale];
  return alternates;
};

export const getOgImage = (title?: string) => {
  if (!title) return DEFAULT_OG_IMAGE;
  const params = new URLSearchParams({ title });
  return `${SITE_URL}/og?${params.toString()}`;
};

export type GenerateMetaOptions = {
  title: string;
  description: string;
  path: string;
  locale?: string;
  images?: string[];
  type?: "website" | "article";
  keywords?: string[];
};

export const generateMetadata = ({
  title,
  description,
  path,
  locale,
  images = [],
  type = "website",
  keywords = [],
}: GenerateMetaOptions): Metadata => {
  const canonical = buildCanonical(path);
  const imageList = images.length ? images : [getOgImage(title)];
  const activeLocale = (locale ?? defaultLocale) as Locale;
  const defaultMeta = activeLocale === "ar" ? DEFAULT_AR_META : DEFAULT_EN_META;

  return {
    title,
    description,
    keywords: keywords.length ? keywords : defaultMeta.keywords,
    alternates: {
      canonical,
      languages: buildLanguageAlternates(
        sanitizePath(path.replace(/^\/(en|ar)/, "")) || "/",
      ),
    },
    openGraph: {
      type,
      url: canonical,
      title,
      description,
      siteName: BRAND_NAME,
      locale: activeLocale,
      images: imageList.map((url) => ({
        url,
        width: 1200,
        height: 630,
      })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageList,
      site: "@SimsaarSoft",
      creator: "@SimsaarSoft",
    },
  };
};

export const getSeoValue = (
  dictionary: Dictionary | undefined,
  locale: Locale,
  key: string,
) => dictionary?.[key] ?? fallbackMessages[locale]?.[key] ?? fallbackMessages.en[key] ?? "";

export const getGlobalStructuredData = () => [
  organizationSchema(),
  websiteSchema(),
];

export const getPageStructuredData = ({
  title,
  description,
  path,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; url: string }[];
}) => {
  const url = buildCanonical(path);
  return [
    webPageSchema({ title, description, url }),
    breadcrumbSchema(breadcrumbs),
  ];
};

export const getFaqStructuredData = ({
  title,
  description,
  path,
  faqs,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  faqs: { question: string; answer: string }[];
  breadcrumbs: { name: string; url: string }[];
}) => [
  ...getPageStructuredData({ title, description, path, breadcrumbs }),
  faqSchema(faqs),
];

export const getDefaultLocaleMeta = (locale: Locale) =>
  locale === "ar" ? DEFAULT_AR_META : DEFAULT_EN_META;
