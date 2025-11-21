import { excerpt, slugify } from "@/lib/seo/content";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  publishedAt: string;
  updatedAt: string;
  tags: string[];
  author: {
    name: string;
    role: string;
  };
  hero: string;
  locale: "en" | "ar";
};

const markdown = (parts: TemplateStringsArray, ...values: string[]) =>
  parts.reduce((acc, part, idx) => acc + part + (values[idx] ?? ""), "");

export const posts: Post[] = [
  {
    slug: "enaible-ai-ops",
    title: "Building reliable AI-enriched ops for Gulf enterprises",
    summary:
      "How Simsaar Soft pairs ERPNext, warehouse automations, and AI copilots to keep COOs confident in every metric.",
    body: markdown`
### Why AI-augmented ops fail in the Gulf

Most deployments start with a glossy demo and end with emails asking _"which spreadsheet is the truth?"_ We start by normalizing the ERP stack, exposing bilingual datasets, and only then layer copilots where they add leverage.

### The Simsaar approach

- **Stabilize data**: restructure ERPNext doctypes, enforce validation, and create lakehouse feeds.
- **Wire the experience**: ops dashboards, service blueprints, and automations baked into approvals.
- **Layer AI where it's auditable**: retrieval-augmented copilots with human-friendly transcripts.

### Outcomes

Leaders gain sub-hour visibility on inventory, finance trusts every metric, and AI copilots cite data that matches what auditors see.`,
    publishedAt: "2025-01-18T08:00:00.000Z",
    updatedAt: "2025-01-25T09:30:00.000Z",
    tags: ["AI Ops", "ERPNext", "Automation"],
    author: { name: "Layla Al-Harbi", role: "Principal Architect" },
    hero: "/images/blog/ai-ops.jpg",
    locale: "en",
  },
  {
    slug: "rtl-experience-score",
    title: "قياس تجربة المستخدم للمحتوى ثنائي اللغة",
    summary: "منهجية سيمسار سوفت لتحسين تجربة المستخدم باللغتين عبر مراكز النمو في الخليج.",
    body: markdown`
### لماذا تتعثر التجارب ثنائية اللغة؟

عدم وجود نظام تصميم موحد يجعل الفرق تضيف طبقات ترجمة متأخرة، فتظهر أخطاء التراصف والأسطر.

### ما الحل؟

1. توحيد النظام الطباعي مع دعم متقدم للـ RTL.
2. قياس LCP و CLS لكل لغة بشكل منفصل.
3. اختبار محتوى AI-ready يوفر مقاطع قابلة للاقتباس من قبل محركات الإجابة.

### النتائج

تحسن معدل التحويل بنسبة 18%، واكتسبت الفرق القدرة على إطلاق التجارب في نفس اليوم باللغتين.`,
    publishedAt: "2025-02-02T10:00:00.000Z",
    updatedAt: "2025-02-10T12:15:00.000Z",
    tags: ["UX", "Performance", "Bilingual"],
    author: { name: "Omar Al-Saleh", role: "Experience Lead" },
    hero: "/images/blog/rtl-experience.jpg",
    locale: "ar",
  },
];

export const getPostBySlug = (slug: string) =>
  posts.find((post) => post.slug === slug) ??
  posts.find((post) => slugify(post.title) === slug);

export const getPostSummaries = () =>
  posts.map((post) => ({
    ...post,
    summary: post.summary || excerpt(post.body),
  }));

