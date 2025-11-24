"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock3, Search, Tag } from "lucide-react";

import type { Post } from "@/data/posts";
import { blogCategories } from "@/data/posts";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | (typeof blogCategories)[number];

const filters: FilterCategory[] = ["All", ...blogCategories];

const formatDate = (value: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

type BlogExplorerProps = {
  posts: Post[];
  locale: Locale;
};

const COPY = {
  en: {
    intro:
      "This blog is for leaders and teams who want to improve how their organization works. We write about marketing, operations, technology, and training with a focus on what actually changes results.",
    featuredTitle: "Featured articles",
    featuredSubtitle: "Curated plays for decision makers",
    latestTitle: "Latest articles",
    showing: (count: number) =>
      `Showing ${count} insight${count === 1 ? "" : "s"}`,
    readArticle: "Read article",
    read: "Read",
    noArticles:
      "No articles yet for this category. Choose another filter to keep exploring.",
    more: "Continue the thread",
    searchPlaceholder: "Search by title, excerpt, or tags",
    searchLabel: "Search insights",
    noSearchResults: "No articles match your search. Try different keywords.",
  },
  ar: {
    intro:
      "هذه المدونة موجهة للقيادات والفرق التي تريد تحسين طريقة عمل المنظمة. نكتب عن التسويق والعمليات والتقنية والتدريب مع تركيز على ما يغير النتائج فعلاً.",
    featuredTitle: "مقالات مميزة",
    featuredSubtitle: "مختارات للقيادات وصناع القرار",
    latestTitle: "أحدث المقالات",
    showing: (count: number) => `عرض ${count} مقال${count === 1 ? "ا?" : "ات"}`,
    readArticle: "اقرأ المقال",
    read: "قراءة",
    noArticles: "لا توجد مقالات في هذا التصنيف حاليا?. اختر تصنيفا? آخر للاستمرار.",
    more: "متابعة القراءة",
    searchPlaceholder: "ابحث بالعنوان أو الملخّص أو الكلمات المفتاحية",
    searchLabel: "ابحث في المقالات",
    noSearchResults:
      "لا توجد نتائج مطابقة للبحث. جرّب كلمات مفتاحية أخرى.",
  },
} as const;

export function BlogExplorer({ posts, locale }: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [query, setQuery] = useState("");
  const t = COPY[locale] ?? COPY.en;
  const isRtl = locale === "ar";

  const categoryLabels: Record<FilterCategory, string> = useMemo(
    () =>
      locale === "ar"
        ? {
            All: "الكل",
            "Strategy & Direction": "الاستراتيجية والتوجيه",
            "Marketing & Growth": "التسويق والنمو",
            "Operations & Systems": "العمليات والأنظمة",
            "Technology & Automation": "التقنية والأتمتة",
            "People & Training": "الأفراد والتدريب",
            "Case Studies": "دراسات حالة",
          }
        : {
            All: "All",
            "Strategy & Direction": "Strategy & Direction",
            "Marketing & Growth": "Marketing & Growth",
            "Operations & Systems": "Operations & Systems",
            "Technology & Automation": "Technology & Automation",
            "People & Training": "People & Training",
            "Case Studies": "Case Studies",
          },
    [locale]
  );

  const sorted = useMemo(
    () =>
      [...posts].sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      ),
    [posts]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const featuredPosts = useMemo(() => {
    const base = sorted.filter((post) => post.featured);
    const categoryFiltered =
      activeCategory === "All"
        ? base
        : base.filter((post) => post.category === activeCategory);
    if (!normalizedQuery) return categoryFiltered;
    return categoryFiltered.filter((post) =>
      [post.title, post.excerpt, post.outcome, ...post.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [sorted, activeCategory, normalizedQuery]);

  const filteredPosts = useMemo(() => {
    const categoryFiltered =
      activeCategory === "All"
        ? sorted
        : sorted.filter((post) => post.category === activeCategory);
    if (!normalizedQuery) return categoryFiltered;
    return categoryFiltered.filter((post) =>
      [post.title, post.excerpt, post.outcome, ...post.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [sorted, activeCategory, normalizedQuery]);

  const featuredSlugs = useMemo(
    () => new Set(featuredPosts.map((post) => post.slug)),
    [featuredPosts]
  );

  const gridPosts = useMemo(
    () => filteredPosts.filter((post) => !featuredSlugs.has(post.slug)),
    [filteredPosts, featuredSlugs]
  );

  return (
    <div className="space-y-8" dir={isRtl ? "rtl" : "ltr"}>
      <div className="space-y-5">
        <div className={cn("flex flex-col gap-3", isRtl && "text-right")}>
          <p className="text-base text-white/70">{t.intro}</p>
          <div
            className={cn(
              "flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between",
              isRtl && "sm:flex-row-reverse"
            )}
          >
            <div
              className={cn(
                "flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/80 shadow-sm backdrop-blur sm:min-w-[320px]",
                isRtl && "flex-row-reverse text-right"
              )}
            >
              <Search className="h-4 w-4 text-emerald-200" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchLabel}
                className={cn(
                  "w-full bg-transparent text-sm outline-none placeholder:text-white/50",
                  isRtl && "text-right"
                )}
                dir={isRtl ? "rtl" : "ltr"}
              />
            </div>
            <div
              className={cn(
                "flex flex-wrap items-center gap-3 overflow-x-auto",
                isRtl ? "flex-row-reverse justify-end" : "justify-start"
              )}
              dir={isRtl ? "rtl" : "ltr"}
            >
              {filters.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition",
                      "backdrop-blur",
                      isActive
                        ? "border-emerald-300 bg-emerald-200/20 text-white shadow-[0_10px_30px_rgba(52,211,153,0.25)]"
                        : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
                    )}
                  >
                    {categoryLabels[category]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white md:text-2xl">
            {t.featuredTitle}
          </h2>
          <span className="text-sm text-white/60">{t.featuredSubtitle}</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {featuredPosts.map((post) => (
              <motion.article
                key={`featured-${post.slug}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.01] group-hover:shadow-[0_26px_80px_rgba(0,0,0,0.45)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-emerald-500/5 opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative z-10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                  <span>{categoryLabels[post.category]}</span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="relative z-10 mt-4 text-2xl font-semibold leading-tight transition duration-300 group-hover:-translate-y-1">
                  {post.title}
                </h3>
                <p className="relative z-10 mt-3 line-clamp-3 text-white/70">
                  {post.excerpt}
                </p>
                <div className="relative z-10 mt-5 flex items-center gap-3 text-sm text-white/60">
                  <Clock3 className="h-4 w-4" />
                  <span>{formatDate(post.publishedAt, locale)}</span>
                </div>
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="relative z-10 mt-6 inline-flex items-center gap-2 text-emerald-200 transition group-hover:gap-3"
                >
                  {t.readArticle}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white md:text-2xl">
            {t.latestTitle}
          </h2>
          <span className="text-sm text-white/60">
            {t.showing(gridPosts.length)}
          </span>
        </div>
        <div id="articles" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {gridPosts.map((post) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 via-white/5 to-white/0 p-6 text-white shadow-[0_14px_45px_rgba(0,0,0,0.35)] backdrop-blur transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_55px_rgba(0,0,0,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-300/60 via-amber-200/60 to-emerald-300/60 opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                  <span>{categoryLabels[post.category]}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-white/70">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-4 line-clamp-2 text-xl font-semibold leading-tight transition duration-300 group-hover:-translate-y-1">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-emerald-100">
                  {post.outcome}
                </p>
                <p className="mt-3 line-clamp-3 text-white/70">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/60">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1"
                    >
                      <Tag className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-white/60">
                  <span>{formatDate(post.publishedAt, locale)}</span>
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-emerald-200 transition hover:border-emerald-200/60 hover:bg-emerald-500/10"
                  >
                    {t.read}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {gridPosts.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-white/70">
            {normalizedQuery ? t.noSearchResults : t.noArticles}
          </div>
        )}
      </div>
    </div>
  );
}
