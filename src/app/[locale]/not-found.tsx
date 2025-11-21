import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import clsx from "clsx";

import { Button } from "@/components/ui/button";
import { NotFoundScene } from "@/components/NotFoundScene";
import { getDictionary } from "@/lib/get-dictionary";
import { normalizeLocale } from "@/lib/i18n";

export default async function LocaleNotFound({
  params,
}: {
  params?: Promise<{ locale: string }>;
}) {
  const resolvedParams = params ? await params : { locale: undefined };
  const locale = normalizeLocale(resolvedParams.locale);
  const dict = await getDictionary(locale);

  const title =
    dict["notFound.title"] ??
    (locale === "ar" ? "هذه الصفحة غير موجودة" : "This page is missing");
  const subtitle =
    dict["notFound.subtitle"] ??
    (locale === "ar"
      ? "إما أن الرابط تمت إزالته أو أنه يحتاج صلاحيات خاصة."
      : "The route you asked for isn’t available or needs extra permissions.");
  const helper =
    dict["notFound.helper"] ??
    (locale === "ar"
      ? "أعدك بأننا نستطيع إرشادك سريعًا."
      : "We can guide you back in seconds.");
  const primaryLabel =
    dict["notFound.primaryCta"] ??
    (locale === "ar" ? "العودة للرئيسية" : "Back home");
  const secondaryLabel =
    dict["notFound.secondaryCta"] ??
    (locale === "ar" ? "التواصل مع الدعم" : "Contact support");

  const homeHref = locale === "ar" ? "/ar" : "/en";
  const dir = locale === "ar" ? "rtl" : "ltr";
  const isArabic = locale === "ar";
  const arrowClasses = clsx("h-4 w-4 transition-transform", {
    "-scale-x-100": isArabic,
  });

  const steps = isArabic
    ? [
        "اكتب الرابط من جديد أو انسخه من مصدر موثوق.",
        "عد للصفحة الرئيسية ثم استخدم القائمة للوصول للمكان المطلوب.",
        "إذا كان الرابط خاصًا، راسلنا لنمنحك صلاحية الوصول.",
      ]
    : [
        "Re-type the URL or copy it again from your source.",
        "Head back to the homepage and use the main navigation.",
        "If it’s private, drop us a note and we’ll unlock it.",
      ];

  return (
    <main
      dir={dir}
      className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#03010c] px-6 py-16 text-white sm:px-10"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <Suspense fallback={<div className="h-full w-full bg-black" />}>
          <NotFoundScene variant="background" />
        </Suspense>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/85 to-black/95" />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <div className="rounded-[32px] border border-white/15 bg-black/30 px-6 py-10 backdrop-blur">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.4em] text-white/60">
            <Sparkles className="h-4 w-4 text-[var(--brand-primary,#d4b87b)]" />
            <span>{locale === "ar" ? "خطأ 404" : "error 404"}</span>
          </div>
          <p className="mt-4 text-6xl font-black text-white">404</p>
          <h1 className="mt-4 text-3xl font-semibold">{title}</h1>
          <p className="mt-4 text-base text-white/70">{subtitle}</p>
          <p className="mt-2 text-sm text-white/50">{helper}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-base font-semibold shadow-[0_18px_45px_rgba(212,184,123,0.35)] bg-[var(--brand-primary,#d4b87b)] text-[var(--brand-dark,#1c1205)] hover:bg-[var(--brand-accent,#f1d6a4)]"
            >
              <Link href={homeHref} className="flex items-center gap-2">
                <ArrowRight className={arrowClasses} />
                <span>{primaryLabel}</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-white/25 bg-transparent px-8 py-6 text-base font-semibold text-white hover:bg-white/10"
              asChild
            >
              <Link
                href="mailto:info@simsaarsoft.com"
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{secondaryLabel}</span>
              </Link>
            </Button>
          </div>
        </div>

        <section className="w-full rounded-[28px] border border-white/10 bg-black/35 p-5 backdrop-blur">
          <ol className="space-y-4 text-left text-sm text-white/75">
            {steps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-base text-white/85">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
