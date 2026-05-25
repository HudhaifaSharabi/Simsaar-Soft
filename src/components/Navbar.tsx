"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import AnnouncementBar from "@/components/AnnouncementBar";

const NAV_COPY = {
  en: {
    hero: "Home",
    whatWeDo: "Work",
    philosophy: "Philosophy",
    howWeWork: "Method",
    partners: "Partnerships",
    services: "Services",
    finalCta: "Assess",
    whiteLabel: "White-Label",
    evaluate: "Start Evaluation",
    openMenu: "Open menu",
  },
  ar: {
    hero: "الرئيسية",
    whatWeDo: "عملنا",
    philosophy: "الفلسفة",
    howWeWork: "اسلوبنا",
    partners: "شراكاتنا",
    services: "خدماتنا",
    finalCta: "تقييم",
    whiteLabel: "وايت ليبل",
    evaluate: "بدء التقييم",
    openMenu: "فتح القائمة",
  },
} as const;

type NavLink = { hash: string; label: string };

export default function Navbar() {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar" : "en";
  const copy = NAV_COPY[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHash, setActiveHash] = useState<string>("#hero");

  const isWhiteLabelPage = pathname?.includes("/white-label");

  const navLinks: NavLink[] = useMemo(() => {
    if (isWhiteLabelPage) return [];
    return [
      { hash: "#hero", label: copy.hero },
      { hash: "#philosophy", label: copy.philosophy },
      { hash: "#how-we-work", label: copy.howWeWork },
      { hash: "#partners", label: copy.partners },
      { hash: "#execution-capabilities", label: copy.services },
      { hash: "#final-cta", label: copy.finalCta },
    ];
  }, [copy, isWhiteLabelPage]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || window.scrollY || 0;
      const height = doc.scrollHeight - doc.clientHeight || 1;
      const pct = Math.min(Math.max((scrollTop / height) * 100, 0), 100);
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.hash.replace("#", ""));

    const onScroll = () => {
      const midpoint = window.innerHeight * 0.35;
      let current = activeHash;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= midpoint) {
          current = `#${id}`;
          break;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navLinks, activeHash]);

  const baseLink = (hash: string) => `/${locale}${hash}`;
  const ctaLink = { href: baseLink("/evaluate"), label: copy.evaluate };
  const whiteLabelLink = {
    href: baseLink("/white-label"),
    label: copy.whiteLabel,
  };

  return (
    <nav className="site-nav fixed inset-x-0 top-0 z-[200] bg-white/5 backdrop-blur-lg flex flex-col">
      <AnnouncementBar />
      <div className="w-full border-b border-white/10 relative">
        <div
          aria-hidden
          className="absolute top-0 inset-x-0 z-[201] h-[2px] bg-[var(--brand-primary)] origin-left"
          style={{
            transform: `translateZ(0) scaleX(${scrollProgress / 100})`,
            boxShadow:
              "0 0 10px var(--brand-primary), 0 0 5px var(--brand-primary)",
            transition: "transform 0.1s linear",
          }}
        />
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-start">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Simsaar Soft logo"
              width={120}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>
        </div>

        <div className="hidden flex-1 items-center justify-center gap-2 md:flex">
          {navLinks.map((link) => {
            const href = baseLink(link.hash);
            const isActive = activeHash === link.hash;
            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border transition-colors",
                  isActive
                    ? "text-[var(--brand-primary)] border-[var(--brand-primary)]/60 bg-white/5"
                    : "text-white/80 border-white/15 hover:text-white hover:border-white/40",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-3">
          <Suspense fallback={null}>
            <LanguageSwitcher
              mode="nav"
              className="text-[var(--foreground)] dark:text-white border border-[var(--border)] dark:border-white/15 bg-[var(--muted)]/50 dark:bg-white/10"
            />
          </Suspense>
          {/* <Link
            href={whiteLabelLink.href}
            className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border border-[var(--border)] text-[var(--foreground)] dark:text-white hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
          >
            {whiteLabelLink.label}
          </Link> */}
          <Link
            href={whiteLabelLink.href}
            className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-sm font-bold bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] transition-colors shadow-[0_6px_20px_rgba(16,185,129,0.35)]"
          >
            {whiteLabelLink.label}
          </Link>
          {/* <Link
            href={ctaLink.href}
            className="hidden md:inline-flex items-center rounded-full px-4 py-2 text-sm font-bold bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] transition-colors shadow-[0_6px_20px_rgba(16,185,129,0.35)]"
          >
            {ctaLink.label}
          </Link> */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)] focus:outline-none md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={copy.openMenu}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={clsx(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 border-t border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-lg",
          open ? "max-h-[24rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="grid gap-2 px-4 pb-4 pt-2">
          {navLinks.map((link) => {
            const href = baseLink(link.hash);
            const isActive = activeHash === link.hash;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm border transition-colors",
                  isActive
                    ? "bg-white/5 text-[var(--brand-primary)] border-[var(--brand-primary)]/60"
                    : "text-[var(--foreground)]/85 border-[var(--border)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={whiteLabelLink.href}
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm border border-[var(--border)] text-[var(--foreground)]/85 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
          >
            {whiteLabelLink.label}
          </Link>
          {/* <Link
            href={ctaLink.href}
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold bg-[var(--brand-primary)] text-[var(--brand-dark)] border-[var(--brand-primary)]/60 shadow-[0_6px_20px_rgba(16,185,129,0.35)] hover:bg-[var(--brand-accent)] transition-colors"
          >
            {ctaLink.label}
          </Link> */}
          {/* Mobile CTA links commented out as per original */}
        </div>
      </div>
      </div>
    </nav>
  );
}
