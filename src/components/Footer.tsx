"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const FOOTER_COPY = {
  ar: {
    strap: "Simsaar Soft",
    title: "نخلق نموًا واعيًا",
    subtitle: "شريك النمو التقني",
    description:
      "نربط التقنية والعمليات والتسويق في نظام واحد يقاس أسبوعيًا لنحافظ على نمو واعٍ ومستمر.",
    climate: "بالعربية والإنجليزية • جذور محلية وإيقاع عالمي",
    servicesHeading: "الخدمات",
    focusHeading: "القطاعات",
    linksHeading: "روابط سريعة",
    services: [
      "أنظمة النمو",
      "تطبيقات الويب",
      "تطبيقات الجوال",
      "أتمتة العمليات",
      "تقنيات التسويق",
      "لوحات BI",
    ],
    focus: ["شركات SaaS", "متاجر إلكترونية", "قطاع FinTech", "المؤسسات الكبرى"],
    quickLinks: [
      { label: "من نحن", href: "#philosophy" },
      { label: "كيف نعمل", href: "#how-we-work" },
      { label: "التقييم", href: "/evaluate" },
      { label: "آراء العملاء", href: "/reviews" },
    ],
    contact: [
      { icon: Mail, label: "info@simsaarsoft.com" },
      { icon: Phone, label: " 784200010 967+" },
      { icon: MapPin, label: "اليمن" },
    ],
  },
  en: {
    strap: "Simsaar Soft",
    title: "We craft conscious growth",
    subtitle: "Your technical growth partner",
    description:
      "We connect operations, tech, and marketing into one measurable rhythm, reviewed weekly to keep growth intentional.",
    climate: "Bilingual by design • Local roots, global rhythm",
    servicesHeading: "Services",
    focusHeading: "Focus",
    linksHeading: "Quick Links",
    services: [
      "Growth Systems",
      "Web Applications",
      "Mobile Apps",
      "Ops Automation",
      "Marketing Tech",
      "BI Dashboards",
    ],
    focus: ["SaaS Companies", "E-commerce", "FinTech", "Enterprise"],
    quickLinks: [
      { label: "About", href: "#philosophy" },
      { label: "How we work", href: "#how-we-work" },
      { label: "Evaluation", href: "/evaluate" },
      { label: "Reviews", href: "/reviews" },
      { label: "FAQ", href: "/faq" },
    ],
    contact: [
      { icon: Mail, label: "info@simsaarsoft.com" },
      { icon: Phone, label: " 784200010 967+" },
      { icon: MapPin, label: "Yemen" },
    ],
  },
} as const;

const Footer = () => {
  const { language } = useLanguage();
  const dir = language === "ar" ? "rtl" : "ltr";
  const t = FOOTER_COPY[language];
  const localePrefix = language === "ar" ? "/ar" : "/en";
  const localizedQuickLinks = t.quickLinks.map((link) =>
    link.href.startsWith("#")
      ? link
      : {
          ...link,
          href: `${localePrefix}${link.href}`,
        }
  );

  return (
    <footer className="relative w-full overflow-hidden bg-[var(--background)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(193,161,106,0.2),_transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/55 to-black/95" />
      <div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(111,160,138,0.12) 0%, rgba(193,161,106,0.18) 100%)",
        }}
      />

      <div
        dir={dir}
        className="relative z-10 mx-auto flex min-h-[70vh] w-full max-w-[1400px] flex-col gap-10 px-6 py-16 sm:px-10 lg:px-16"
      >
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/5 p-3 backdrop-blur">
                <Image
                  src="/logo.png"
                  alt="Simsaar Soft"
                  width={140}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
              </div>
              <p className="text-xs uppercase tracking-[0.5em] text-[var(--brand-primary)]">
                {t.strap}
              </p>
            </div>
            <h3 className="text-4xl font-black leading-tight">{t.title}</h3>
            <p className="text-white/80">{t.subtitle}</p>
            <p className="max-w-xl text-white/70 leading-relaxed">
              {t.description}
            </p>
            <div className="grid gap-3 text-sm text-white/75 md:grid-cols-2">
              {t.contact.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 text-base">
                  <Icon className="h-4 w-4 text-[var(--brand-primary)]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h4 className="text-lg font-semibold">{t.servicesHeading}</h4>
            <ul className="mt-4 space-y-2 text-white/70">
              {t.services.map((item) => (
                <li key={item} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h4 className="text-lg font-semibold">{t.focusHeading}</h4>
              <ul className="mt-4 space-y-2 text-white/70">
                {t.focus.map((item) => (
                  <li key={item} className="text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h4 className="text-lg font-semibold">{t.linksHeading}</h4>
              <ul className="mt-4 space-y-2 text-white/70">
                {localizedQuickLinks.map((link) => (
                  <li key={link.href} className="text-sm">
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[var(--brand-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.5em] text-white/60 sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Simsaar Soft</p>
          <p>{t.climate}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
