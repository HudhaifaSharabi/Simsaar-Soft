// "use client";

// import { useEffect, useRef } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { useLenis } from "lenis/react";

// import { useLanguage } from "@/contexts/LanguageContext";

// gsap.registerPlugin(ScrollTrigger, useGSAP);
// ScrollTrigger.defaults({ markers: false });

// const LOCAL_COPY = {
//   ar: {
//     title: "كيف نعمل",
//     subtitle:
//       "نبدأ بالوضوح: كل أسبوع نربط التقنية والعمليات والتسويق في مسار واحد يقاس لحظيًا.",
//     problems: [
//       {
//         title: "لوحة تشغيل واحدة للجميع",
//         description:
//           "نثبت لوحة تشغيل تجعل القيادة والتنفيذ يعملان على نفس الأرقام في اللحظة نفسها.",
//         image: "/time.png",
//       },
//       {
//         title: "مؤشرات متوازنة أسبوعيًا",
//         description:
//           "نعيد تعريف مؤشرات الأداء حول مؤشر موحد، ثم نضبط الطقوس والاجتماعات الأسبوعية حوله.",
//         image: "/mony.png",
//       },
//       {
//         title: "إزالة الاختناقات قبل النمو",
//         description:
//           "نزيل العوائق عبر أتمتة العمليات وتنظيف الـCRM وتمكين الفريق قبل زيادة أي إنفاق تسويقي.",
//         image: "/good.png",
//       },
//       {
//         title: "قرارات مبنية على الإشارة",
//         description:
//           "نحوّل الجداول المتفرقة إلى تدفقات بيانات مباشرة، حتى يعتمد القرار على إشارة موثوقة وليست حدسًا.",
//         image: "/good.png",
//       },
//     ],
//   },
//   en: {
//     title: "How we operate",
//     subtitle:
//       "Clarity first—each sprint blends ops, tech, and marketing into one measurable rhythm.",
//     problems: [
//       {
//         title: "One operating dashboard",
//         description:
//           "We install a shared view so leadership and execution teams read the same numbers in real time.",
//         image: "/time.png",
//       },
//       {
//         title: "Aligned weekly KPIs",
//         description:
//           "We reframe metrics around a single north-star and design weekly rituals that reinforce it.",
//         image: "/mony.png",
//       },
//       {
//         title: "Remove bottlenecks before scaling",
//         description:
//           "We automate workflows, clean the CRM, and enable teams before we increase any acquisition budget.",
//         image: "/good.png",
//       },
//       {
//         title: "Signals, not guesses",
//         description:
//           "We turn scattered spreadsheets into living pipelines so every decision is triggered by a reliable signal.",
//         image: "/good.png",
//       },
//     ],
//   },
// } as const;

// export default function HowWeWorkSection() {
//   const container = useRef<HTMLDivElement>(null);
//   const { language } = useLanguage();
//   const isAr = language === "ar";
//   const t = LOCAL_COPY[isAr ? "ar" : "en"];
//   const lenis = useLenis();

//   const problems = t.problems;

//   useEffect(() => {
//     if (!lenis) return;
//     lenis.on("scroll", ScrollTrigger.update);
//     gsap.ticker.add((time) => lenis.raf(time * 1000));
//     return () => {
//       gsap.ticker.remove((time) => lenis.raf(time * 1000));
//     };
//   }, [lenis]);

//   useGSAP(
//     () => {
//       if (!container.current) return;
//       ScrollTrigger.getAll().forEach((st) => st.kill());

//       const cards = container.current.querySelectorAll(".card");
//       const images = container.current.querySelectorAll<HTMLImageElement>(".card img");
//       const total = cards.length;
//       if (!total) return;

//       gsap.set(cards[0], { y: "0%", scale: 1, rotation: 0 });
//       if (images[0]) gsap.set(images[0], { scale: 1 });
//       for (let i = 1; i < total; i++) {
//         gsap.set(cards[i], { y: "180%", scale: 1, rotation: 0 });
//         if (images[i]) gsap.set(images[i], { scale: 1 });
//       }

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: "#stack-section",
//           start: "top top",
//           end: `+=${window.innerHeight * total - 500}px`,
//           pin: true,
//           scrub: 0.5,
//         },
//       });

