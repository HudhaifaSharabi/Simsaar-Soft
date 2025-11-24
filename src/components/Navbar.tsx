"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ط·آ§ط¸â€‍ط·آ£ط¸â€ڑط·آ³ط·آ§ط¸â€¦ ط·آ§ط¸â€‍ط·آ£ط·آ³ط·آ§ط·آ³ط¸ظ¹ط·آ©
const SECTION_DEFS = [
  {
    id: "hero",
    label: { en: "Overview", ar: "نظرة عامة" },
  },
  {
    id: "philosophy",
    label: { en: "Philosophy", ar: "الفلسفة" },
  },
  {
    id: "how-we-work",
    label: { en: "How we work", ar: "كيف نعمل" },
  },
  {
    id: "partners",
    label: { en: "Partners", ar: "الشركاء" },
  },
] as const;

const NAV_COPY = {
  en: {
    blog: "Blog",
    faq: "FAQ",
    reviews: "Reviews",
    evaluate: "Start Evaluation",
    evaluateShort: "Evaluation",
    startCta: "Start evaluation",
    openMenu: "Open menu",
  },
  ar: {
    blog: "المدونة",
    faq: "الأسئلة الشائعة",
    reviews: "المراجعات",
    evaluate: "بدء التقييم",
    evaluateShort: "تقييم",
    startCta: "بدء التقييم",
    openMenu: "فتح القائمة",
  },
} as const;

