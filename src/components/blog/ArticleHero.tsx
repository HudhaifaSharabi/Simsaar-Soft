"use client";

import { useRef } from "react";
import { CalendarDays, Clock3, Tag } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import type { Post } from "@/data/posts";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ArticleHeroProps = {
  post: Post;
  locale: Locale;
};

const formatDate = (value: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

export function ArticleHero({ post, locale }: ArticleHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        gsap.from(".article-hero-fade", {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
        });

        gsap.to(".article-blob", {
          y: 10,
          x: 12,
          repeat: -1,
          yoyo: true,
          duration: 7,
          ease: "sine.inOut",
        });
      }, heroRef);

      return () => ctx.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-white/10",
        "bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950",
        "px-6 py-12 text-white shadow-2xl md:px-10 md:py-14",
      )}
    >
      <div className="absolute inset-0 opacity-70">
        <div className="article-blob absolute -left-10 top-0 h-56 w-56 rounded-full bg-emerald-400/25 blur-3xl" />
        <div className="absolute right-[-12%] bottom-[-20%] h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.08),transparent_30%)]" />
      </div>

      <div className="relative z-10 space-y-4">
        <span className="article-hero-fade inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
          {post.category}
          <span className="flex items-center gap-1 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
            <Tag className="h-3 w-3" />
            {post.tags[0] ?? "Insight"}
          </span>
        </span>
        <h1 className="article-hero-fade text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="article-hero-fade text-lg text-white/70 md:text-xl">
          {post.excerpt}
        </p>
        <div className="article-hero-fade flex flex-wrap items-center gap-4 text-sm text-white/70">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <CalendarDays className="h-4 w-4" />
            {formatDate(post.publishedAt, locale)}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <Clock3 className="h-4 w-4" />
            {post.readTime}
          </span>
          {post.author?.name && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {post.author.name}
              {post.author.role && <span className="text-white/60">· {post.author.role}</span>}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