//       for (let i = 0; i < total - 1; i++) {
//         const scaleValue = 0.92 + i * 0.02;
//         tl.to(
//           cards[i],
//           { transformOrigin: "top center", scale: scaleValue, duration: 1, ease: "none" },
//           i
//         );
//         if (images[i]) {
//           tl.to(images[i], { scale: 1.25, duration: 1, ease: "none" }, i);
//         }
//         tl.to(cards[i + 1], { y: `${(i + 1) * 20}px`, duration: 1, ease: "none" }, i);
//       }

//       setTimeout(() => ScrollTrigger.refresh(), 50);
//       return () => {
//         tl.kill();
//         ScrollTrigger.getAll().forEach((st) => st.kill());
//       };
//     },
//     { scope: container, dependencies: [language] }
//   );

//   const sidePadTitle = isAr ? "md:pl-10 text-right" : "md:pr-10 text-left";

//   return (
//     <section
//       ref={container}
//       dir={isAr ? "rtl" : "ltr"}
//       className="relative min-h-screen rounded-[48px] bg-[var(--background)] px-5 py-20 transition-colors duration-300"
//     >
//       <div className="mx-auto w-full px-1">
//         <div className="mx-auto mb-16 w-full max-w-4xl text-center">
//           <h2 className="font-heading mb-6 text-4xl font-bold text-white md:text-5xl">
//             {t.title}
//           </h2>
//           <p className="mx-auto max-w-2xl text-xl text-white/75">{t.subtitle}</p>
//         </div>

//         <div
//           id="stack-section"
//           className="flex min-h-screen w-full items-center justify-center rounded-3xl bg-transparent p-4 pt-12"
//         >
//           <div className="cards-container relative h-full w-full rounded-4xl">
//             {problems.slice(0, 3).map((item, idx) => (
//               <div
//                 key={item.title}
//                 className="card absolute flex h-[90vh] w-full flex-col items-center justify-center rounded-[48px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-colors duration-300 md:flex-row md:px-20"
//               >
//                 <div className={`mb-8 w-full md:mb-0 md:w-1/2 ${sidePadTitle}`}>
//                   <h3 className="mb-6 text-3xl font-bold leading-tight text-white md:text-6xl">
//                     {item.title}
//                   </h3>
//                   <p className="mx-auto mb-6 max-w-lg text-base leading-relaxed text-white/75 md:mx-0 md:text-xl">
//                     {item.description}
//                   </p>
//                 </div>
//                 <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 shadow-lg transition-colors duration-300 md:h-[520px] md:w-[520px]">
//                   <Image
//                     src={item.image}
//                     alt={item.title}
//                     fill
//                     className="object-contain"
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

// ( ... Ø§ÙØ§Ø³ØªÙØ±Ø§Ø¯Ø§Øª ... )
import { useLenis } from "lenis/react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.defaults({ markers: false });

