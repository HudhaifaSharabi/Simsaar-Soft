"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Gem,
  Headset,
  PackageCheck,
  Palette,
  Sparkles,
  MessageCircle, // أيقونة المحادثة
} from "lucide-react";
import { Cairo, El_Messiri } from "next/font/google";
import Image from "next/image";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const elMessiri = El_Messiri({
  subsets: ["arabic"],
  weight: ["600", "700"],
  display: "swap",
});

const WHATSAPP_NUMBER = "966533149340";
const WHATSAPP_MESSAGE =
  "هلا والله، أبي أبدأ تجارتي وأستفسر عن تفاصيل عرض الـ 590 ريال. هل العرض لسه متاح؟";
const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;
const INTERNAL_API_URL = "/api/track-click";
const COUNTDOWN_DURATION_MS = 6 * 60 * 60 * 1000;
const COUNTDOWN_STORAGE_KEY = "simsaar-event-countdown-end";
const CLARITY_PROJECT_ID = "vcnvy0t3n8";

type TimeLeft = {
  hours: number;
  minutes: number;
  seconds: number;
};

const getTimeLeft = (remainingMs: number): TimeLeft => {
  const clamped = Math.max(remainingMs, 0);
  const hours = Math.floor(clamped / 3600000);
  const minutes = Math.floor((clamped % 3600000) / 60000);
  const seconds = Math.floor((clamped % 60000) / 1000);
  return { hours, minutes, seconds };
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const sectionTransition = {
  duration: 0.85,
  ease: [0.22, 1, 0.36, 1] as const,
};

const PAS_ITEMS = [
  {
    title: "المشكلة",
    text: "تبي تبدأ تجارة إلكترونية بس خايف من الخسارة؟ أو ضايع بين البرمجة واختيار المنتجات؟",
  },
  {
    title: "التصعيد",
    text: "كل يوم يمر، فيه غيرك جالس يحقق مبيعات وأنت مكانك. التردد هو اللي يضيع عليك الذهب.",
  },
  {
    title: "الحل",
    text: "سمسار شالت المخاطرة عنك. خذها جاهزة: (متجر + منتج + خبير يشرف عليك).",
  },
];

const FEATURES = [
  {
    icon: PackageCheck,
    title: "تأسيس متكامل",
    text: "نربط لك الدفع والشحن",
  },
  {
    icon: Gem,
    title: "المنتج الذهبي",
    text: "بحث عميق لمنتج عالي الطلب",
  },
  {
    icon: Headset,
    title: "إشراف 30 يوم",
    text: "خبير معك خطوة بخطوة",
  },
  {
    icon: Palette,
    title: "تصميم احترافي",
    text: "متجر يفتح النفس ويحول الزوار لزبائن",
  },
];

const FAQS = [
  {
    question: "ما أعرف في الإعلانات وش اسوي؟",
    answer:
      "ولا يهمك، نعطيك خطة واضحة ونمشي معك خطوة بخطوة لين تبدأ تشوف النتائج.",
  },
  {
    question: "متى استلم متجري؟",
    answer: "بحد أقصى خلال 72 ساعة مثل ما هو مذكور في الضمان.",
  },
];

const trackClick = async (location: string) => {
  // 1. إخبار سناب شات أن هذا "تحويل" ناجح
  if (typeof window !== "undefined" && (window as any).snaptr) {
    (window as any).snaptr('track', 'SIGN_UP'); // سنعتبر ضغطة الواتساب بمثابة "تجسيل"
    (window as any).snaptr('track', 'ADD_CART');
    (window as any).snaptr('track', 'PURCHASE');
  }

  // 2. إرسال البيانات لـ Frappe (كما هو سابقاً)
  try {
    await fetch(INTERNAL_API_URL, {
      method: "POST",
      keepalive: true, // مهم جداً
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "snapchat_ad_sales", // غيرنا الاسم لنعرف أنها الحملة الجديدة
        campaign: "conversion_campaign",
        button_location: location,
      }),
    });
  } catch (error) {
    console.error("Tracking failed", error);
  }
};

