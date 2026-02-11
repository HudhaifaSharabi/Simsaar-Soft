import dynamic from "next/dynamic";
import { Cairo, El_Messiri } from "next/font/google";
import Image from "next/image";

import { EventTracking } from "@/components/event/EventTracking";
import { HeroCta } from "@/components/event/HeroCta";
import { WHATSAPP_URL, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from "@/lib/event-tracking";

// Lazy load the details section
const EventDetails = dynamic(() => import("./EventDetails"), {
  ssr: false,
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


export function EventLanding() {
  return (
    <main
      lang="ar"
      dir="rtl"
      className={`${cairo.className} relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]`}
    >
      <EventTracking />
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
                alt="باقة التاجر الذكي - متجر ومنتج"
                fill
                priority
                quality={75}
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
            <div
              className="absolute inset-0 hidden sm:block"
              aria-hidden="true"
            >
              <Image
                src="/hero_event.webp"
                alt="باقة التاجر الذكي - متجر ومنتج"
                fill
                priority
                quality={85}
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

              <HeroCta />
            </div>
          </div>
        </section>

        <EventDetails />
      </div>
    </main>
  );
}