// const LOCAL_COPY = {
//   ar: {
//     title: "كيف نعمل",
//     subtitle:
//       "أسلوبٌ واحد يرفع مستوى ما نعمل عليه—سواء كان تسويقًا، محتوى، إنتاجًا، أو حضورًا رقميًا—ويقدَّم باسم الجهة بأسلوب متقن وواضح.",
//     problems: [
//       {
//         title: "اتجاه واضح قبل التنفيذ",
//         description:
//           "نبدأ بضبط الاتجاه: ماذا نرفع؟ ولماذا؟ وما النتيجة المتوقعة؟ خطة مختصرة، مفهوم واحد، ورسالة ثابتة تسبق أي خطوة تنفيذية.",
//       },
//       {
//         title: "تنفيذ يظهر كأنه من داخل الجهة",
//         description:
//           "ننتج الإعلانات، المقاطع، الصفحات، والمحتوى بأسلوب منسجم مع هوية الجهة… تنفيذ كامل يعمل باسم العميل دون أي ظهور لفريق سمسار.",
//       },
//       {
//         title: "معالجة الفوضى… ورفع المستوى",
//         description:
//           "نرتّب الملفات، الهويات، الحملات، التسميات، والجداول. نُصلح قبل أن نُنفّذ، ونُتقن قبل أن نُسرّع. هذا ما يجعل المخرجات ترتفع بمستوى يفوق المتوقع.",
//       },
//       {
//         title: "تطوير مستمر—not أداء لحظة",
//         description:
//           "نراقب النتيجة أسبوعيًا، نعدّل، نُحسّن، ونبني أسلوبًا مستقرًا يجعل العمل يرتفع باستمرار بدل أن يتذبذب مع كل حملة جديدة.",
//       },
//     ],
//   },
//   en: {
//     title: "How we work",
//     subtitle:
//       "One methodology that elevates whatever you assign to us—marketing, content, production, or digital presence—delivered fully under your brand.",
//     problems: [
//       {
//         title: "Direction before execution",
//         description:
//           "We begin by defining what must be elevated, why it matters, and what outcome is expected. One message, one plan, one clear direction.",
//       },
//       {
//         title: "Execution that looks internal, not outsourced",
//         description:
//           "We produce ads, videos, pages, and content in a way that blends naturally with your brand—full delivery with zero visible footprint from our team.",
//       },
//       {
//         title: "Fix the chaos… then elevate",
//         description:
//           "We organize assets, naming, files, campaigns, and workflows. We fix before we build—and polish before we scale—so the output rises far above market level.",
//       },
//       {
//         title: "Continuous elevation—not one-time performance",
//         description:
//           "We track progress weekly, refine, improve, and stabilize the system so results rise consistently instead of spiking randomly.",
//       },
//     ],
//   },
// } as const;

const LOCAL_COPY = {
  ar: {
    title: "كيف نعمل",
    subtitle:
      "أسلوب عمل ثابت يُترجم توجيهك إلى تنفيذ متقن—ويُسلَّم بالكامل باسم الجهة",
    problems: [
      {
        title: "١) ضبط الاتجاه",
        description:
          "نستلم ما تريد تنفيذه بوضوح: الهدف، الرسالة، والأسلوب المطلوب. اتجاه واحد يسبق أي تنفيذ",
      },
      {
        title: "٢) إنتاج منضبط",
        description:
          "تنفيذ متقن ومتناسق، ينفَّذ بمعايير ثابتة ويُبنى ليعكس الصورة التي تريد الظهور بها",
      },
      {
        title: "٣) تسليم باسم الجهة",
        description:
          "مخرجات نهائية جاهزة للاستخدام—تحت اسمك وبأسلوب يشبه هويتك، دون أي ظهور لفريق سمسار",
      },
    ],
  },
  en: {
    title: "How we work",
    subtitle:
      "A disciplined workflow that turns your direction into polished execution—delivered fully under your brand",
    problems: [
      {
        title: "1) Clear direction",
        description:
          "We start by aligning on what needs execution: the goal, the message, and the style. One direction before any action",
      },
      {
        title: "2) Disciplined production",
        description:
          "Consistent, precise execution built to reflect the image you want the world to see",
      },
      {
        title: "3) Delivery under your brand",
        description:
          "Final, ready-to-use output—delivered fully under your name, with zero visible footprint from our team",
      },
    ],
  },
} as const;

