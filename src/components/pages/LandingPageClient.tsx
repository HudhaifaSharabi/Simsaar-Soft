"use client";

// import { useRef, useEffect } from "react";

// import Navbar from "@/components/Navbar";
// import LanguageToggle from "@/components/LanguageToggle";

// import HeroSection from "@/components/HeroSection";
// import ProblemSection from "@/components/ProblemSection";
// import GuideSection from "@/components/GuideSection";
// import PlanSection from "@/components/PlanSection";
// // import SuccessSection from "@/components/SuccessSection";
// import FinalCtaSection from "@/components/FinalCtaSection";
// import Footer from "@/components/Footer";
// import MethodSection from "@/components/MethodSection";
// import ExecutionSection from "@/components/ExecutionSection";
// import PhilosophySection from "@/components/PhilosophySection";

// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useLenis } from "lenis/react";

// gsap.registerPlugin(ScrollTrigger);

// const Page = () => {
//   const mainRef = useRef<HTMLDivElement>(null);

//   // أقسام الصفحة
//   const heroRef = useRef<HTMLDivElement>(null);
//   const problemRef = useRef<HTMLDivElement>(null);

//   // تراكب Guide + Plan
//   const slideInRef = useRef<HTMLDivElement>(null);
//   const guideLayerRef = useRef<HTMLDivElement>(null);
//   const planLayerRef = useRef<HTMLDivElement>(null);

//   const lenis = useLenis();

//   // إظهار/إخفاء النافبار أثناء التمرير
//   useEffect(() => {
//     const nav = document.querySelector(".site-nav") as HTMLElement | null;
//     if (!nav) return;

//     const show = () =>
//       gsap.to(nav, {
//         yPercent: 0,
//         autoAlpha: 1,
//         duration: 0.18,
//         ease: "power1.out",
//         overwrite: "auto",
//       });

//     const hide = () =>
//       gsap.to(nav, {
//         yPercent: -100,
//         autoAlpha: 0,
//         duration: 0.16,
//         ease: "power1.in",
//         overwrite: "auto",
//       });

//     let shown = false;
//     const onScroll = () => {
//       const y = window.scrollY || document.documentElement.scrollTop || 0;
//       const shouldShow = y > 60;
//       if (shouldShow !== shown) {
//         shown = shouldShow;
//         shouldShow ? show() : hide();
//       }
//     };

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // ربط Lenis بـ ScrollTrigger (مرة واحدة على مستوى الصفحة)
//   useEffect(() => {
//     if (!lenis) return;
//     lenis.on("scroll", ScrollTrigger.update);
//     gsap.ticker.add((t) => lenis.raf(t * 1000));
//     const r = setTimeout(() => ScrollTrigger.refresh(), 600);
//     return () => {
//       gsap.ticker.remove((t) => lenis.raf(t * 1000));
//       clearTimeout(r);
//     };
//   }, [lenis]);

//   useGSAP(
//     () => {
//       if (!heroRef.current || !slideInRef.current) return;

//       const reduceMotion =
//         typeof window !== "undefined" &&
//         window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
//       const isTouch = ScrollTrigger.isTouch === 1;

//       // نخزن التريغرز محليًا وننظفها عند التفكيك
//       const localTriggers: ScrollTrigger[] = [];

//       /* ===== HERO pin حتى بداية الـProblem ===== */
//       const heroST = ScrollTrigger.create({
//         trigger: ".hero-section",
//         start: "top top",
//         end: "bottom top",
//         pin: !reduceMotion,
//         pinSpacing: false,
//         anticipatePin: 0.5,
//       });
//       heroST.update();
//       localTriggers.push(heroST);

//       /* ===== GUIDE + PLAN overlay (ديسكتوب) ===== */
//       if (!isTouch && !reduceMotion) {
//         // تهيئة طبقات التراكب
//         gsap.set(guideLayerRef.current, {
//           position: "absolute",
//           inset: 0,
//           zIndex: 10,
//           autoAlpha: 0,
//           clipPath: "inset(8% 6% 8% 6% round 18px)",
//           filter: "blur(3px)",
//           willChange: "transform,opacity,clip-path,filter",
//         });
//         gsap.set(planLayerRef.current, {
//           position: "absolute",
//           inset: 0,
//           zIndex: 20,
//           autoAlpha: 0,
//           scale: 0.985,
//           clipPath: "inset(0% 2% 0% 2% round 18px)",
//           filter: "blur(2px)",
//           willChange: "transform,opacity,clip-path,filter",
//         });

