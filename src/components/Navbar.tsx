"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

import LanguageToggle from "@/components/LanguageToggle";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// الأقسام الأساسية
const SECTIONS = [
  { id: "hero", label: "الرئيسية" },
  { id: "philosophy", label: "فلسفتنا" },
  { id: "how-we-work", label: "كيف نعمل" },
  { id: "partners", label: "شركاؤنا" },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linksRef = useRef(new Map<string, HTMLAnchorElement>());

  // -------------------------------
  // 1. شريط التقدم عبر Lenis (بدون وميض)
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
  // 2. GSAP: لون الخلفية + إخفاء/إظهار الـ Navbar
  // -------------------------------
  useGSAP(
    () => {
      if (!navRef.current) return;

      // تغيير الخلفية عند التمرير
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

      // إخفاء عند النزول / إظهار عند الصعود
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
  // 3. حركة الحبة (pill) على الرابط النشط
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

  // -------------------------------
  // 4. تحديد القسم الحالي (IntersectionObserver)
  // -------------------------------
  useEffect(() => {
    setMounted(true);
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

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  // -------------------------------
  // 5. تأثيرات الحركة العامة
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

  // -------------------------------
  // 6. المخرجات
  // -------------------------------
  return (
    <>
      {/* شريط التقدم */}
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

      {/* شريط التنقل */}
      <nav
        ref={navRef}
        aria-label="Main"
        className={[
          "site-nav fixed top-0 inset-x-0 z-[200]",
          mounted && !reducedMotion
            ? "translate-y-0 opacity-100"
            : "translate-y-[-100%] opacity-0",
          "bg-transparent border-b border-transparent transition-all duration-300",
        ].join(" ")}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Image
              src="/logo.png"
              alt="Simsaar Soft logo"
              width={120}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* روابط الديسكتوب */}
          <div className="hidden md:flex relative items-center gap-1 bg-[var(--muted)]/50 dark:bg-white/5 p-1 rounded-full border border-[var(--border)] dark:border-white/10">
            <span
              ref={pillRef}
              className="absolute z-0 h-[calc(100%-8px)] top-[4px] rounded-full bg-white dark:bg-white/10 shadow-md"
              style={{ opacity: 0, willChange: "left, width" }}
            />
            {SECTIONS.map((s) => (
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

          {/* عناصر التحكم */}
          <div className="flex items-center gap-2">
            <LanguageToggle
              mode="nav"
              className="text-[var(--foreground)] dark:text-white border border-[var(--border)] dark:border-white/15 bg-[var(--muted)]/50 dark:bg-white/10"
            />

            <a
              href="/evaluate"
              className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-sm font-bold bg-[var(--brand-primary)] text-[var(--brand-dark)] hover:bg-[var(--brand-accent)] transition-colors shadow-[0_6px_20px_rgba(212,184,123,.25)]"
            >
              ابدأ التقييم
            </a>

            {/* زر القائمة في الموبايل */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] dark:border-white/15 text-[var(--foreground)] dark:text-white/90 hover:bg-[var(--muted)] dark:hover:bg-white/10 focus:outline-none"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="فتح القائمة"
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

        {/* قائمة الموبايل */}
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
              {SECTIONS.map((s) => (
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
                href="/reviews"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                آراء العملاء
              </Link>
              <Link
                href="/evaluate"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm text-[var(--foreground)] dark:text-white/90 border border-[var(--border)] dark:border-white/15 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                التقييم
              </Link>
              <a
                href="#final-cta"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2 bg-[var(--brand-primary)] text-[var(--brand-dark)] font-bold hover:bg-[var(--brand-accent)]"
              >
                ابدأ التقييم
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
