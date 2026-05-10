import type { MetadataRoute } from "next";

import { posts } from "@/data/posts";
import { serviceCategories } from "@/data/services";
import { defaultLocale, locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

const baseRoutes = ["/", "/white-label", "/evaluate", "/reviews", "/faq", "/services", "/blog"];

const buildLanguages = (slug: string) => {
  const normalized = slug.startsWith("/") ? slug : `/${slug}`;
  const languages: Record<string, string> = {};

  locales.forEach((locale) => {
    const localizedPath = normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
    
    // 1. استدعاء الرابط من الدالة الخاصة بك
    let rawUrl = absoluteUrl(localizedPath);
    
    // 2. التنظيف الشامل: 
    // - trim() لحذف أي مسافات مخفية في البداية والنهاية
    // - replace() تعبير نمطي (Regex) يزيل أي شرطات مائلة مزدوجة بالخطأ مع الحفاظ على https://
    let cleanUrl = rawUrl.trim().replace(/([^:]\/)\/+/g, "$1");
    
    languages[locale] = cleanUrl;
  });

  languages["x-default"] = languages[defaultLocale];
  return languages;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = baseRoutes.flatMap((slug) => {
    const languages = buildLanguages(slug);
    const changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] =
      slug === "/" ? "weekly" : "monthly";
    const priority = slug === "/" ? 1 : 0.7;

    return locales.map<MetadataRoute.Sitemap[number]>((locale) => ({
      url: languages[locale],
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });

  const blogEntries = posts.flatMap((post) => {
    const slug = `/blog/${post.slug}`;
    const languages = buildLanguages(slug);
    const lastModified = post.updatedAt ?? post.publishedAt;

    return locales.map<MetadataRoute.Sitemap[number]>((locale) => ({
      url: languages[locale],
      lastModified: new Date(lastModified),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages },
    }));
  });

  const serviceEntries = serviceCategories.flatMap((service) => {
    const slug = `/services/${service.slug}`;
    const languages = buildLanguages(slug);
    return locales.map<MetadataRoute.Sitemap[number]>((locale) => ({
      url: languages[locale],
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.65,
      alternates: { languages },
    }));
  });

  return [...staticEntries, ...blogEntries, ...serviceEntries];
}