//         const planRoot = planLayerRef.current?.querySelector(
//           ".plan-section"
//         ) as HTMLElement | null;
//         const bar = planRoot?.querySelector(
//           ".plan-progress-bar"
//         ) as HTMLElement | null;
//         const steps = planRoot
//           ? (Array.from(
//               planRoot.querySelectorAll<HTMLElement>(".plan-step")
//             ) as HTMLElement[])
//           : [];

//         if (steps.length) {
//           gsap.set(steps, {
//             autoAlpha: 0,
//             y: 12,
//             willChange: "transform,opacity",
//           });
//         }
//         if (bar) gsap.set(bar, { width: "0%" });

//         const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

//         tl.to(guideLayerRef.current, {
//           autoAlpha: 1,
//           clipPath: "inset(0% 0% 0% 0% round 18px)",
//           filter: "blur(0px)",
//           duration: 0.9,
//         })
//           .to(
//             planLayerRef.current,
//             { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.7 },
//             "-=0.35"
//           )
//           .to(
//             bar,
//             { width: "33%", duration: 0.35, ease: "power2.out" },
//             "-=0.15"
//           )
//           .to(
//             steps[0],
//             { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
//             "<"
//           )
//           .to(
//             bar,
//             { width: "66%", duration: 0.35, ease: "power2.out" },
//             "+=0.15"
//           )
//           .to(
//             steps[1],
//             { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
//             "<"
//           )
//           .to(
//             bar,
//             { width: "100%", duration: 0.35, ease: "power2.out" },
//             "+=0.15"
//           )
//           .to(
//             steps[2],
//             { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
//             "<"
//           );

//         const overlayST = ScrollTrigger.create({
//           animation: tl,
//           trigger: slideInRef.current!,
//           start: "top top",
//           end: "+=1100",
//           scrub: 0.55,
//           pin: true,
//           anticipatePin: 1,
//         });
//         localTriggers.push(overlayST);

//         // Parallax خفيف لخلفية الـHero
//         const heroBgEl = document.querySelector(".hero-bg");
//         const heroTrigger = document.querySelector(".hero-section");
//         if (heroBgEl && heroTrigger) {
//           const parallaxTween = gsap.to(heroBgEl, {
//             yPercent: -10,
//             ease: "none",
//             scrollTrigger: {
//               trigger: heroTrigger,
//               start: "top top",
//               end: "bottom top",
//               scrub: 0.6,
//             },
//           });
//           const st = (parallaxTween as any)?.scrollTrigger as
//             | ScrollTrigger
//             | undefined;
//           if (st) localTriggers.push(st);
//         }
//       } else {
//         // موبايل/تقليل الحركة
//         gsap.set(slideInRef.current, { height: "auto" });

//         gsap.set(guideLayerRef.current, {
//           position: "relative",
//           inset: "auto",
//           zIndex: 1,
//           autoAlpha: 1,
//           clearProps: "clipPath,filter,willChange",
//           marginBottom: "1.5rem",
//         });
//         gsap.from(guideLayerRef.current, {
//           y: 20,
//           opacity: 0,
//           duration: 0.5,
//           ease: "power2.out",
//         });

//         gsap.set(planLayerRef.current, {
//           position: "relative",
//           inset: "auto",
//           zIndex: 1,
//           autoAlpha: 1,
//           clearProps: "clipPath,filter,willChange",
//         });
//         gsap.from(planLayerRef.current, {
//           y: 20,
//           opacity: 0,
//           duration: 0.5,
//           ease: "power2.out",
//           delay: 0.1,
//         });

//         const planRoot = planLayerRef.current?.querySelector(
//           ".plan-section"
//         ) as HTMLElement | null;
//         const bar = planRoot?.querySelector(
//           ".plan-progress-bar"
//         ) as HTMLElement | null;
//         const steps = planRoot
//           ? (Array.from(
//               planRoot.querySelectorAll<HTMLElement>(".plan-step")
//             ) as HTMLElement[])
//           : [];

//         if (steps.length && bar) {
//           const widthFor = (i: number) =>
//             `${Math.min(((i + 1) / steps.length) * 100, 100)}%`;
//           gsap.set(bar, { width: "0%" });
//           steps.forEach((el, i) => {
//             gsap.set(el, { autoAlpha: 0, y: 12 });
//             const stepTween = gsap.to(el, {
//               autoAlpha: 1,
//               y: 0,
//               duration: 0.45,
//               ease: "power2.out",
//               scrollTrigger: {
//                 trigger: el,
//                 start: "top 85%",
//                 toggleActions: "play none none reverse",
//               },
//             });
//             const st1 = (stepTween as any)?.scrollTrigger as
//               | ScrollTrigger
//               | undefined;
//             if (st1) localTriggers.push(st1);

