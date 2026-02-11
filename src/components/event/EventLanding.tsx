"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle, Sparkles } from "lucide-react";
import { Cairo, El_Messiri } from "next/font/google";
import Image from "next/image";

// Lazy load the details section
const EventDetails = dynamic(() => import("./EventDetails"), {
  ssr: true,
});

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
const CLARITY_PROJECT_ID = "vcnvy0t3n8";

const trackClick = async (location: string) => {
  // 1. إخبار سناب شات أن هذا "تحويل" ناجح
  if (typeof window !== "undefined" && (window as any).snaptr) {
    (window as any).snaptr("track", "SIGN_UP"); // سنعتبر ضغطة الواتساب بمثابة "تجسيل"
    (window as any).snaptr("track", "ADD_CART");
    (window as any).snaptr("track", "PURCHASE");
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
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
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

        <section className="relative isolate flex min-h-screen items-center overflow-hidden">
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
        </section>

        {isClient && <EventDetails trackClick={trackClick} />}
      </div>
    </main>
  );
}
