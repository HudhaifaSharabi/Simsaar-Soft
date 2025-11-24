import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LinkItem = {
  label: string;
  description: string;
  href: string;
};

const buildLinks = (locale: Locale): LinkItem[] => [
  {
    label: locale === "ar" ? "الخدمات" : "Services",
    description:
      locale === "ar"
        ? "تعرّف على كيفية دعمنا للتسويق والأنظمة وبرامج التدريب."
        : "See how we support marketing, systems, and training programs.",
    href: `/${locale}/services`,
  },
  {
    label: locale === "ar" ? "دراسات حالة" : "Case Studies",
    description:
      locale === "ar"
        ? "قصص موثّقة من قيادات احتاجت للموثوقية والسرعة."
        : "Proof points from leaders who needed reliability and speed.",
    href: `/${locale}/case-studies`,
  },
  {
    label: locale === "ar" ? "من نحن" : "About",
    description:
      locale === "ar"
        ? "من نحن، كيف نعمل، وكيف نتماشى مع خارطة الطريق لديك."
        : "Who we are, how we operate, and how we align to your roadmap.",
    href: `/${locale}/about`,
  },
  {
    label: locale === "ar" ? "تواصل معنا" : "Contact",
    description:
      locale === "ar"
        ? "ابدأ حديثاً حول النتائج التي تريد تحقيقها في الربع القادم."
        : "Start a conversation about the outcomes you need next quarter.",
    href: `/${locale}/contact`,
  },
];

type BlogInternalLinksProps = {
  locale: Locale;
};

export function BlogInternalLinks({ locale }: BlogInternalLinksProps) {
  const links = buildLinks(locale);
  const heading =
    locale === "ar"
      ? {
          eyebrow: "إلى أين تذهب بعد ذلك؟",
          title: "تابع استكشاف خدمات سمسار سوفت",
          helper: "روابط داخلية تساعدك وتوضح للخوارزميات مسارات الموقع.",
        }
      : {
          eyebrow: "Where should you go next?",
          title: "Keep exploring Simsaar Soft",
          helper:
            "Internal links help you move faster and help search engines understand the site.",
        };

  return (
    <section className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
            {heading.eyebrow}
          </p>
          <h3 className="text-2xl font-semibold">{heading.title}</h3>
        </div>
        <p className="text-sm text-white/60">{heading.helper}</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex flex-col gap-2 rounded-xl border border-white/10 bg-gradient-to-r",
              "from-white/5 via-white/0 to-white/5 p-4 transition hover:-translate-y-1 hover:border-emerald-200/60 hover:from-emerald-500/10"
            )}
          >
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-white">{item.label}</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-emerald-200 transition group-hover:border-emerald-200 group-hover:bg-emerald-500/10">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <p className="text-sm text-white/70">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