//             const st2 = ScrollTrigger.create({
//               trigger: el,
//               start: "top 85%",
//               onEnter: () =>
//                 gsap.to(bar, {
//                   width: widthFor(i),
//                   duration: 0.35,
//                   ease: "power2.out",
//                 }),
//               onLeaveBack: () =>
//                 gsap.to(bar, {
//                   width: i ? widthFor(i - 1) : "0%",
//                   duration: 0.3,
//                 }),
//             });
//             localTriggers.push(st2);
//           });
//         }
//       }

//       // تنظيف محلي لتريغرز هذه الدالة فقط
//       return () => {
//         localTriggers.forEach((t) => t.kill());
//       };
//     },
//     { scope: mainRef }
//   );

//   return (
//     <div ref={mainRef} className="min-h-screen">
//       {/* NAVBAR */}
//       <Navbar />

//       {/* HERO */}
//       <section ref={heroRef} className="hero-section" id="hero">
//         <HeroSection />
//       </section>

//       <PhilosophySection />

//       <Footer />
//     </div>
//   );
// };

// export default Page;

import { useRef } from "react";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

import dynamic from "next/dynamic";

const PhilosophySection = dynamic(() => import("@/components/PhilosophySection"));
const HowWeWorkSection = dynamic(() => import("@/components/HowWeWorkSection"));
const HomeFaqSection = dynamic(() => import("@/components/HomeFaqSection"));
const FinalCtaSection = dynamic(() => import("@/components/FinalCtaSection"));
const PartnersSection = dynamic(() => import("@/components/PartnersSection"));
const ExecutionCapabilitiesSection = dynamic(() => import("@/components/ExecutionCapabilitiesSection"));
const WhatWeDoSection = dynamic(() => import("@/components/WhatWeDoSection"));
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import type { Locale } from "@/lib/i18n";

type LandingPageClientProps = {
  locale: Locale;
};

gsap.registerPlugin(ScrollTrigger);

const LandingPageClient = ({ locale }: LandingPageClientProps) => {
  const problemRef = useRef<HTMLDivElement>(null);

  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const philoRef = useRef<HTMLDivElement>(null);

  const lenis = useLenis();

  // ربط Lenis بـ ScrollTrigger (حسب إعدادك القائم)
  useGSAP(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    const r = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      gsap.ticker.remove((t) => lenis.raf(t * 1000));
      clearTimeout(r);
    };
  }, [lenis]);

  useGSAP(
    () => {
      if (!heroRef.current) return; // أصلحنا الشرط حتى لا يوقف التريغرز مبكرًا :contentReference[oaicite:4]{index=4}

      // Pin للـHero أقصر + بدون شد مزعج
      ScrollTrigger.create({
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top+=10%",
        pin: true,
        pinSpacing: false,
        anticipatePin: 0.5,
      });

      // Crossfade: تخفيف خلفية الهيرو وإدخال قسم الفلسفة بسلاسة
      const heroEl = document.querySelector(
        ".hero-section"
      ) as HTMLElement | null;

      const philo = philoRef.current;

      if (heroEl && philo) {
        gsap.set(philo, { autoAlpha: 0, y: 20 });
        ScrollTrigger.create({
          trigger: philo,
          start: "top 85%",
          end: "top 55%",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            // gsap.to(heroEl, { autoAlpha: 1 - p, duration: 0.001 });
            gsap.to(philo, { autoAlpha: p, y: 20 - 20 * p, duration: 0.001 });
          },
        });
      }

      ScrollTrigger.refresh();
    },
    { scope: mainRef }
  );

  return (
    <div ref={mainRef} className="min-h-screen relative" data-locale={locale}>
      <Navbar />

      {/* HERO */}
      <section ref={heroRef} className="hero-section" id="hero">
        <HeroSection />
      </section>

      <section id="what-we-do">
        <WhatWeDoSection />
      </section>

      {/* <section id="services-preview">
        <HomeServicesPreview />
      </section> */}

      {/* PHILOSOPHY */}
      <section ref={philoRef} id="philosophy">
        <PhilosophySection
        // شغّل morph لاحقًا إن رغبت:
        />
      </section>
      <div ref={problemRef} className="problemSection " id="how-we-work">
        <HowWeWorkSection />
      </div>
      <section id="partners">
        <PartnersSection />
      </section>
      <section id="execution-capabilities">
        <ExecutionCapabilitiesSection />
      </section>

      <section id="home-faq">
        <HomeFaqSection />
      </section>

      <section id="final-cta">
        <FinalCtaSection />
      </section>
      <Footer />
    </div>
  );
};

export default LandingPageClient;