export default function Navbar() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const locale = language === "ar" ? "ar" : "en";
  const copy = NAV_COPY[locale];
  const isContentPage = pathname
    ? /\/(blog|faq|evaluate)(\/|$)/.test(pathname)
    : false;
  const sections = useMemo(
    () =>
      SECTION_DEFS.map((section) => ({
        id: section.id,
        label: section.label[locale],
      })),
    [locale]
  );
  const navSections = useMemo(
    () => (isContentPage ? [] : sections),
    [isContentPage, sections]
  );
  const evaluateHref = `/${locale}/evaluate`;
  const faqHref = `/${locale}/faq`;
  const reviewsHref = `/${locale}/reviews`;
  const blogHref = `/${locale}/blog`;
  const [mounted, setMounted] = useState(false);
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linksRef = useRef(new Map<string, HTMLAnchorElement>());

  // -------------------------------
  // 1. ط·آ´ط·آ±ط¸ظ¹ط·آ· ط·آ§ط¸â€‍ط·ع¾ط¸â€ڑط·آ¯ط¸â€¦ ط·آ¹ط·آ¨ط·آ± Lenis (ط·آ¨ط·آ¯ط¸ث†ط¸â€  ط¸ث†ط¸â€¦ط¸ظ¹ط·آ¶)
  // -------------------------------
  const lenis = useLenis();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!lenis) return;

    const animate = () => {
      const scroll = lenis.scroll ?? 0;
      const limit = lenis.limit ?? 1;
      const progress = Math.min(Math.max(scroll / limit, 0), 1) * 100;

      document.documentElement.style.setProperty(
        "--scroll",
        progress.toFixed(2)
      );

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [lenis]);

  // -------------------------------
  // 2. GSAP: ط¸â€‍ط¸ث†ط¸â€  ط·آ§ط¸â€‍ط·آ®ط¸â€‍ط¸ظ¾ط¸ظ¹ط·آ© + ط·آ¥ط·آ®ط¸ظ¾ط·آ§ط·طŒ/ط·آ¥ط·آ¸ط¸â€،ط·آ§ط·آ± ط·آ§ط¸â€‍ط¸â‚¬ Navbar
  // -------------------------------
  useGSAP(
    () => {
      if (!navRef.current || isContentPage) return;

      // ط·ع¾ط·ط›ط¸ظ¹ط¸ظ¹ط·آ± ط·آ§ط¸â€‍ط·آ®ط¸â€‍ط¸ظ¾ط¸ظ¹ط·آ© ط·آ¹ط¸â€ ط·آ¯ ط·آ§ط¸â€‍ط·ع¾ط¸â€¦ط·آ±ط¸ظ¹ط·آ±
      gsap.to(navRef.current, {
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--border)",
        boxShadow: "inset 0 -1px 0 var(--border), 0 8px 30px rgba(0,0,0,.1)",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "40px top",
          end: "40px top",
          toggleActions: "play none none reverse",
          scrub: 0.5,
        },
      });

      // ط·آ¥ط·آ®ط¸ظ¾ط·آ§ط·طŒ ط·آ¹ط¸â€ ط·آ¯ ط·آ§ط¸â€‍ط¸â€ ط·آ²ط¸ث†ط¸â€‍ / ط·آ¥ط·آ¸ط¸â€،ط·آ§ط·آ± ط·آ¹ط¸â€ ط·آ¯ ط·آ§ط¸â€‍ط·آµط·آ¹ط¸ث†ط·آ¯
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "200px top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (self.direction === 1) {
            gsap.to(navRef.current, {
              yPercent: -100,
              duration: 0.25,
              ease: "power1.in",
            });
          }
        },
        onScrubComplete: (self) => {
          if (self.direction === -1) {
            gsap.to(navRef.current, {
              yPercent: 0,
              duration: 0.25,
              ease: "power1.out",
            });
          }
        },
        invalidateOnRefresh: true,
      });
    },
    { scope: navRef }
  );

  // -------------------------------
  // 3. ط·آ­ط·آ±ط¸ئ’ط·آ© ط·آ§ط¸â€‍ط·آ­ط·آ¨ط·آ© (pill) ط·آ¹ط¸â€‍ط¸â€° ط·آ§ط¸â€‍ط·آ±ط·آ§ط·آ¨ط·آ· ط·آ§ط¸â€‍ط¸â€ ط·آ´ط·آ·
  // -------------------------------
  useEffect(() => {
    const activeLink = linksRef.current.get(active);
    if (!pillRef.current) return;

    if (activeLink) {
      gsap.to(pillRef.current, {
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        duration: 0.4,
        ease: "expo.out",
      });
    } else {
      gsap.to(pillRef.current, { opacity: 0, duration: 0.2 });
    }
  }, [active]);

  // ensure nav is visible after locale changes
  useEffect(() => {
    setMounted(true);
  }, [locale]);

  // -------------------------------
  // 4. ط·ع¾ط·آ­ط·آ¯ط¸ظ¹ط·آ¯ ط·آ§ط¸â€‍ط¸â€ڑط·آ³ط¸â€¦ ط·آ§ط¸â€‍ط·آ­ط·آ§ط¸â€‍ط¸ظ¹ (IntersectionObserver)
  // -------------------------------
  useEffect(() => {
    if (!navSections.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActive(visible.target.id);
        } else if (window.scrollY < window.innerHeight / 2) {
          setActive("hero");
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5] }
    );

    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, [navSections]);

  // -------------------------------
  // 5. ط·ع¾ط·آ£ط·آ«ط¸ظ¹ط·آ±ط·آ§ط·ع¾ ط·آ§ط¸â€‍ط·آ­ط·آ±ط¸ئ’ط·آ© ط·آ§ط¸â€‍ط·آ¹ط·آ§ط¸â€¦ط·آ©
  // -------------------------------
  useEffect(() => {
    setBooted(true);
  }, []);

  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
    []
  );

  const navClassNames = clsx(
    "site-nav fixed top-0 z-[200] transform-gpu",
    isContentPage
      ? "inset-x-0 w-full translate-x-0"
      : "left-1/2 w-[min(1200px,calc(100%-24px))] -translate-x-1/2",
    mounted && !reducedMotion
      ? "translate-y-0 opacity-100"
      : "translate-y-[-100%] opacity-0",
    "bg-transparent border-b border-transparent transition-all duration-300"
  );

  // -------------------------------
  // 6. ط·آ§ط¸â€‍ط¸â€¦ط·آ®ط·آ±ط·آ¬ط·آ§ط·ع¾
  // -------------------------------
  return (
    <>
      {/* ط·آ´ط·آ±ط¸ظ¹ط·آ· ط·آ§ط¸â€‍ط·ع¾ط¸â€ڑط·آ¯ط¸â€¦ */}
      <div
        aria-hidden
        className="fixed top-0 inset-x-0 z-[210] h-[2px] bg-[var(--brand-primary)] origin-left"
        style={{
          transform: "translateZ(0) scaleX(calc(var(--scroll, 0) / 100))",
          transition:
            reducedMotion || !booted ? "none" : "transform 0.1s linear",
          boxShadow:
            "0 0 10px var(--brand-primary), 0 0 5px var(--brand-primary)",
        }}
      />

      {/* ط·آ´ط·آ±ط¸ظ¹ط·آ· ط·آ§ط¸â€‍ط·ع¾ط¸â€ ط¸â€ڑط¸â€‍ */}
      <nav
        ref={navRef}
        aria-label="Main"
        className={clsx(
          "site-nav fixed top-0 z-[200] transform-gpu",
          isContentPage
            ? "inset-x-0 w-full translate-x-0"
            : "left-1/2 w-[min(1200px,calc(100%-24px))] -translate-x-1/2",
          mounted && !reducedMotion
            ? "translate-y-0 opacity-100"
            : "translate-y-[-100%] opacity-0",
          "bg-transparent border-b border-transparent transition-all duration-300"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <Image
              src="/logo.png"
              alt="Simsaar Soft logo"
              width={120}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* ط·آ±ط¸ث†ط·آ§ط·آ¨ط·آ· ط·آ§ط¸â€‍ط·آ¯ط¸ظ¹ط·آ³ط¸ئ’ط·ع¾ط¸ث†ط·آ¨ */}
          {navSections.length > 0 && (
            <div className="hidden md:flex relative items-center gap-1 bg-[var(--muted)]/50 dark:bg-white/5 p-1 rounded-full border border-[var(--border)] dark:border-white/10">
              <span
                ref={pillRef}
                className="absolute z-0 h-[calc(100%-8px)] top-[4px] rounded-full bg-white dark:bg-white/10 shadow-md"
                style={{ opacity: 0, willChange: "left, width" }}
              />
              {navSections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  ref={(el) => {
                    if (el) linksRef.current.set(s.id, el);
                  }}
                  className={[
                    "relative z-10 px-4 py-1.5 text-sm rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]/60 transition-colors duration-200",
                    active === s.id
                      ? "text-[var(--brand-primary)] font-medium"
                      : "text-[var(--foreground)]/70 dark:text-white/70 hover:text-[var(--foreground)] dark:hover:text-white",
                  ].join(" ")}
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}

          {/* ط·آ¹ط¸â€ ط·آ§ط·آµط·آ± ط·آ§ط¸â€‍ط·ع¾ط·آ­ط¸ئ’ط¸â€¦ */}
          <div className="flex items-center gap-2">
            <Suspense fallback={null}>
              <LanguageSwitcher
                mode="nav"
                className="text-[var(--foreground)] dark:text-white border border-[var(--border)] dark:border-white/15 bg-[var(--muted)]/50 dark:bg-white/10"
              />
            </Suspense>

            <Link
              href={blogHref}
              className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border border-[var(--border)] dark:border-white/15 text-[var(--foreground)] dark:text-white hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
            >
              {copy.blog}
            </Link>

            <Link
              href={faqHref}
              className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border border-[var(--border)] dark:border-white/15 text-[var(--foreground)] dark:text-white hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
            >
              {copy.faq}
            </Link>

            <Link
              href={evaluateHref}
              className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-sm font-bold bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] transition-colors shadow-[0_6px_20px_rgba(212,184,123,.25)]"
            >
              {copy.evaluate}
            </Link>

            {/* ط·آ²ط·آ± ط·آ§ط¸â€‍ط¸â€ڑط·آ§ط·آ¦ط¸â€¦ط·آ© ط¸ظ¾ط¸ظ¹ ط·آ§ط¸â€‍ط¸â€¦ط¸ث†ط·آ¨ط·آ§ط¸ظ¹ط¸â€‍ */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] dark:border-white/15 text-[var(--foreground)] dark:text-white/90 hover:bg-[var(--muted)] dark:hover:bg-white/10 focus:outline-none"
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

        {/* ط¸â€ڑط·آ§ط·آ¦ط¸â€¦ط·آ© ط·آ§ط¸â€‍ط¸â€¦ط¸ث†ط·آ¨ط·آ§ط¸ظ¹ط¸â€‍ */}
        <div
          id="mobile-menu"
          className={[
            "md:hidden overflow-hidden transition-[max-height,opacity] duration-300",
            open ? "max-h-[30rem] opacity-100" : "max-h-0 opacity-0",
            "bg-[var(--background)] border-t border-[var(--border)]",
          ].join(" ")}
        >
          <div className="px-4 pb-4 pt-2">
            <div className="grid gap-2">
              {navSections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={[
                    "rounded-xl px-3 py-2 text-sm",
                    active === s.id
                      ? "bg-[var(--muted)] dark:bg-white/10 text-[var(--brand-primary)] font-medium"
                      : "text-[var(--foreground)]/80 dark:text-white/85 hover:bg-[var(--muted)] dark:hover:bg-white/5",
                  ].join(" ")}
                >
                  {s.label}
                </a>
              ))}
              <Link
                href={reviewsHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                {copy.reviews}
              </Link>
              <Link
                href={blogHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                {copy.blog}
              </Link>
              <Link
                href={faqHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                {copy.faq}
              </Link>
              <Link
                href={evaluateHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                {copy.evaluateShort}
              </Link>
              <a
                href="#final-cta"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2 bg-[var(--brand-primary)] text-[var(--brand-dark)] font-bold hover:bg-[var(--brand-accent)]"
              >
                {copy.startCta}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
