"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarRating from "./StarRating";
import ReviewFormModal from "./ReviewFormModal";
import type { Review, ReviewStats, StarValue } from "@/lib/reviews";
import { REVIEWS_PER_PAGE, trimMessage } from "@/lib/reviews";
import type { Locale } from "@/lib/i18n";

type SortOption = "newest" | "oldest" | "highest" | "lowest";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "الأحدث" },
  { value: "oldest", label: "الأقدم" },
  { value: "highest", label: "الأعلى تقييمًا" },
  { value: "lowest", label: "الأقل تقييمًا" },
];

type Props = {
  initialItems: Review[];
  initialStats: ReviewStats;
  locale: Locale;
};

export default function ReviewsClient({
  initialItems,
  initialStats,
  locale,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);

  const [reviews, setReviews] = useState<Review[]>(initialItems);
  const [stats, setStats] = useState<ReviewStats>(initialStats);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_PAGE);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/reviews", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as {
        items: Review[];
        stats: ReviewStats;
      };
      setReviews(data.items);
      setStats(data.stats);
    } catch (err) {
      console.error("[ReviewsClient] fetch", err);
      setError("تعذر تحميل التقييمات حالياً.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  useEffect(() => {
    if (searchParams.get("open") === "form") {
      setModalOpen(true);
      router.replace(`/${locale}/reviews`, { scroll: false });
    }
  }, [locale, router, searchParams]);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-action="open-reviews"]')
    );
    const handler = (event: Event) => {
      event.preventDefault();
      setModalOpen(true);
    };
    nodes.forEach((node) => node.addEventListener("click", handler));
    return () => nodes.forEach((node) => node.removeEventListener("click", handler));
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-review-card]");
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.05,
            scrollTrigger: {
              trigger: "#reviews-grid",
              start: "top 80%",
            },
          }
        );
      }

      const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
      bars.forEach((bar) => {
        const target = Number(bar.dataset.value ?? "0");
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
            },
          }
        );
      });

      const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
      counters.forEach((counter) => {
        const target = Number(counter.dataset.value ?? "0");
        const decimals = Number(counter.dataset.decimals ?? "0");
        const obj = { value: 0 };
        gsap.fromTo(
          obj,
          { value: 0 },
          {
            value: target,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: counter,
              start: "top 85%",
            },
            onUpdate: () => {
              counter.textContent = obj.value.toFixed(decimals);
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [visibleCount, stats]);

  useEffect(() => {
    setVisibleCount(REVIEWS_PER_PAGE);
  }, [query, sort, reviews.length]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    let next = [...reviews];
    if (normalized) {
      next = next.filter((review) =>
        [review.name, review.company, review.message]
          .filter(Boolean)
          .some((field) =>
            field?.toLowerCase().includes(normalized)
          )
      );
    }
    return next.sort((a, b) => {
      if (sort === "highest") return b.rating - a.rating;
      if (sort === "lowest") return a.rating - b.rating;
      if (sort === "oldest")
        return (
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    });
  }, [reviews, query, sort]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleModalSuccess = useCallback(
    ({ item, stats: nextStats }: { item: Review; stats: ReviewStats }) => {
      setReviews((prev) => {
        const existing = prev.filter((review) => review.id !== item.id);
        return [item, ...existing];
      });
      setStats(nextStats);
      setExpanded((prev) => ({ ...prev, [item.id]: true }));
      setVisibleCount((prev) => prev + 1);
      setModalOpen(false);
    },
    []
  );

  return (
    <div ref={rootRef} className="relative z-10 mx-auto max-w-6xl px-6 py-20">
      <section className="mb-16 space-y-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-black/10 p-6">
            <p className="text-sm text-white/60">متوسط التقييم</p>
            <div className="mt-4 flex items-baseline gap-2 text-5xl font-black text-[var(--brand-primary)]">
              <span data-count data-value={stats.average} data-decimals="1">
                {stats.average.toFixed(1)}
              </span>
              <span className="text-xl text-white/50">/5</span>
            </div>
            <p className="mt-2 text-sm text-white/60">
              {stats.total} مراجعة موثقة
            </p>
          </div>
          <div className="rounded-2xl bg-black/10 p-6">
            <p className="text-sm text-white/60">إجمالي التقييمات</p>
            <div className="mt-4 text-4xl font-black text-white">
              <span data-count data-value={stats.total} data-decimals="0">
                {stats.total}
              </span>
            </div>
            <p className="mt-2 text-sm text-white/60">
              تحديث مستمر بعد كل جلسة مراجعة
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[var(--brand-primary)]/20 to-transparent p-6">
            <p className="text-sm text-white/70">التوزيع السريع</p>
            <div className="mt-3 text-3xl font-black text-[var(--brand-primary)]">
              {Math.round(stats.percentages[5])}% تقييمات 5 نجوم
            </div>
            <p className="text-sm text-white/70">
              معظم الشركاء قيموا التجربة كاملة بخمس نجوم.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {( [5, 4, 3, 2, 1] as StarValue[]).map((star) => (
            <div key={star} className="flex items-center gap-3 text-sm text-white/70">
              <span className="w-12">{star}★</span>
              <div className="h-2 flex-1 rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[var(--brand-primary)]"
                  data-bar
                  data-value={stats.percentages[star]}
                  style={{ width: `${stats.percentages[star]}%` }}
                />
              </div>
              <span className="w-20 text-end text-white/60">
                {stats.distribution[star]} ({stats.percentages[star]}%)
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
          <Search className="h-5 w-5 text-white/40" />
          <input
            type="search"
            placeholder="ابحث باسم العميل أو الشركة"
            className="w-full bg-transparent text-white placeholder:text-white/40 focus:outline-none"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white focus:border-[var(--brand-primary)] focus:outline-none"
          >
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="text-black"
              >
                {option.label}
              </option>
            ))}
          </select>
          <Button
            className="rounded-full bg-[var(--brand-primary)] px-6 py-5 text-[var(--brand-dark)] hover:bg-[var(--brand-accent)]"
            onClick={() => setModalOpen(true)}
          >
            أضف تقييمك
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
          {error}
        </div>
      )}

      <div id="reviews-grid" className="grid gap-6 md:grid-cols-2">
        {displayed.map((review) => {
          const showFull = expanded[review.id];
          const isLong = review.message.length > 240;
          const body = showFull
            ? review.message
            : trimMessage(review.message, 240);
          return (
            <article
              key={review.id}
              data-review-card
              className="relative rounded-3xl border border-white/10 bg-white/5 p-6 text-right backdrop-blur"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">
                    {review.name}
                  </p>
                  {review.company && (
                    <p className="text-sm text-white/60">{review.company}</p>
                  )}
                </div>
                <StarRating value={review.rating} readOnly className="justify-end" />
              </div>
              <p className="mt-4 text-sm text-white/60">
                {new Date(review.createdAt).toLocaleDateString("ar-SA", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="mt-4 text-base leading-7 text-white/80">{body}</p>
              {isLong && (
                <button
                  type="button"
                  className="mt-3 text-sm text-[var(--brand-primary)] underline underline-offset-4"
                  onClick={() =>
                    setExpanded((prev) => ({
                      ...prev,
                      [review.id]: !prev[review.id],
                    }))
                  }
                >
                  {showFull ? "إخفاء" : "اقرأ المزيد"}
                </button>
              )}
            </article>
          );
        })}
      </div>

      {!displayed.length && !loading && (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
          لا توجد تقييمات مطابقة لبحثك حتى الآن.
        </div>
      )}

      {loading && (
        <div className="mt-10 flex items-center justify-center gap-3 text-white/70">
          <Loader2 className="h-5 w-5 animate-spin" />
          جارِ تحميل المزيد من التقييمات...
        </div>
      )}

      {hasMore && (
        <div className="mt-10 text-center">
          <Button
            variant="secondary"
            className="rounded-full px-10 py-5 text-base"
            onClick={() =>
              setVisibleCount((prev) => prev + REVIEWS_PER_PAGE)
            }
            disabled={loading}
          >
            تحميل المزيد
          </Button>
        </div>
      )}

      <ReviewFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
}
