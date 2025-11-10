import { randomUUID } from "crypto";

export type StarValue = 1 | 2 | 3 | 4 | 5;

export type Review = {
  id: string;
  name: string;
  company?: string;
  email?: string;
  rating: StarValue;
  message: string;
  createdAt: string;
  locale: "ar" | "en";
};

export type ReviewStats = {
  average: number;
  total: number;
  distribution: Record<StarValue, number>;
  percentages: Record<StarValue, number>;
};

type ReviewInput = {
  name: string;
  company?: string;
  email?: string;
  rating: number;
  message: string;
  locale?: "ar" | "en";
};

const seedReviews: Review[] = [
  {
    id: "r-1",
    name: "سارة الحمادي",
    company: "Maktab Studio",
    rating: 5,
    message:
      "تجربة عمل مختلفة تمامًا، شفافية في كل خطوة وفريق يتابع التفاصيل الصغيرة قبل الكبيرة. صنعوا نظام تسويق ومتابعة يمنحنا رؤية لحظية للأداء.",
    createdAt: "2024-07-22T10:00:00.000Z",
    locale: "ar",
  },
  {
    id: "r-2",
    name: "Omar Shah",
    company: "Flow Retail",
    rating: 4,
    message:
      "They rebuilt our internal tooling, automated reporting, and coached the ops team so everyone finally trusts the numbers. Took a few weeks to stabilize but totally worth it.",
    createdAt: "2024-06-18T08:30:00.000Z",
    locale: "en",
  },
  {
    id: "r-3",
    name: "نوف المطيري",
    company: "Tamatem Growth",
    rating: 5,
    message:
      "ركزوا على تجربة العملاء لدينا قبل التفكير بالإعلانات. النتيجة؟ ولاء أعلى ومؤشرات نمو واضحة لكل حملة. فريق يسمع ويفهم فعليًا.",
    createdAt: "2024-05-29T15:45:00.000Z",
    locale: "ar",
  },
  {
    id: "r-4",
    name: "Yara Haddad",
    company: "Northloop Ventures",
    rating: 5,
    message:
      "From CRM hygiene to paid campaigns, they aligned everyone around one growth rhythm. Weekly reviews felt like an internal ritual, not an external agency call.",
    createdAt: "2024-05-06T12:10:00.000Z",
    locale: "en",
  },
  {
    id: "r-5",
    name: "عبدالله الزهراني",
    company: "Sahm Logistics",
    rating: 4,
    message:
      "أطلقوا لوحة تحكم تنفيذية تربط العمليات والمبيعات معًا. الأثر كان وضوح كامل في القرارات اليومية وتقليل التكاليف التشغيلية.",
    createdAt: "2024-04-11T09:20:00.000Z",
    locale: "ar",
  },
  {
    id: "r-6",
    name: "Layla Khouri",
    rating: 5,
    message:
      "The automation playbooks are still running months later. They left us with documentation, enablement videos, and a culture of reviewing metrics every Monday.",
    createdAt: "2024-03-18T07:00:00.000Z",
    locale: "en",
  },
];

let reviewStore: Review[] = [...seedReviews];

export const REVIEWS_PER_PAGE = 6;

export function getReviewsSnapshot(): Review[] {
  return [...reviewStore].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function calculateStats(source: Review[] = reviewStore): ReviewStats {
  if (!source.length) {
    return {
      average: 0,
      total: 0,
      distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      percentages: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
  }

  const distribution: Record<StarValue, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  let sum = 0;
  source.forEach((review) => {
    distribution[review.rating] += 1;
    sum += review.rating;
  });

  const total = source.length;
  const average = Number((sum / total).toFixed(1));

  const percentages = (Object.keys(distribution) as unknown as StarValue[]).reduce(
    (acc, key) => {
      acc[key] = Number(((distribution[key] / total) * 100).toFixed(1));
      return acc;
    },
    { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<StarValue, number>
  );

  return { average, total, distribution, percentages };
}

export function addReview(input: ReviewInput): Review {
  const rating = clampRating(input.rating);
  const locale = input.locale ?? "ar";

  const review: Review = {
    id: randomUUID(),
    name: input.name.trim(),
    company: input.company?.trim() || undefined,
    email: input.email?.trim() || undefined,
    rating,
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
    locale,
  };

  reviewStore = [review, ...reviewStore];
  return review;
}

export function trimMessage(message: string, limit = 220): string {
  if (message.length <= limit) return message;
  return `${message.slice(0, limit).trim()}…`;
}

export function clampRating(value: number): StarValue {
  const safe = Math.max(1, Math.min(5, Math.round(value)));
  return safe as StarValue;
}

export function resetReviewsForTests() {
  reviewStore = [...seedReviews];
}

