import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ArticleHero } from "@/components/blog/ArticleHero";
import { BlogInternalLinks } from "@/components/blog/BlogInternalLinks";
import { StructuredData } from "@/components/seo/StructuredData";
import { posts, getPostBySlug, localizePost } from "@/data/posts";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale, locales } from "@/lib/i18n";
import {
  buildCanonical,
  generateMetadata as buildMetadata,
  getSeoValue,
} from "@/lib/seo";
import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const formatReadTimeIso = (value: string) => {
  const minutes = parseInt(value.match(/(\d+)/)?.[1] ?? "5", 10);
  return `PT${minutes}M`;
};

const formatDate = (value: string, locale: string) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

export const generateStaticParams = () =>
  locales.flatMap((locale) =>
    posts.map((post) => ({
      locale,
      slug: post.slug,
    })),
  );

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> => {
  const { locale, slug } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article not found",
      description: "The article you are looking for is not available.",
    };
  }

  const canonicalPath = `/${normalizedLocale}/blog/${post.slug}`;
  const images = post.image ? [`${SITE_URL}${post.image}`] : undefined;

  return buildMetadata({
    title: `${post.title} | ${BRAND_NAME}`,
    description: post.excerpt,
    path: canonicalPath,
    locale: normalizedLocale,
    images,
    type: "article",
    keywords: post.tags,
  });
};

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const localizedPost = localizePost(post, normalizedLocale);
  const dictionary = await getDictionary(normalizedLocale);
  const breadcrumbs = [
    {
      name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.home") || "Home",
      url: buildCanonical(`/${normalizedLocale}`),
    },
    {
      name: getSeoValue(dictionary, normalizedLocale, "seo.breadcrumb.blog") || "Blog",
      url: buildCanonical(`/${normalizedLocale}/blog`),
    },
    {
      name: localizedPost.title,
      url: buildCanonical(`/${normalizedLocale}/blog/${post.slug}`),
    },
  ];

  const canonicalUrl = buildCanonical(`/${normalizedLocale}/blog/${post.slug}`);
  const answerSummary = localizedPost.excerpt.slice(0, 150);
  const keyTakeaways =
    localizedPost.takeaways && localizedPost.takeaways.length
      ? localizedPost.takeaways
      : [
          "Clarify the operating change you want and measure it weekly.",
          "Align marketing, systems, and people around the same outcomes.",
          "Use bilingual, practical playbooks to keep execution consistent.",
        ];

  const suggestions = posts
    .filter((item) => item.slug !== post.slug)
    .sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 2)
    .map((item) => localizePost(item, normalizedLocale));

  const structuredData = [
    webPageSchema({
      title: post.title,
      description: localizedPost.excerpt,
      url: canonicalUrl,
    }),
    breadcrumbSchema(breadcrumbs),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: localizedPost.title,
      description: localizedPost.excerpt,
      datePublished: localizedPost.publishedAt,
      dateModified: localizedPost.updatedAt ?? localizedPost.publishedAt,
      mainEntityOfPage: canonicalUrl,
      image: localizedPost.image
        ? `${SITE_URL}${localizedPost.image}`
        : `${SITE_URL}/og?title=${localizedPost.title}`,
      author: {
        "@type": "Person",
        name: post.author?.name ?? BRAND_NAME,
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      articleSection: localizedPost.category,
      keywords: localizedPost.tags,
      timeRequired: formatReadTimeIso(localizedPost.readTime),
    },
  ];

  return (
    <main
      dir={normalizedLocale === "ar" ? "rtl" : "ltr"}
      className="bg-[var(--background)] text-[var(--foreground)]"
    >
      <StructuredData id={`ld-article-${post.slug}`} data={structuredData} />
      <Navbar />
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 pb-16 pt-10 md:px-6 md:pt-14">
        <ArticleHero post={localizedPost} locale={normalizedLocale} />

        <section className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">
              Written for leaders who want to improve their organization.
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                {formatDate(localizedPost.publishedAt, normalizedLocale)}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                {localizedPost.readTime}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Direct answer
            </p>
            <p className="mt-2 text-lg leading-relaxed text-white/90">{answerSummary}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              Key takeaways
            </p>
            <ul className="mt-3 space-y-2 text-white/80">
              {keyTakeaways.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <article
            className="space-y-6 text-base leading-relaxed text-white/80 [&>blockquote]:border-l-4 [&>blockquote]:border-emerald-300 [&>blockquote]:pl-4 [&>blockquote]:text-white [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-white [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-white [&>li]:mb-2 [&>p]:leading-relaxed [&>p]:text-white/80 [&>ul]:list-disc [&>ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: localizedPost.content }}
          />

          <div className="rounded-xl border border-emerald-300/30 bg-gradient-to-r from-emerald-500/15 via-white/5 to-amber-300/10 p-5 text-white shadow-inner">
            <h3 className="text-xl font-semibold">Need help improving your marketing, systems, or operations?</h3>
            <p className="mt-2 text-white/80">
              We design and deliver the changes for you—whether that is a revenue room, an automation safety net, or a bilingual training sprint.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/${normalizedLocale}/contact`}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-[var(--brand-dark)] font-semibold shadow-[0_12px_35px_rgba(52,211,153,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Let&apos;s talk
              </Link>
              <Link
                href={`/${normalizedLocale}/services`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white"
              >
                View services
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
            Looking for proof? See our <Link href={`/${normalizedLocale}/case-studies`} className="text-emerald-200 underline-offset-4 hover:underline">case studies</Link>{" "}
            or explore <Link href={`/${normalizedLocale}/services`} className="text-emerald-200 underline-offset-4 hover:underline">engagement options</Link>. If you need more context, our{" "}
            <Link href={`/${normalizedLocale}/blog`} className="text-emerald-200 underline-offset-4 hover:underline">full blog</Link> covers strategy, marketing, systems, and people enablement.
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">More articles</h3>
            <span className="text-sm text-white/60">Continue the thread</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {suggestions.map((item) => (
              <Link
                key={item.slug}
                href={`/${normalizedLocale}/blog/${item.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-white shadow-[0_14px_45px_rgba(0,0,0,0.35)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_18px_55px_rgba(0,0,0,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-300/60 via-amber-200/60 to-emerald-300/60 opacity-0 transition duration-300 group-hover:opacity-100" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                  {item.category}
                </p>
                <h4 className="mt-3 text-xl font-semibold leading-tight">{item.title}</h4>
                <p className="mt-2 line-clamp-3 text-white/70">{item.excerpt}</p>
                <div className="mt-3 flex items-center justify-between text-sm text-white/60">
                  <span>{formatDate(item.publishedAt, normalizedLocale)}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1">{item.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <BlogInternalLinks locale={normalizedLocale} />
      </div>
      <Footer />
    </main>
  );
}
