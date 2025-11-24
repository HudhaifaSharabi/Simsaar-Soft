export type ServiceSlug =
  | "marketing-systems"
  | "digital-production"
  | "software-development"
  | "consulting"
  | "white-label";

export type ServiceGroup = {
  slug: ServiceSlug;
  title: string;
  summary: string;
  description: string;
  heroIntro: string;
  subServices: string[];
  outcomes: string[];
  workflow: string[];
  proof?: string[];
};

export const serviceDetails: Record<ServiceSlug, ServiceGroup> = {
  "marketing-systems": {
    slug: "marketing-systems",
    title: "End-to-End Marketing Systems",
    summary: "نظام تسويق كامل—not حملات. تشغيل حقيقي باسمك.",
    description:
      "نصمّم ونشغّل نظام تسويق متكامل يربط الإعلانات، المحتوى، الـCRM، وتجربة العميل تحت نغمة براند واحدة. نشتغل باسم الجهة أو باسم SimSaar مع وضوح للأداء ومساءلة أسبوعية.",
    heroIntro:
      "Your organization doesn’t need campaigns. It needs a marketing system that works every day — باسمك، وبنبرة البراند الخاصة بك.",
    subServices: [
      "إدارة الحملات الإعلانية (Meta, Google, TikTok)",
      "صناعة المحتوى اليومي",
      "تصوير ومونتاج إعلانات احترافية",
      "إدارة صفحات التواصل",
      "خطة تسويقية + خارطة محتوى",
      "دراسة السوق والجمهور",
      "تحسين تجربة العميل",
      "كتابة المحتوى الإعلاني",
      "تشغيل التسويق بالكامل باسم الجهة أو SimSaar",
    ],
    outcomes: [
      "زيادة التحويل مع هدر أقل",
      "نبرة براند ثابتة في كل قناة",
      "تشغيل باسم الجهة بوضوح كامل",
      "رؤية دقيقة للأداء أسبوعيًا",
      "تجربة عميل ذكية تقلل التسرب",
      "نظام واحد بدل أدوات متناثرة",
    ],
    workflow: [
      "Discovery & Evaluation",
      "System Design & KPI Architecture",
      "Content + Production Setup",
      "Marketing Operations & CRM Automations",
      "Performance Review & Improvement",
    ],
    proof: [
      "تشغيل تسويق كامل مع تقارير أسبوعية",
      "بناء journeys معززة بالـCRM",
    ],
  },
  "digital-production": {
    slug: "digital-production",
    title: "Full Digital Production",
    summary: "الإنتاج البصري الذي يرفع نبرة البراند.",
    description:
      "ننتج الفيديو، الموشن، والقصص البصرية التي تدعم التسويق والمبيعات. كل قطعة محتوى جاهزة لإعادة الاستخدام في الإعلانات، الصفحات، والبريد.",
    heroIntro:
      "Production that sounds like your brand and ships fast — ريلز، موشن، وقصص مرئية تخدم التحويل.",
    subServices: [
      "ريلز وإعلانات قصيرة",
      "Motion Graphics",
      "Visual Storytelling",
      "Scriptwriting + Creative Direction",
      "براند تمبليت كامل",
    ],
    outcomes: [
      "مكتبة محتوى جاهزة للحملات",
      "إيقاع إنتاج ثابت بدون اختناقات",
      "بصمة بصرية متناسقة",
      "رسائل واضحة تدفع للشراء",
      "تسليم بسرعات تناسب السوشال",
      "تمبلتات تضبط النغمة لكل قناة",
    ],
    workflow: [
      "Creative Diagnosis",
      "Storyboards + Scripts",
      "Production & Editing",
      "Versioning per Channel",
    ],
    proof: ["إطلاق مكتبات ريلز أسبوعية", "Storyboards معتمدة مسبقًا"],
  },
  "software-development": {
    slug: "software-development",
    title: "Tech & Software Development",
    summary: "حلول تقنية تخدم النمو—not برمجة.",
    description:
      "نبني مواقع، لاندينغ، وتطبيقات تخدم التسويق والعمليات. نركز على السرعة، الاعتمادية، والتكامل مع الـCRM والبيانات.",
    heroIntro:
      "We ship reliable web experiences and systems that serve growth—not just code delivery.",
    subServices: [
      "مواقع Next.js / React",
      "Landing Pages",
      "أنظمة داخلية ERPNext / Frappe",
      "تطبيقات Web & Mobile",
      "Integrations APIs",
      "أدوات تقنية لخدمة التسويق والمبيعات",
      "تنفيذ White-label",
    ],
    outcomes: [
      "مواقع سريعة محسّنة للتحويل",
      "تكامل نظيف مع الـCRM والبيانات",
      "توثيق وحوكمة للكود",
      "أدوات تشغيل تقلل العمل اليدوي",
      "جاهزية أمنية وأداء مستقر",
      "تسليم White-label عند الحاجة",
    ],
    workflow: [
      "Discovery & Architecture",
      "Experience & Data Design",
      "Build & Integrations",
      "Testing, Handover, and Observability",
    ],
    proof: ["تطبيقات ERPNext مخصصة", "إطلاق صفحات عالية التحويل"],
  },
  consulting: {
    slug: "consulting",
    title: "Consulting & System Design",
    summary: "استشارات مبنية على تشغيل—not كلام.",
    description:
      "نقيم وضع التسويق والتقنية، نحلل bottlenecks، ونصمم نظام تشغيل واضح. الناتج: قرارات واضحة، SOPs، وجدول مراجعات حقيقي.",
    heroIntro:
      "Clear operating system—not slides. Diagnostics، قرارات، وإيقاع عمل يرفع المستوى.",
    subServices: [
      "تقييم الوضع",
      "تحليل bottlenecks",
      "تصميم نظام تشغيل للتسويق + التقنية",
      "إدارة أولويات العمل",
      "تحسين تجربة العميل",
      "SOPs كاملة",
    ],
    outcomes: [
      "وضوح أولويات القيادة",
      "خارطة نظام تشغيل واضحة",
      "تجربة عميل محسّنة",
      "إيقاع اجتماعات ومؤشرات محسوبة",
      "تخفيف الهدر التشغيلي",
      "تمكين الفرق الداخلية",
    ],
    workflow: [
      "Diagnosis & Stakeholder Interviews",
      "System Blueprint & KPIs",
      "Execution Playbooks",
      "Coaching & Governance",
    ],
    proof: ["خارطة نظام تشغيل", "إعداد KPIs واضحة"],
  },
  "white-label": {
    slug: "white-label",
    title: "White-Label Services",
    summary: "نشتغل من وراء الكواليس للشركات.",
    description:
      "نشغّل التسويق، الإنتاج، والبرمجة بالكامل باسم شركتك. تواصل وسكوبات داخل قنواتك، مع حوكمة وتسليم ثابت.",
    heroIntro:
      "Your clients see your brand. We deliver تحت اسمك، مع جودة ثابتة وسرعات موثوقة.",
    subServices: [
      "تسويق كامل باسمهم",
      "إنتاج محتوى",
      "برمجة مواقع وأنظمة",
      "إدارة مشاريع العملاء",
      "تسليم ثابت الجودة",
    ],
    outcomes: [
      "تشغيل موثوق بدون كشف الشريك",
      "تسليم باسم الجهة",
      "حوكمة وسكوبات واضحة",
      "مكتبات محتوى جاهزة",
      "تقارير قابلة لإرسال العميل",
      "إدارة مشاريع end-to-end",
    ],
    workflow: [
      "Alignment on Scope & Voice",
      "Stealth Execution داخل قنواتك",
      "تسليم موحد وتقارير قابلة للإرسال",
      "مراجعات أداء وتحسين مستمر",
    ],
    proof: ["عمليات خلف الكواليس", "تقارير White-label جاهزة"],
  },
};

export const serviceCategories: ServiceGroup[] = Object.values(serviceDetails);