export function EventLanding() {
  const endTimeRef = useRef<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: 6,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const win = window as typeof window & {
      __clarityInitialized?: boolean;
    };

    if (win.__clarityInitialized) {
      return;
    }

    (function (
      c: typeof window & { [key: string]: unknown },
      l: Document,
      a: string,
      r: "script",
      i: string,
      t?: HTMLScriptElement,
      y?: Element | null,
    ) {
      c[a] =
        c[a] ||
        function (...args: unknown[]) {
          const clarityFn = c[a] as { q?: unknown[] };
          clarityFn.q = clarityFn.q || [];
          clarityFn.q.push(args);
        };
      t = l.createElement(r);
      t.async = true;
      t.src = `https://www.clarity.ms/tag/${i}`;
      y = l.getElementsByTagName(r)[0];
      if (y?.parentNode) {
        y.parentNode.insertBefore(t, y);
      } else {
        l.head.appendChild(t);
      }
    })(
      window as typeof window & { [key: string]: unknown },
      document,
      "clarity",
      "script",
      CLARITY_PROJECT_ID,
    );

    win.__clarityInitialized = true;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const win = window as typeof window & {
      snaptr?: (...args: unknown[]) => void;
      __snapPixelInitialized?: boolean;
    };

    type SnaptrFn = ((...args: unknown[]) => void) & {
      handleRequest?: (...args: unknown[]) => void;
      queue: unknown[];
    };

    (function (e: typeof window, t: Document, n: string) {
      if ((e as typeof win).snaptr) {
        return;
      }
      const a: SnaptrFn = function (...args: unknown[]) {
        if (a.handleRequest) {
          a.handleRequest(...args);
        } else {
          a.queue.push(args);
        }
      };
      (e as typeof win).snaptr = a;
      a.queue = [];
      const s = "script";
      const r = t.createElement(s);
      r.async = true;
      r.src = n;
      const u = t.getElementsByTagName(s)[0];
      if (u?.parentNode) {
        u.parentNode.insertBefore(r, u);
      } else {
        t.head.appendChild(r);
      }
    })(window, document, "https://sc-static.net/scevent.min.js");

    if (!win.snaptr) {
      return;
    }

    if (!win.__snapPixelInitialized) {
      win.snaptr("init", "4fe385b8-18df-485d-b0bc-f15d29698e02");
      win.__snapPixelInitialized = true;
    }

    win.snaptr("track", "PAGE_VIEW");
  }, []);

  useEffect(() => {
    if (endTimeRef.current === null) {
      const now = Date.now();
      let storedEnd: number | null = null;

      try {
        const raw = localStorage.getItem(COUNTDOWN_STORAGE_KEY);
        if (raw) {
          const parsed = Number(raw);
          if (!Number.isNaN(parsed)) {
            storedEnd = parsed;
          }
        }
      } catch {
        // localStorage unavailable
      }

      if (storedEnd && storedEnd > now) {
        endTimeRef.current = storedEnd;
      } else {
        endTimeRef.current = now + COUNTDOWN_DURATION_MS;
        try {
          localStorage.setItem(
            COUNTDOWN_STORAGE_KEY,
            String(endTimeRef.current),
          );
        } catch {
          // ignore
        }
      }
    }

    const tick = () => {
      const endTime = endTimeRef.current ?? Date.now();
      const remaining = endTime - Date.now();
      setTimeLeft(getTimeLeft(remaining));
      if (remaining <= 0) {
        try {
          localStorage.removeItem(COUNTDOWN_STORAGE_KEY);
        } catch {
          // ignore
        }
        return true;
      }
      return false;
    };

    tick();

    const interval = setInterval(() => {
      const done = tick();
      if (done) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeParts = [
    {
      label: "ساعات",
      value: String(timeLeft.hours).padStart(2, "0"),
    },
    {
      label: "دقائق",
      value: String(timeLeft.minutes).padStart(2, "0"),
    },
    {
      label: "ثواني",
      value: String(timeLeft.seconds).padStart(2, "0"),
    },
  ];

  return (
    <main
      lang="ar"
      dir="rtl"
      className={`${cairo.className} relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]`}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(920px_520px_at_90%_-15%,rgba(251,191,36,0.18),transparent_60%),radial-gradient(700px_420px_at_10%_5%,rgba(34,197,94,0.14),transparent_60%),linear-gradient(180deg,rgba(8,15,11,0.9),rgba(8,15,11,1))]" />
        <div className="absolute -top-56 right-0 h-96 w-96 rounded-full bg-amber-400/20 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-500/10 blur-[150px]" />
        <div className="absolute inset-0 opacity-35 mix-blend-screen [background:radial-gradient(1px_1px_at_20px_20px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:32px_32px]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),transparent_45%)]" />
      </div>

      <div className="relative z-10 pt-14 sm:pt-16">
        <div className="fixed inset-x-0 top-0 z-50">
          <div className="bg-gradient-to-l from-[#f97316] via-[#c2410c] to-[#7c2d12] py-3 shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
            <p className="mx-auto max-w-6xl px-6 text-center text-base font-semibold text-white sm:text-lg">
              <span className="inline-block animate-pulse">
                ⚠️ عرض خاص لأول 10 طلبات فقط: احصل على متجرك جاهز بـ 590 ريال
                بدلاً من 1,850 ريال.
              </span>
            </p>
          </div>
        </div>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          transition={sectionTransition}
          className="relative isolate flex min-h-screen items-center overflow-hidden"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 sm:hidden" aria-hidden="true">
              <Image
                src="/hero_event_mobile.webp"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <div
              className="absolute inset-0 hidden sm:block"
              aria-hidden="true"
            >
              <Image
                src="/hero_event.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#080f0b]/60 via-[#080f0b]/80 to-[#080f0b]" />
            <div className="absolute inset-0 bg-[radial-gradient(600px_320px_at_70%_10%,rgba(251,191,36,0.25),transparent_65%)]" />
          </div>

          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10 lg:px-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1
                  className={`${elMessiri.className} text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[1.1] tracking-tight text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.55)]`}
                  style={{ textWrap: "balance" }}
                >
                  باقة التاجر الذكي: <br />
                  <span className="text-amber-300">
                    متجر + منتج + دعم شهر
                  </span>{" "}
                </h1>
                <p className="max-w-3xl text-xl leading-relaxed text-white/90 sm:text-2xl">
                  لا تشيل هم التأسيس والبرمجة. نجهز لك المتجر، نختار لك المنتج
                  المربح،{" "}
                  <span className="font-bold text-amber-300">
                    ونوقف معك شهر كامل (دعم واستشارات) لين تنجح.
                  </span>{" "}
                  <br />
                  <span className="font-bold text-emerald-400">
                    كل هذا بـ 590 ريال فقط (لفترة محدودة).
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-3 text-lg font-semibold">
                  <span className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-red-400 line-through">
                    1,850 ريال
                  </span>
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2.5 text-emerald-300">
                    590 ريال الآن
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    void trackClick("hero_section");
                  }}
                  className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#25D366] px-8 py-5 text-lg font-bold text-white shadow-[0_20px_55px_rgba(37,211,102,0.45)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] hover:shadow-[0_26px_65px_rgba(37,211,102,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 sm:w-auto"
                  aria-label="استفسر عن العرض عبر الواتساب"
                >
                  <span className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/20 blur-2xl" />
                  <span className="relative z-10 flex items-center gap-2">
                    <MessageCircle className="h-6 w-6 animate-pulse" />
                    استفسر عن العرض واتساب
                  </span>
                </a>

                <div className="flex flex-col items-start justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <span className="font-semibold text-white">ضمان ذهبي:</span>
                  </div>
                  <span>الدفع بعد الاتفاق </span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-32 pt-8 sm:px-10 lg:px-12">
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={sectionTransition}
            className="space-y-6 text-center"
          >
            <p className="text-lg font-semibold tracking-[0.18em] text-red-200/90 sm:text-xl">
              ما يمديك تتردد.. الخصم ينتهي خلال:
            </p>
            <div
              className="flex items-center justify-center gap-2 sm:gap-4"
              dir="ltr"
              aria-live="polite"
            >
              {timeParts.map((part, index) => (
                <div key={part.label} className="flex items-center gap-3">
                  <div className="relative min-w-[88px] overflow-hidden rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-5 text-center backdrop-blur-xl shadow-[0_22px_45px_rgba(239,68,68,0.35)] sm:min-w-[120px] sm:px-5 sm:py-6">
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(248,113,113,0.45),transparent_45%)] opacity-70" />
                    {/* ✅ FIX: Removed font-mono and forced sans-serif for numbers to ensure visibility */}
                    <div className="relative font-sans text-4xl font-bold tabular-nums tracking-[0.05em] text-red-100 sm:text-5xl">
                      {part.value}
                    </div>
                    <div className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-100/80 sm:text-sm">
                      {part.label}
                    </div>
                  </div>
                  {index < timeParts.length - 1 && (
                    <span className="text-3xl font-semibold text-red-200/70 sm:text-5xl">
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-base text-white/70 sm:text-lg">
              بعد انتهاء العداد، يعود السعر لـ 1,850 ريال.
            </p>
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="space-y-6"
          >
            <div className="space-y-5">
              {PAS_ITEMS.map((item, index) => (
                <motion.div
                  key={item.text}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur shadow-[0_20px_45px_rgba(0,0,0,0.4)] sm:p-8"
                >
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(90%_90%_at_0%_0%,rgba(251,191,36,0.16),transparent_60%)]" />
                  <span className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-amber-300/70 via-amber-500/30 to-transparent" />
                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <div className="flex items-center gap-3 text-lg font-semibold text-amber-200">
                      <span className="text-2xl font-black">0{index + 1}</span>
                      <span className="h-px w-14 bg-amber-400/50" />
                    </div>
                    <p className="text-lg leading-relaxed text-white/90 sm:text-2xl">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="space-y-6"
          >
            <div className="relative">
              <div className="absolute inset-x-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent lg:block" />
              <div className="absolute right-6 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-amber-300/50 to-transparent lg:hidden" />
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                {FEATURES.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex-1 pr-12 lg:pr-0"
                    >
                      <div className="flex flex-col items-start gap-4 text-right lg:items-center lg:text-center">
                        <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-amber-300/50 bg-amber-300/10 text-amber-200 shadow-[0_14px_40px_rgba(251,191,36,0.4)] sm:h-24 sm:w-24">
                          <Icon
                            className="h-8 w-8 sm:h-9 sm:w-9"
                            aria-hidden="true"
                          />
                          <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(80%_80%_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
                        </div>
                        <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
                          {feature.title} — {feature.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="space-y-6"
          >
            <div className="relative grid gap-8 lg:grid-cols-2">
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <div className="rounded-full border border-white/25 bg-white/15 px-7 py-3 text-xl font-semibold tracking-[0.25em] text-white/95 backdrop-blur shadow-[0_12px_30px_rgba(0,0,0,0.35)] sm:px-9 sm:py-4 sm:text-2xl">
                  VS
                </div>
              </div>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-3xl border border-red-500/30 bg-red-500/10 p-6 backdrop-blur shadow-[0_22px_55px_rgba(239,68,68,0.35)] sm:p-8"
              >
                <div className="absolute inset-0 opacity-60 bg-[radial-gradient(70%_70%_at_10%_10%,rgba(248,113,113,0.45),transparent_60%)]" />
                <div className="relative">
                  <p className="text-base font-semibold text-red-200">
                    عطر أو طلعة عشاء
                  </p>
                  <p className="mt-3 text-5xl font-black text-white">
                    590 ريال
                  </p>
                  <p className="mt-2 text-base text-white/80">
                    متعة لساعات وتنتهي.
                  </p>
                </div>
              </motion.div>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative overflow-hidden rounded-3xl border border-white/30 bg-white/10 p-6 backdrop-blur shadow-[0_24px_60px_rgba(255,255,255,0.28)] sm:p-8"
              >
                <div className="absolute inset-0 opacity-70 bg-[radial-gradient(70%_70%_at_10%_10%,rgba(255,255,255,0.45),transparent_60%)]" />
                <div className="relative">
                  <p className="text-base font-semibold text-white">
                    متجرك الخاص
                  </p>
                  <p className="mt-3 text-5xl font-black text-white">
                    590 ريال
                  </p>
                  <p className="mt-2 text-base text-white/80">
                    دخل مستدام ومشروع ينمو كل شهر.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-center text-base text-white/85 sm:text-lg">
              القرار بيدك.. استهلاك لمرة واحدة أم استثمار للمستقبل؟
            </div>
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-r from-amber-300/15 via-white/5 to-transparent p-6 backdrop-blur">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-300/20 text-amber-200">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-lg font-semibold text-white">
                  حقك محفوظ: ضمان استرداد الأموال إذا لم نسلمك المتجر خلال 72
                  ساعة.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="space-y-3"
          >
            {FAQS.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white/95 focus-visible:outline-none">
                  {item.question}
                  <span className="text-xl font-semibold text-amber-200 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">
                  {item.answer}
                </p>
              </details>
            ))}
          </motion.section>

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={sectionTransition}
            className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-l from-emerald-500/15 via-white/5 to-transparent p-8 text-center shadow-[0_26px_60px_rgba(16,185,129,0.2)] sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-emerald-400/20 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-emerald-300/10 blur-[140px]" />
            <div className="relative space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200/80">
                جاهز تبدأ اليوم؟
              </p>
              <h2
                className={`${elMessiri.className} text-3xl font-bold text-white sm:text-4xl`}
              >
                لا تضيع الفرصة.. ابدأ مشروعك اليوم{" "}
              </h2>
              <p className="mx-auto max-w-2xl text-base text-white/80 sm:text-lg">
                فريقنا جاهز يستلم طلبك ويبدأ في تأسيس متجرك فوراً.{" "}
              </p>
              <div className="flex justify-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    void trackClick("bottom_cta");
                  }}
                  className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-green-600 px-8 py-4 text-base font-semibold text-white shadow-[0_20px_55px_rgba(34,197,94,0.45)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
                  aria-label="احجز العرض عبر الواتساب"
                >
                  <span className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/20 blur-2xl" />
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.4),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative z-10">استفسر عن العرض واتساب</span>
                  <ArrowUpRight
                    className="relative z-10 h-5 w-5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.section>
        </div>
      </div>

      {/* ✅ FIX: Moved sticky button to Left side (sm:left-6) and swapped Icon/Text order */}
      <div className="fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:bottom-6 sm:left-6">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            void trackClick("sticky_footer");
          }}
          className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-green-600 px-5 py-4 text-base font-semibold text-white shadow-[0_20px_55px_rgba(34,197,94,0.45)] ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1 hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 sm:w-auto sm:px-6"
          aria-label="تواصل معنا لطلب الخدمة"
        >
          <span className="pointer-events-none absolute -inset-2 rounded-full bg-emerald-400/20 blur-2xl" />
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(120%_120%_at_20%_0%,rgba(255,255,255,0.35),transparent_55%)] opacity-70" />
          {/* ✅ Icon is first (Right in RTL) */}
          <MessageCircle className="relative z-10 h-5 w-5" aria-hidden="true" />
          <span className="relative z-10">هل العرض يناسبني؟ محادثة واتساب</span>
        </a>
      </div>
    </main>
  );
}
