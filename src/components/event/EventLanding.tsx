import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const EVENT_CHANNEL_URL =
  "https://whatsapp.com/channel/0029Vb774bf9RZAXaDAQ1U1X";

const BENEFITS = [
  "كيف تبيع خبرتك وتضاعف سعرك في السوق.",
  "خطوات عملية لتحويل المهارة إلى دخل شهري ثابت.",
  'فرصة للعمل عن بعد وبناء "بيزنس" خاص بك من الصفر.',
];

export function EventLanding() {
  return (
    <main
      lang="ar"
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#050608] text-white"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_640px_at_85%_-10%,rgba(16,185,129,0.28),transparent_60%),radial-gradient(900px_520px_at_5%_10%,rgba(212,184,123,0.22),transparent_58%),linear-gradient(180deg,rgba(5,7,10,0.6),rgba(5,7,10,0.98))]" />
        <div className="absolute -top-32 -left-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -bottom-24 right-6 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute inset-0 opacity-25 [background:radial-gradient(1px_1px_at_20px_20px,rgba(255,255,255,0.25)_1px,transparent_0)] [background-size:36px_36px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-16 pt-16 sm:px-10 lg:px-12">
        <header className="flex items-center justify-start">
          <Link href="/" aria-label="Simsaar Soft">
            <Image
              src="/logo.png"
              alt="Simsaar Soft logo"
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>
        </header>
        <section className="event-fade space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold tracking-[0.25em] text-emerald-200">
            ندوة مجانية • بث مباشر
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              من مهارة إلى{" "}
              <span className="bg-gradient-to-l from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                Business
              </span>
              .. خارطة الطريق للدخل المستقل 2026
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-white/80 sm:text-xl">
              ندوة مجانية تكشف لك الأسرار التي يخفيها الخبراء لمضاعفة دخلك وبناء
              مستقبلك المالي بعيداً عن الوظيفة التقليدية.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-sm text-white/70">
                رابط القاعة (Google Meet) سيتم إرساله حصرياً للمنضمين في القناة.
              </p>
              <p className="mt-3 text-sm font-semibold text-emerald-300">
                التسجيل مفتوح الآن للقناة فقط.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-sm text-white/70">موعد الندوة</p>
              <p className="mt-2 text-xl font-semibold text-white">
                الخميس 15 يناير
              </p>
              <p className="text-sm text-white/70">8:00 مساءً</p>
            </div>
          </div>
        </section>

        <section className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="event-rise rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur">
            <h2 className="text-2xl font-semibold">لماذا تحضر؟</h2>
            <ul className="event-stagger mt-6 space-y-4">
              {BENEFITS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-base text-white/85"
                >
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="event-rise rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 via-black/40 to-amber-300/10 p-8 backdrop-blur">
            <h2 className="text-2xl font-semibold">منطقة الإجراء</h2>
            <p className="mt-4 text-base text-white/80">
              رابط القاعة (Google Meet) سيتم إرساله حصرياً للمنضمين في القناة.
            </p>

            <a
              href={EVENT_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(120deg,#24d366,#128c7e)] px-6 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(16,185,129,0.45)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,185,129,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
              aria-label="الانضمام لقناة الواتساب والحصول على الرابط"
            >
              اضغط هنا للانضمام لقناة الواتساب والحصول على الرابط
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <p className="mt-3 text-xs text-white/60">
              (انضم الآن قبل اكتمال العدد)
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-white/70">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
              <span>إشعار مهم: المقاعد محدودة والأولوية للمنضمين.</span>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm text-white/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base text-white/80">
              🗓️ الموعد: الخميس 15 يناير | 🕗 التوقيت: 8:00 مساءً
            </p>
            <a
              href={EVENT_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              اشترك في قناة الواتساب
            </a>
          </div>
          <p className="text-white/50">
            تنظيم شركة سمسار سوفت لتقنية المعلومات © 2026
          </p>
        </footer>
      </div>

      <div className="pointer-events-none fixed inset-x-4 bottom-4 z-40 sm:inset-x-auto sm:right-6 sm:left-auto sm:bottom-6">
        <a
          href={EVENT_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(120deg,#24d366,#128c7e)] px-5 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(16,185,129,0.55)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(16,185,129,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 sm:w-auto"
          aria-label="انضم لقناة الواتساب"
        >
          انضم لقناة الواتساب الآن
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
