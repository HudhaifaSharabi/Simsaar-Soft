import type { Metadata } from "next";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogInternalLinks } from "@/components/blog/BlogInternalLinks";
import { BlogNewsletter } from "@/components/blog/BlogNewsletter";
import { StructuredData } from "@/components/seo/StructuredData";
import { posts, localizePost } from "@/data/posts";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale, type Locale } from "@/lib/i18n";
import {
  buildCanonical,
  generateMetadata as buildMetadata,
  getSeoValue,
} from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const BLOG_TITLE = `Blog - Insights for Marketing, Systems, and Growth | ${BRAND_NAME}`;
const BLOG_DESCRIPTION =
  "B2B growth insights on marketing, operations, systems, training, and digital transformation. Practical guidance for founders, CEOs, and department heads.";
const BLOG_KEYWORDS = [
  "B2B growth",
  "marketing",
  "operations",
  "systems",
  "training",
  "digital transformation",
  "automation",
  "leadership insights",
];

const timeRequiredIso = (readTime: string) => {
  const minutes = parseInt(readTime.match(/(\d+)/)?.[1] ?? "5", 10);
  return `PT${minutes}M`;
};

const buildBlogSchema = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${BRAND_NAME} Blog`,
  description: BLOG_DESCRIPTION,
  url: buildCanonical(`/${locale}/blog`),
  inLanguage: locale,
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: posts.slice(0, 6).map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    url: `${SITE_URL}/${locale}/blog/${post.slug}`,
    keywords: post.tags,
    timeRequired: timeRequiredIso(post.readTime),
  })),
});

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);

  return buildMetadata({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    path: `/${normalizedLocale}/blog`,
    locale: normalizedLocale,
    keywords: BLOG_KEYWORDS,
  });
};

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const localizedPosts = posts.map((post) => localizePost(post, normalizedLocale));

  const breadcrumbs = [
    {
      name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home") || "Home",
      url: buildCanonical(`/${normalizedLocale}`),
    },
    {
      name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.blog") || "Blog",
      url: buildCanonical(`/${normalizedLocale}/blog`),
    },
  ];

  const structuredData = [
    webPageSchema({
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      url: buildCanonical(`/${normalizedLocale}/blog`),
    }),
    breadcrumbSchema(breadcrumbs),
    buildBlogSchema(normalizedLocale),
  ];

  const featured = localizedPosts
    .filter((post) => post.featured)
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  const heroHighlight = featured[0] ?? localizedPosts[0];

  return (
    <main
      dir={normalizedLocale === "ar" ? "rtl" : "ltr"}
      className="bg-[var(--background)] text-[var(--foreground)]"
    >
      <StructuredData
        id={`ld-blog-${normalizedLocale}`}
        data={structuredData}
      />
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-14 pt-10 md:px-6 md:pt-14">
        <BlogHero highlight={heroHighlight} locale={normalizedLocale} />
        <BlogExplorer posts={localizedPosts} locale={normalizedLocale} />
        <BlogNewsletter />
        <BlogInternalLinks locale={normalizedLocale} />
      </div>
      <Footer />
    </main>
  );
}
