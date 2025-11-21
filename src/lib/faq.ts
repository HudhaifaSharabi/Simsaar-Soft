import type { Locale } from "@/lib/i18n";

type FaqEntry = {
  id: string;
  badge: string;
  question: string;
  answer: string;
  signal: string;
};

type HeroCopy = {
  kicker: string;
  title: string;
  subtitle: string;
  pill: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

type Highlight = {
  value: string;
  label: string;
  helper: string;
};

const FALLBACK_LOCALE: Locale = "en";

const faqEntriesMap: Record<Locale, FaqEntry[]> = {
  en: [
    {
      id: "ownership",
      badge: "Ownership",
      question: "What exactly does Simsaar take over?",
      answer:
        "We take ownership of the chaos around your team: scattered vendors, weak websites, random marketing, and zero operating rhythm. You keep your people. We bring the operating brain.",
      signal: "Single accountable owner",
    },
    {
      id: "integration",
      badge: "Integration",
      question: "Do we need to change our entire setup to work with you?",
      answer:
        "No. You keep your tools, workflows, and structure. We build the engine that finally aligns everything in one direction.",
      signal: "Works with your stack",
    },
    {
      id: "whitelabel",
      badge: "White-Label Execution",
      question: "Can you execute quietly under our brand?",
      answer:
        "Yes. Full white-label execution. Quiet delivery. Zero noise. Everything appears as if it comes from inside your company.",
      signal: "Invisible delivery",
    },
    {
      id: "scope",
      badge: "Scope",
      question: "Do we need all your services?",
      answer:
        "No. Choose one function—website, growth, operations, or data. We run it end-to-end. Expansion is optional, never forced.",
      signal: "Start with one function",
    },
    {
      id: "clarity",
      badge: "Clarity",
      question: "How do I know this isn’t another agency relationship?",
      answer:
        "Because we don’t sell campaigns or designs. We sell clarity, rhythm, and measurable outcomes. No fluff, no drama, just work.",
      signal: "Operating rhythm over campaigns",
    },
    {
      id: "speed",
      badge: "Speed",
      question: "How fast do you start delivering?",
      answer:
        "Discovery begins in 5 business days. Your first real output goes live within 30. Momentum starts immediately.",
      signal: "Outputs inside 30 days",
    },
    {
      id: "why",
      badge: "Why Simsaar",
      question: "Why choose “One Operating Brain”?",
      answer:
        "Because scattered work kills results. Growth needs one strategy, one compass, and one engine pushing forward. That’s what we deliver.",
      signal: "One compass for work",
    },
  ],
  ar: [
    {
      id: "ownership",
      badge: "الملكية",
      question: "ما الجزء الذي تتولاه سمسار فعليًا؟",
      answer:
        "نتولّى الفوضى حول فريقكم: المزودون المتفرقون، موقع ضعيف، تسويق عشوائي، وإيقاع تشغيل مفقود. يبقى فريقكم كما هو، ونحن نحضر العقل الذي يقوده.",
      signal: "مسؤول واحد واضح",
    },
    {
      id: "integration",
      badge: "الاندماج",
      question: "هل يجب تغيير نظامنا بالكامل لنبدأ معكم؟",
      answer:
        "أبدًا. تبقى أدواتكم وتدفقات عملكم كما هي. نحن نبني المحرك الذي يجعل كل شيء يتحرك في اتجاه واحد.",
      signal: "يعمل مع بيئتكم",
    },
    {
      id: "whitelabel",
      badge: "التنفيذ خلف الكواليس",
      question: "هل يمكنكم التنفيذ باسم شركتنا؟",
      answer:
        "نعم. تنفيذ كامل بصمت وبهوية شركتكم. لا ضجيج ولا تشويش، وكل شيء يبدو وكأنه صدر من داخلكم.",
      signal: "تنفيذ غير مرئي",
    },
    {
      id: "scope",
      badge: "النطاق",
      question: "هل يجب الاشتراك في كل خدمات سمسار؟",
      answer:
        "أبدًا. تختارون وظيفة واحدة فقط: موقع، نمو، تشغيل، أو بيانات. ونتولّى تنفيذها بالكامل. التوسع خيار وليس التزامًا.",
      signal: "ابدأوا بوظيفة واحدة",
    },
    {
      id: "clarity",
      badge: "الوضوح",
      question: "كيف نتأكد أن هذا ليس تعامل وكالة جديدة؟",
      answer:
        "لأننا لا نبيع حملات أو تصاميم. نبيع وضوحًا وإيقاعًا ومخرجات قابلة للقياس. بلا دراما وبلا ضوضاء، فقط العمل.",
      signal: "نتائج دون ضوضاء",
    },
    {
      id: "speed",
      badge: "السرعة",
      question: "ما سرعة البدء بالتنفيذ؟",
      answer:
        "نبدأ الاكتشاف خلال خمسة أيام عمل. وتستلمون أول مخرج فعلي خلال ثلاثين يومًا. الزخم يبدأ فورًا.",
      signal: "نتائج خلال 30 يومًا",
    },
    {
      id: "why",
      badge: "لماذا سمسار",
      question: 'لماذا نختار "عقلًا واحدًا يقود العمل"؟',
      answer:
        "لأن العمل المبعثر يقتل النمو. تحتاجون خطة واحدة، وبوصلة واحدة، ومحركًا واحدًا يدفع للأمام. وهذا تمامًا ما نقدّمه.",
      signal: "بوصلة واحدة للعمل",
    },
  ],
};

const heroCopyMap: Record<Locale, HeroCopy> = {
  en: {
    kicker: "Decision Hub",
    title: "Questions leaders ask before choosing one operating brain",
    subtitle:
      "Clear answers for founders and COOs who want aligned execution, real momentum, and a system that replaces noise with direction.",
    pill: "Clarity. Alignment. Execution.",
    ctaPrimary: "Speak to a strategist",
    ctaSecondary: "View service overview",
  },
  ar: {
    kicker: "مركز القرار",
    title: "أسئلة يطرحها القادة قبل اختيار عقل واحد يقود العمل",
    subtitle:
      "إجابات واضحة للمؤسسين ومديري التشغيل الباحثين عن تنفيذ منسق، وزخم حقيقي، ومنظومة تستبدل الضوضاء بالاتجاه.",
    pill: "وضوح. انسجام. تنفيذ.",
    ctaPrimary: "تحدث مع استراتيجي",
    ctaSecondary: "عرض موجز الخدمات",
  },
};

const highlightsMap: Record<Locale, Highlight[]> = {
  en: [
    {
      value: "90 min",
      label: "Average response SLA",
      helper: "During onboarding windows",
    },
    {
      value: "12+",
      label: "Industries supported",
      helper: "Ops, fintech, SaaS, public sector",
    },
    {
      value: "3 hubs",
      label: "Regional presence",
      helper: "Riyadh · Dubai · Amman",
    },
  ],
  ar: [
    {
      value: "٩٠ دقيقة",
      label: "متوسط زمن الرد",
      helper: "خلال فترة الانطلاق",
    },
    {
      value: "+١٢",
      label: "قطاعات نخدمها",
      helper: "التشغيل، الفنتك، SaaS، القطاع العام",
    },
    {
      value: "٣ مراكز",
      label: "حضور إقليمي",
      helper: "الرياض · دبي · عمّان",
    },
  ],
};

const getLocaleValue = <T,>(map: Record<Locale, T>, locale: Locale): T =>
  map[locale] ?? map[FALLBACK_LOCALE];

export const getFaqEntries = (locale: Locale): FaqEntry[] =>
  getLocaleValue(faqEntriesMap, locale);

export const getFaqHeroCopy = (locale: Locale): HeroCopy =>
  getLocaleValue(heroCopyMap, locale);

export const getFaqHighlights = (locale: Locale): Highlight[] =>
  getLocaleValue(highlightsMap, locale);

export type { FaqEntry, HeroCopy, Highlight };
