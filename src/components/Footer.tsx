"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { useLanguage } from "@/contexts/LanguageContext";

const FOOTER_COPY = {
  en: {
    strap: "Simsaar",
    title: "Raise your level.",
    subtitle: "A unified partner for strategy, execution, tech, and delivery.",
    description:
      "We align marketing, operations, production, and software into one system—executed under your brand or ours, with weekly clarity and accountable delivery.",
    climate: "Bilingual by design. Regional roots, global standards.",
    servicesHeading: "Services",
    focusHeading: "Focus",
    linksHeading: "Quick Links",
    services: [
      "Advertising campaign management",
      "Content & video production",
      "Social media management",
      "Marketing strategy & customer experience",
      "Website & e-commerce development",
      "Software & mobile app development",
      "Business analysis & system design",
      "White-label execution",
    ],
    focus: [
      "SMEs & startups",
      "E-commerce",
      "SaaS & tech",
      "Agencies (white-label)",
      "Enterprises",
    ],
    quickLinks: [
      { label: "Services", href: "/services" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Start Evaluation", href: "/evaluate" },
    ],
    contact: [
      { icon: Mail, label: "info@simsaarsoft.com" },
      { icon: Phone, label: "+967 784200010" },
      { icon: MapPin, label: "Sana’a, Yemen" },
    ],
  },

  ar: {
    strap: "سمسار",
    title: "ارفع المستوى.",
    subtitle: "شريك واحد للاستراتيجية، والتنفيذ، والتقنية، والتسليم.",
    description:
      "نربط التسويق والتشغيل والإنتاج والتقنية في نظام واحد — يُنفَّذ باسمك أو باسم سمسار، مع مراجعات أسبوعية ونتائج واضحة يمكن الاعتماد عليها.",
    climate: "ثنائي اللغة بطبيعته… جذور محلية، معايير عالمية.",
    servicesHeading: "الخدمات",
    focusHeading: "مجالات التركيز",
    linksHeading: "روابط سريعة",
    services: [
      "إدارة الحملات الإعلانية",
      "إنتاج المحتوى والمونتاج",
      "إدارة حسابات التواصل الاجتماعي",
      "الخطط التسويقية وتجربة العميل",
      "تصميم وتطوير المواقع والمتاجر",
      "تطوير الأنظمة والبرامج والتطبيقات",
      "تحليل الأعمال وتصميم الأنظمة",
      "تشغيل White-label",
    ],
    focus: [
      "الشركات الناشئة والمتوسطة",
      "التجارة الإلكترونية",
      "شركات SaaS والتقنية",
      "وكالات (وايت ليبل)",
      "الشركات والمؤسسات",
    ],
    quickLinks: [
      { label: "الخدمات", href: "/services" },
      { label: "كيف نعمل", href: "/how-we-work" },
      { label: "المدونة", href: "/blog" },
      { label: "الأسئلة الشائعة", href: "/faq" },
      { label: "ابدأ التقييم", href: "/evaluate" },
    ],
    contact: [
      { icon: Mail, label: "info@simsaarsoft.com" },
      { icon: Phone, label: "+967 784200010" },
      { icon: MapPin, label: "صنعاء، اليمن" },
    ],
  },
} as const;

const Footer = () => {
  const { language } = useLanguage();
  const dir = language === "ar" ? "rtl" : "ltr";
  const t = FOOTER_COPY[language === "ar" ? "ar" : "en"];
  const localePrefix = language === "ar" ? "/ar" : "/en";
  const localizedQuickLinks = t.quickLinks.map((link) => ({
    ...link,
    href: `${localePrefix}${link.href}`,
  }));

  return (
    <footer className="relative w-full overflow-hidden bg-[var(--background)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--background)]/80 to-[var(--background)]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(120deg,rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.08) 100%)",
        }}
      />

      <div
        dir={dir}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 py-16 sm:px-10 lg:px-12"
      >
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-6">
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
              {/* <p className="text-xs uppercase tracking-[0.5em] text-[var(--brand-primary)]">
                {t.strap}
              </p> */}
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

          {/* <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h4 className="text-lg font-semibold">{t.servicesHeading}</h4>
            <ul className="mt-4 space-y-2 text-white/70">
              {t.services.map((item) => (
                <li key={item} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div> */}

          <div className="grid gap-6">
            {/* <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h4 className="text-lg font-semibold">{t.focusHeading}</h4>
              <ul className="mt-4 space-y-2 text-white/70">
                {t.focus.map((item) => (
                  <li key={item} className="text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div> */}
            {/* <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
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
            </div> */}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.5em] text-white/60 sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Simsaar </p>
          <p>{t.climate}</p>
        </div>
        {/* <FloatingWhatsAppButton /> */}
      </div>
    </footer>
  );
};

export default Footer;