const HowWeWorkSection = () => {
  const container = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const isAr = language === "ar";
  const t = LOCAL_COPY[isAr ? "ar" : "en"];
  const lenis = useLenis();

  const problems = t.problems.map((p) => ({
    title: p.title,
    description: p.description,
  }));

  // ( ... ÙÙØ¯ GSAP Ù useEffect Ø§ÙØ®Ø§Øµ Ø¨Ø§ÙØ£ÙÙÙÙØ´Ù ... )
  // ( ... ÙØ¨ÙÙ ÙÙØ§ ÙÙ ... )
  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, [lenis]);

  useGSAP(
    () => {
      if (!container.current) return;
      ScrollTrigger.getAll().forEach((st) => st.kill());
      const Cards = container.current.querySelectorAll(".card");
      const images =
        container.current.querySelectorAll<HTMLImageElement>(".card img");
      const totalCards = Cards.length;
      if (totalCards === 0) return;
      gsap.set(Cards[0], { y: "0%", scale: 1, rotation: 0 });
      if (images[0]) gsap.set(images[0], { scale: 1 });
      for (let i = 1; i < totalCards; i++) {
        gsap.set(Cards[i], { y: "180%", scale: 1, rotation: 0 });
        if (images[i]) gsap.set(images[i], { scale: 1 });
      }
      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#stack-section",
          start: "top 5%",
          end: `+=${window.innerHeight * totalCards - 500}px`,
          pin: true,
          scrub: 0.5,
        },
      });
      for (let i = 0; i < totalCards - 1; i++) {
        const scaleValue = 0.92 + i * 0.02;
        scrollTimeline.to(
          Cards[i],
          {
            transformOrigin: "top center",
            scale: scaleValue,
            duration: 1,
            ease: "none",
          },
          i
        );
        if (images[i]) {
          scrollTimeline.to(
            images[i],
            { scale: 1.25, duration: 1, ease: "none" },
            i
          );
        }
        scrollTimeline.to(
          Cards[i + 1],
          { y: `${(i + 1) * 20}px`, duration: 1, ease: "none" },
          i
        );
      }
      setTimeout(() => ScrollTrigger.refresh(), 50);
      return () => {
        scrollTimeline.kill();
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    },
    { scope: container, dependencies: [language] }
  );

  const sidePadTitle = isAr ? "md:pl-10 text-right" : "md:pr-10 text-left";

  return (
    <>
      {/* --- 1. Ø¥Ø¶Ø§ÙØ© ÙØªØºÙØ±Ø§Øª dark: ÙÙØ®ÙÙÙØ© ÙØ§ÙÙØµÙØµ --- */}
      <section
        ref={container}
        dir={isAr ? "rtl" : "ltr"}
        // Ø§Ø³ØªØ®Ø¯Ø§Ù… --muted Ù„Ù„ÙˆØ¶Ø¹ Ø§Ù„Ù Ø§ØªØ­ØŒ Ùˆ --background Ù„Ù„ÙˆØ¶Ø¹ Ø§Ù„ØºØ§Ù…Ù‚
        className="relative min-h-screen py-20 bg-[var(--muted)] dark:bg-[var(--background)] rounded-[48px] px-5 transition-colors duration-300"
      >
        <div className="mx-auto px-1">
          <div className="max-w-4xl mx-auto w-full text-center mb-16">
            {/* Ø§Ø³ØªØ®Ø¯Ø§Ù… Ø£Ù„ÙˆØ§Ù† Ø§Ù„Ù†Øµ Ø§Ù„Ù…ØªÙƒÙŠÙ Ø© */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-[var(--foreground)] dark:text-white">
              {t.title}
            </h2>
            <p className="text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/80 max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div
            id="stack-section"
            className="flex min-h-screen w-full items-center justify-center bg-transparent rounded-3xl pt-12 p-4"
          >
            <div className="cards-container relative w-full h-full rounded-4xl">
              {/* Card 1 */}
              <div
                className="card absolute w-full min-h-[78vh] md:h-[90vh] flex flex-col md:flex-row items-center justify-center gap-4 p-4 md:gap-8 md:p-12 rounded-[28px] md:rounded-[48px] 
  /* 🔥 الخلفية الذهبية */
  bg-[radial-gradient(circle_at_40%_30%,#443c1e_0%,#141a11_40%,#0d0f0d_80%,#000000_100%)]

  /* 🔥 وهج ذهبي إضافي (subtle glow) */
  before:content-[''] before:absolute before:inset-0
  before:bg-[radial-gradient(circle_at_70%_80%,#bea56822_0%,transparent_60%)]
  before:pointer-events-none before:rounded-inherit transition-colors duration-300"
              >
                <div className={`w-full md:w-1/2 ${sidePadTitle} mb-4 md:mb-0`}>
                  <h3 
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d4b87b] to-[#b89458] leading-tight mb-4 md:mb-6 pb-2"
                    style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}
                  >
                    {problems[0]?.title}
                  </h3>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#f0f0f0]/90 max-w-xl leading-relaxed mx-auto md:mx-0">
                    {problems[0]?.description}
                  </p>
                </div>

                <div className="relative w-48 h-48 md:w-[420px] md:h-[420px] bg-[#FFE96B] dark:bg-black/20 dark:ring-1 dark:ring-[var(--brand-accent)]/30 rounded-full shadow-lg flex items-center justify-center shrink-0">
                  <Image
                    src="/time.png"
                    alt={isAr ? "صورة توضيحية للوقت" : "Time illustration"}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card 2 */}
              <div
                className="card absolute w-full min-h-[78vh] md:h-[90vh] flex flex-col md:flex-row items-center justify-center gap-4 p-4 md:gap-8 md:p-12 rounded-[28px] md:rounded-[48px] 
  /* 🔥 الخلفية الذهبية */
  bg-[radial-gradient(circle_at_40%_30%,#443c1e_0%,#141a11_40%,#0d0f0d_80%,#000000_100%)]

  /* 🔥 وهج ذهبي إضافي (subtle glow) */
  before:content-[''] before:absolute before:inset-0
  before:bg-[radial-gradient(circle_at_70%_80%,#bea56822_0%,transparent_60%)]
  before:pointer-events-none before:rounded-inherit transition-colors duration-300"
              >
                <div className={`w-full md:w-1/2 ${sidePadTitle} mb-4 md:mb-0`}>
                  <h3 
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d4b87b] to-[#b89458] leading-tight mb-4 md:mb-6 pb-2"
                    style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}
                  >
                    {problems[1]?.title}
                  </h3>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#f0f0f0]/90 max-w-xl leading-relaxed mx-auto md:mx-0">
                    {problems[1]?.description}
                  </p>
                </div>

                <div className="relative  w-48 h-48   md:w-[420px] md:h-[420px] bg-[#ff9376] dark:bg-black/20 dark:ring-1 dark:ring-[var(--brand-accent)]/30 rounded-full shadow-lg flex items-center justify-center shrink-0">
                  <Image
                    src="/inside.png"
                    alt={
                      isAr
                        ? "صورة توضيحية للتنفيذ الداخلي"
                        : "Execution illustration"
                    }
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card 3 */}
              <div
                className="card absolute w-full min-h-[78vh] md:h-[90vh] flex flex-col md:flex-row items-center justify-center gap-4 p-4 md:gap-8 md:p-12 rounded-[28px] md:rounded-[48px] 
  /* 🔥 الخلفية الذهبية */
  bg-[radial-gradient(circle_at_40%_30%,#443c1e_0%,#141a11_40%,#0d0f0d_80%,#000000_100%)]

  /* 🔥 وهج ذهبي إضافي (subtle glow) */
  before:content-[''] before:absolute before:inset-0
  before:bg-[radial-gradient(circle_at_70%_80%,#bea56822_0%,transparent_60%)]
  before:pointer-events-none before:rounded-inherit transition-colors duration-300"
              >
                <div className={`w-full md:w-1/2 ${sidePadTitle} mb-4 md:mb-0`}>
                  <h3 
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#d4b87b] to-[#b89458] leading-tight mb-4 md:mb-6 pb-2"
                    style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}
                  >
                    {problems[2]?.title}
                  </h3>
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-[#f0f0f0]/90 max-w-xl leading-relaxed mx-auto md:mx-0">
                    {problems[2]?.description}
                  </p>
                </div>

                <div className="relative w-48 h-48 md:w-[420px] md:h-[420px] bg-[#FF6B6B] dark:bg-black/20 dark:ring-1 dark:ring-[var(--brand-accent)]/30 rounded-full shadow-lg flex items-center justify-center shrink-0">
                  <Image
                    src="/good.png"
                    alt={isAr ? "صورة توضيحية للجودة" : "Quality illustration"}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowWeWorkSection;
