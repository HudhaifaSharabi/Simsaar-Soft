// "use client";

// import { useEffect, useMemo, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// gsap.registerPlugin(ScrollTrigger);

// type Props = {
//   title?: string;
//   body?: string;
//   ctaLabel?: string;
//   ctaTargetId?: string;
//   enableMorphScrub?: boolean;
// };

// export default function PhilosophySection({
//   // نؤمن أن النمو لا يُصنع بالكثرة، بل بالتركيز.

//   // نحلل، نخطط، وننفّذ بعمق.
//   // لأن الشراكة الحقيقية تبدأ من الفهم… لا من الحماس.

//   title = "كَثرة الحملات لا تصنع النمو… التركيز يفعل.",
//   body = "نؤمن أن النمو لا يأتي من التحركات الكثيرة بل من نظام واحد يربط التقنية بالقرار والتسويق. لذلك نحلّل قبل أن نتحرك، ونراجع قبل أن نكرر — نمو يُدار بالعقل لا بالعشوائية.",
//   ctaLabel = "اكتشف كيف نحوِّل الفوضى إلى نمو منظّم ↓",
//   ctaTargetId = "plan",
//   enableMorphScrub = true,
// }: Props) {
//   const rootRef = useRef<HTMLDivElement | null>(null);
//   const chaosCanvasRef = useRef<HTMLCanvasElement | null>(null);
//   const morphCanvasRef = useRef<HTMLCanvasElement | null>(null);
//   const growthWrapRef = useRef<HTMLDivElement | null>(null);

//   const rafRef = useRef<number | null>(null);
//   const triggersRef = useRef<ScrollTrigger[]>([]);

//   const words = useMemo(() => title.split(/\s+/).filter(Boolean), [title]);

//   useEffect(() => {
//     const section = rootRef.current!;
//     const chaos = chaosCanvasRef.current!;
//     if (!section || !chaos) return;

//     const prefersReduce =
//       typeof window !== "undefined" &&
//       window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
//     const isTouch =
//       typeof window !== "undefined" &&
//       window.matchMedia?.("(pointer: coarse)")?.matches;

//     /* ---------- Chaos background (grid + points) ---------- */
//     const ctx = chaos.getContext("2d");
//     if (!ctx) return;
//     let dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
//     let W = 0,
//       H = 0;

//     const resizeChaos = () => {
//       dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
//       const rw = chaos.clientWidth;
//       const rh = chaos.clientHeight;
//       chaos.width = Math.floor(rw * dpr);
//       chaos.height = Math.floor(rh * dpr);
//       W = rw;
//       H = rh;
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//     };
//     resizeChaos();
//     window.addEventListener("resize", resizeChaos);

//     const COUNT = 140;
//     const pts: {
//       x: number;
//       y: number;
//       vx: number;
//       vy: number;
//       n?: number;
//     }[] = Array.from({ length: COUNT }, () => ({
//       x: Math.random() * W,
//       y: Math.random() * H,
//       vx: (Math.random() - 0.5) * 0.25,
//       vy: -0.05 - Math.random() * 0.25,
//       n: Math.floor(10 + Math.random() * 90),
//     }));

//     const gridTargets = () => {
//       const cols = 10,
//         rows = 6;
//       const gx = W / (cols + 1);
//       const gy = H / (rows + 1);
//       const arr: { x: number; y: number }[] = [];
//       for (let r = 1; r <= rows; r++) {
//         for (let c = 1; c <= cols; c++) arr.push({ x: gx * c, y: gy * r });
//       }
//       return arr;
//     };
//     const targets = gridTargets();

//     const drawChaos = () => {
//       ctx.clearRect(0, 0, W, H);

//       // subtle grid
//       ctx.globalAlpha = 0.06;
//       ctx.beginPath();
//       for (let x = 0; x < W; x += 56) {
//         ctx.moveTo(x, 0);
//         ctx.lineTo(x, H);
//       }
//       for (let y = 0; y < H; y += 56) {
//         ctx.moveTo(0, y);
//         ctx.lineTo(W, y);
//       }
//       ctx.strokeStyle = "#000";
//       ctx.stroke();

//       // order factor from ScrollTrigger
//       const order = ScrollTrigger.getById("philo-order")?.progress ?? 0;

//       pts.forEach((p, i) => {
//         const t = targets[i % targets.length];
//         const k = order;
//         p.x += p.vx * (1 - k) + (t.x - p.x) * 0.05 * k;
//         p.y += p.vy * (1 - k) + (t.y - p.y) * 0.05 * k;

//         if (p.y < -20) p.y = H + 20;
//         if (p.x < -20) p.x = W + 20;
//         if (p.x > W + 20) p.x = -20;

//         ctx.globalAlpha = 0.08;
//         ctx.fillStyle = "#fff";
//         ctx.font = "11px ui-monospace, monospace";
//         ctx.fillText(String(p.n), p.x, p.y);

//         ctx.globalAlpha = 0.045;
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
//         ctx.fill();
//       });

//       rafRef.current = requestAnimationFrame(drawChaos);
//     };

//     if (!prefersReduce) rafRef.current = requestAnimationFrame(drawChaos);

//     /* ---------- Content reveal & philo-order ---------- */
//     const content = section.querySelector(
//       ".philo-content"
//     ) as HTMLElement | null;
//     if (content) {
//       const contentTween = gsap.fromTo(
//         content,
//         { autoAlpha: 0, y: 18, scale: 0.995 },
//         {
//           autoAlpha: 1,
//           y: 0,
//           scale: 1,
//           duration: 0.8,
//           ease: "power3.out",
//           scrollTrigger: { trigger: section, start: "top 75%" },
//         }
//       );
//       triggersRef.current.push(contentTween.scrollTrigger!);
//     }

//     const spans = section.querySelectorAll(".philo-word");
//     gsap.set(spans, { autoAlpha: 0, y: 10 });
//     const wordsTween = gsap.to(spans, {
//       autoAlpha: 1,
//       y: 0,
//       duration: 0.6,
//       ease: "power3.out",
//       stagger: 0.05,
//       scrollTrigger: { trigger: section, start: "top 74%" },
//     });
//     triggersRef.current.push(wordsTween.scrollTrigger!);
//     const stOrder = ScrollTrigger.create({
//       id: "philo-order",
//       trigger: section,
//       start: "top bottom",
//       end: "bottom top",
//       scrub: 0.6,
//     });
//     triggersRef.current.push(stOrder);

//     /* ---------- Growth line + moving arrow ---------- */
//     const path = section.querySelector("#growth-line") as SVGPathElement | null;
//     const arrow = section.querySelector(
//       "#growth-arrow"
//     ) as SVGCircleElement | null;
//     if (path && arrow) {
//       const length = path.getTotalLength();
//       gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

//       const stLine = gsap.to(path, {
//         strokeDashoffset: 0,
//         ease: "power1.out",
//         scrollTrigger: {
//           trigger: growthWrapRef.current!,
//           start: "top 85%",
//           end: "bottom 40%",
//           scrub: 0.55,
//           onUpdate: (self) => {
//             const p = Math.min(Math.max(self.progress, 0), 1);
//             const pt = path.getPointAtLength(length * p);
//             gsap.set(arrow, { attr: { cx: pt.x, cy: pt.y } });
//           },
//         },
//       });
//       triggersRef.current.push(stLine.scrollTrigger!);
//     }

//     /* ---------- Mouse spotlight (follows mouse) ---------- */
//     const spotlightEl = section.querySelector(
//       ".philo-spotlight"
//     ) as HTMLDivElement | null;
//     if (spotlightEl && !isTouch) {
//       const onMove = (e: MouseEvent) => {
//         const r = section.getBoundingClientRect();
//         const x = ((e.clientX - r.left) / r.width) * 100;
//         const y = ((e.clientY - r.top) / r.height) * 100;
//         spotlightEl.style.background = `radial-gradient(420px 420px at ${x}% ${y}%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 18%, rgba(0,0,0,0) 50%)`;
//       };
//       window.addEventListener("mousemove", onMove);
//       triggersRef.current.push(
//         ScrollTrigger.create({
//           trigger: section,
//           start: "top bottom",
//           end: "bottom top",
//           onKill: () => window.removeEventListener("mousemove", onMove),
//           onLeave: () => (spotlightEl.style.background = ""),
//         })
//       );
//     }

//     /* =========================
//        Morph "نمو" (scrub, reversible)
//        ========================= */
//     if (!prefersReduce && enableMorphScrub && morphCanvasRef.current) {
//       const mcvs = morphCanvasRef.current;
//       const mctx = mcvs.getContext("2d");
//       if (mctx) {
//         const dprM = Math.max(1, Math.floor(window.devicePixelRatio || 1));
//         const setupMorph = () => {
//           mcvs.width = Math.floor(mcvs.clientWidth * dprM);
//           mcvs.height = Math.floor(mcvs.clientHeight * dprM);
//           mctx.setTransform(dprM, 0, 0, dprM, 0, 0);
//         };
//         setupMorph();

//         const off = document.createElement("canvas");
//         const octx = off.getContext("2d")!;
//         off.width = 420;
//         off.height = 180;
//         octx.clearRect(0, 0, off.width, off.height);
//         octx.fillStyle = "#fff";
//         octx.font = "bold 120px Tajawal, sans-serif";
//         octx.textAlign = "center";
//         octx.textBaseline = "middle";
//         octx.fillText("نمو", off.width / 2, off.height / 2);
//         mctx.shadowColor = "rgba(255,255,255,0.5)";
//         mctx.shadowBlur = 3;
//         const img = octx.getImageData(0, 0, off.width, off.height).data;
//         const targetPts: { x: number; y: number }[] = [];
//         for (let y = 0; y < off.height; y += 2) {
//           for (let x = 0; x < off.width; x += 2) {
//             const a = img[(y * off.width + x) * 4 + 3];
//             if (a > 64) targetPts.push({ x, y }); // خفّض العتبة = نقاط أكثر
//           }
//         }
//         mctx.globalAlpha = 1.0; // وضوح كامل

//         const chaosPts = pts;
//         const sample = (arr: typeof targetPts, count: number) => {
//           const out: typeof targetPts = [];
//           const step = Math.max(1, Math.floor(arr.length / count));
//           for (let i = 0; i < arr.length && out.length < count; i += step)
//             out.push(arr[i]);
//           return out;
//         };

//         const subset = sample(targetPts, chaosPts.length);
//         const cx = (mcvs.clientWidth - off.width) / 2;
//         const cy = (mcvs.clientHeight - off.height) / 2;

//         const drawProgress = (p: number) => {
//           mctx.clearRect(0, 0, mcvs.clientWidth, mcvs.clientHeight);

//           // زيادة التوهج والوضوح
//           mctx.globalAlpha = 1;
//           mctx.shadowColor = "rgba(255,255,255,0.6)";
//           mctx.shadowBlur = 6;

//           for (let i = 0; i < chaosPts.length; i++) {
//             const p0 = chaosPts[i];
//             const tg = subset[i % subset.length];
//             const x = p0.x + (cx + tg.x - p0.x) * p;
//             const y = p0.y + (cy + tg.y - p0.y) * p;

//             // نقاط أكبر وأكثر كثافة
//             mctx.fillStyle = "#ffffff";
//             mctx.fillRect(x, y, 2.2, 2.2);
//           }

//           // عند الاكتمال، أضف تماسك للحروف
//           if (p > 0.95) {
//             mctx.globalAlpha = 1;
//             mctx.shadowBlur = 10;
//             mctx.fillStyle = "#ffffff";
//             mctx.font = "bold 130px Tajawal, sans-serif";
//             mctx.textAlign = "center";
//             mctx.textBaseline = "middle";
//             mctx.fillText("نمو", mcvs.clientWidth / 2, mcvs.clientHeight / 2);
//           }
//         };

//         // morph يظهر ويتفكك حسب التمرير (عكسي وطردي)
//         const stMorph = ScrollTrigger.create({
//           trigger: section,
//           start: "top 85%",
//           end: "bottom 70%", // يكتمل عند نهاية القسم
//           scrub: 0.5,
//           onUpdate: (self) => {
//             // هنا تحط الكود
//             const adjustedProgress = Math.min(self.progress * 1.4, 1);
//             if (adjustedProgress > 0.95) {
//               gsap.to(mcvs, { autoAlpha: 1, duration: 0.4 });
//             }
//             drawProgress(adjustedProgress);
//           },
//         });
//         // يخفي المورف بسلاسة عند مغادرة القسم
//         ScrollTrigger.create({
//           trigger: section,
//           start: "bottom center",
//           onEnterBack: () => gsap.to(mcvs, { autoAlpha: 1, duration: 0.4 }),
//           onLeave: () => gsap.to(mcvs, { autoAlpha: 0.3, duration: 0.6 }),
//         });

//         triggersRef.current.push(stMorph);
//       }
//     }

//     /* ---------- cleanup ---------- */
//     setTimeout(() => ScrollTrigger.refresh(), 0);

//     return () => {
//       window.removeEventListener("resize", resizeChaos);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);

//       triggersRef.current.forEach((t) => t?.kill());
//       triggersRef.current = [];
//     };
//   }, [enableMorphScrub]);

//   const scrollToTarget = () => {
//     const el = document.getElementById(ctaTargetId);
//     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <section
//       ref={rootRef}
//       className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b0b0b] via-[#111316] to-[#0b0b0b] rounded-tl-[48px] rounded-tr-[48px]"
//       aria-label="فلسفة التركيز"
//     >
//       {/* chaos canvas (background grid & points) */}
//       <canvas
//         ref={chaosCanvasRef}
//         className="absolute inset-0 w-full h-full z-0"
//       />

//       {/* subtle vignette layer */}
//       <div
//         className="absolute inset-0 pointer-events-none z-5"
//         style={{
//           background:
//             "radial-gradient(60% 60% at 50% 40%, rgba(255,255,255,0.02), rgba(0,0,0,0.35))",
//         }}
//       />

//       {/* spotlight (follows mouse) */}
//       <div
//         className="philo-spotlight absolute inset-0 z-6 pointer-events-none"
//         style={{
//           transition: "background 140ms linear",
//           background:
//             "radial-gradient(420px 420px at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 18%, transparent 50%)",
//         }}
//       />

//       {/* morph canvas on top */}
//       <canvas
//         ref={morphCanvasRef}
//         className="absolute inset-0 w-full h-full  pointer-events-none z-50"
//         style={{ opacity: 1 }}
//       />

//       {/* content */}
//       <div className="philo-content relative z-20 container mx-auto px-6 text-center py-28">
//         <h2
//           className="philo-title font-extrabold leading-[1.15] mx-auto"
//           style={{
//             fontSize: "clamp(1.8rem,3.6vw,3rem)",
//             maxWidth: "56rem",
//             lineHeight: 1.12,
//             WebkitTextStroke: "0px",
//           }}
//         >
//           {words.map((w, i) => (
//             <span
//               key={i}
//               className="philo-word inline-block mr-1"
//               style={{
//                 backgroundImage:
//                   "linear-gradient(90deg, #E6C57A 0%, #FFFFFF 45%, #D6B169 100%)",
//                 WebkitBackgroundClip: "text",
//                 backgroundClip: "text",
//                 color: "transparent",
//                 textShadow: "0 6px 28px rgba(0,0,0,0.45)",
//               }}
//             >
//               {w}
//             </span>
//           ))}
//         </h2>

//         {/* growth area panel (lighter) */}
//         <div
//           ref={growthWrapRef}
//           className="mx-auto mt-18 relative"
//           style={{
//             maxWidth: 760,
//             background:
//               "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
//             padding: "18px 22px",
//             borderRadius: 12,
//             backdropFilter: "blur(6px)",
//           }}
//         >
//           <svg
//             className="w-full h-[146px]"
//             viewBox="0 0 720 96"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <defs>
//               <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
//                 <stop offset="0%" stopColor="#E6C57A" />
//                 <stop offset="100%" stopColor="#ffffff" />
//               </linearGradient>
//             </defs>

//             {/* faint grid lines in the svg */}
//             <g opacity="0.12">
//               {Array.from({ length: 12 }).map((_, i) => (
//                 <line
//                   key={"v" + i}
//                   x1={(i + 1) * 60}
//                   y1="8"
//                   x2={(i + 1) * 60}
//                   y2="188"
//                   stroke="#fff"
//                 />
//               ))}
//               {Array.from({ length: 12 }).map((_, i) => (
//                 <line
//                   key={"h" + i}
//                   x1="16"
//                   y1={24 + i * 18}
//                   x2="704"
//                   y2={24 + i * 18}
//                   stroke="#fff"
//                 />
//               ))}
//             </g>

//             <path
//               id="growth-line"
//               d="M16,80 C120,70 140,68 180,60 C220,52 248,54 300,44 C360,32 420,52 468,40 C520,28 560,26 612,22 C660,18 688,20 704,16"
//               stroke="url(#g)"
//               strokeWidth="3"
//               fill="none"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />

//             <circle id="growth-arrow" r="5" fill="#E6C57A" />
//           </svg>
//         </div>

//         <p
//           className="mx-auto mt-6 text-white/85"
//           style={{ maxWidth: "64ch", fontSize: "clamp(.98rem,1.2vw,1.05rem)" }}
//         >
//           {body}
//         </p>

//         <div className="mt-8">
//           <button
//             onClick={scrollToTarget}
//             className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/6 px-6 py-3 text-white hover:bg-white/12 transition"
//           >
//             {ctaLabel}
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

type Props = {
  title?: string;
  body?: string;
  ctaLabel?: string;
  ctaTargetId?: string;
  enableMorphScrub?: boolean;
};

export default function PhilosophySection({
  title = "كَثرة الحملات لا تصنع النمو… التركيز يفعل.",
  body = "نؤمن أن النمو لا يأتي من التحركات الكثيرة بل من نظام واحد يربط التقنية بالقرار والتسويق. لذلك نحلّل قبل أن نتحرك، ونراجع قبل أن نكرر — نمو يُدار بالعقل لا بالعشوائية.",
  ctaLabel = "اكتشف كيف نحوِّل الفوضى إلى نمو منظّم ↓",
  ctaTargetId = "plan",
  enableMorphScrub = true,
}: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const chaosCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const morphCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const growthWrapRef = useRef<HTMLDivElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  const words = useMemo(() => title.split(/\s+/).filter(Boolean), [title]);

  useEffect(() => {
    const section = rootRef.current!;
    const chaos = chaosCanvasRef.current!;
    if (!section || !chaos) return;

    const prefersReduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: coarse)")?.matches;

    /* ---------- Chaos background (grid + points) ---------- */
    const ctx = chaos.getContext("2d");
    if (!ctx) return;
    let dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
    let W = 0,
      H = 0;

    const resizeChaos = () => {
      dpr = Math.max(1, Math.floor(window.devicePixelRatio || 1));
      const rw = chaos.clientWidth;
      const rh = chaos.clientHeight;
      chaos.width = Math.floor(rw * dpr);
      chaos.height = Math.floor(rh * dpr);
      W = rw;
      H = rh;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeChaos();
    window.addEventListener("resize", resizeChaos);

    const COUNT = 140;
    const pts: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      n?: number;
    }[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.05 - Math.random() * 0.25,
      n: Math.floor(10 + Math.random() * 90),
    }));

    const gridTargets = () => {
      const cols = 10,
        rows = 6;
      const gx = W / (cols + 1);
      const gy = H / (rows + 1);
      const arr: { x: number; y: number }[] = [];
      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) arr.push({ x: gx * c, y: gy * r });
      }
      return arr;
    };
    const targets = gridTargets();

    const drawChaos = () => {
      ctx.clearRect(0, 0, W, H);

      // --- إصلاح: استخدام لون متغيّر ---
      ctx.globalAlpha = 0.06;
      ctx.beginPath();
      for (let x = 0; x < W; x += 56) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
      }
      for (let y = 0; y < H; y += 56) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
      }
      // استخدام لون النص للشبكة
      ctx.strokeStyle =
        getComputedStyle(section).getPropertyValue("--foreground");
      ctx.stroke();

      const order = ScrollTrigger.getById("philo-order")?.progress ?? 0;

      pts.forEach((p, i) => {
        const t = targets[i % targets.length];
        const k = order;
        p.x += p.vx * (1 - k) + (t.x - p.x) * 0.05 * k;
        p.y += p.vy * (1 - k) + (t.y - p.y) * 0.05 * k;

        if (p.y < -20) p.y = H + 20;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;

        // --- إصلاح: استخدام لون متغيّر ---
        ctx.globalAlpha = 0.08;
        ctx.fillStyle =
          getComputedStyle(section).getPropertyValue("--foreground"); // استخدام لون النص
        ctx.font = "11px ui-monospace, monospace";
        ctx.fillText(String(p.n), p.x, p.y);

        ctx.globalAlpha = 0.045;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(drawChaos);
    };

    if (!prefersReduce) rafRef.current = requestAnimationFrame(drawChaos);

    const content = section.querySelector(
      ".philo-content"
    ) as HTMLElement | null;
    if (content) {
      const contentTween = gsap.fromTo(
        content,
        { autoAlpha: 0, y: 18, scale: 0.995 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%" },
        }
      );
      triggersRef.current.push(contentTween.scrollTrigger!);
    }

    const spans = section.querySelectorAll(".philo-word");
    gsap.set(spans, { autoAlpha: 0, y: 10 });
    const wordsTween = gsap.to(spans, {
      autoAlpha: 1,
      y: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.05,
      scrollTrigger: { trigger: section, start: "top 74%" },
    });
    triggersRef.current.push(wordsTween.scrollTrigger!);
    const stOrder = ScrollTrigger.create({
      id: "philo-order",
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.6,
    });
    triggersRef.current.push(stOrder);

    const path = section.querySelector("#growth-line") as SVGPathElement | null;
    const arrow = section.querySelector(
      "#growth-arrow"
    ) as SVGCircleElement | null;
    if (path && arrow) {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      const stLine = gsap.to(path, {
        strokeDashoffset: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: growthWrapRef.current!,
          start: "top 85%",
          end: "bottom 40%",
          scrub: 0.55,
          onUpdate: (self) => {
            const p = Math.min(Math.max(self.progress, 0), 1);
            const pt = path.getPointAtLength(length * p);
            gsap.set(arrow, { attr: { cx: pt.x, cy: pt.y } });
          },
        },
      });
      triggersRef.current.push(stLine.scrollTrigger!);
    }

    const spotlightEl = section.querySelector(
      ".philo-spotlight"
    ) as HTMLDivElement | null;
    if (spotlightEl && !isTouch) {
      const onMove = (e: MouseEvent) => {
        const r = section.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;

        // --- إصلاح: استخدام لون متغيّر ---
        const spotColor = document.documentElement.classList.contains("dark")
          ? "rgba(255,255,255,0.14)"
          : "rgba(0,0,0,0.08)";
        spotlightEl.style.background = `radial-gradient(420px 420px at ${x}% ${y}%, ${spotColor} 0%, rgba(0,0,0,0) 50%)`;
      };
      window.addEventListener("mousemove", onMove);
      triggersRef.current.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onKill: () => window.removeEventListener("mousemove", onMove),
        })
      );
    }

    if (!prefersReduce && enableMorphScrub && morphCanvasRef.current) {
      const mcvs = morphCanvasRef.current;
      const mctx = mcvs.getContext("2d");
      if (mctx) {
        const dprM = Math.max(1, Math.floor(window.devicePixelRatio || 1));
        const setupMorph = () => {
          mcvs.width = Math.floor(mcvs.clientWidth * dprM);
          mcvs.height = Math.floor(mcvs.clientHeight * dprM);
          mctx.setTransform(dprM, 0, 0, dprM, 0, 0);
        };
        setupMorph();

        const off = document.createElement("canvas");
        const octx = off.getContext("2d")!;
        off.width = 420;
        off.height = 180;
        octx.clearRect(0, 0, off.width, off.height);
        octx.fillStyle = "#fff"; // هذا يبقى أبيض لـ image data
        octx.font = "bold 120px Tajawal, sans-serif";
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillText("نمو", off.width / 2, off.height / 2);

        // --- إصلاح: استخدام لون متغيّر ---
        mctx.shadowColor = "var(--brand-primary)";
        mctx.shadowBlur = 3;
        const img = octx.getImageData(0, 0, off.width, off.height).data;
        const targetPts: { x: number; y: number }[] = [];
        for (let y = 0; y < off.height; y += 2) {
          for (let x = 0; x < off.width; x += 2) {
            const a = img[(y * off.width + x) * 4 + 3];
            if (a > 64) targetPts.push({ x, y });
          }
        }

        const chaosPts = pts;
        const sample = (arr: typeof targetPts, count: number) => {
          const out: typeof targetPts = [];
          const step = Math.max(1, Math.floor(arr.length / count));
          for (let i = 0; i < arr.length && out.length < count; i += step)
            out.push(arr[i]);
          return out;
        };

        const subset = sample(targetPts, chaosPts.length);
        const cx = (mcvs.clientWidth - off.width) / 2;
        const cy = (mcvs.clientHeight - off.height) / 2;

        const drawProgress = (p: number) => {
          mctx.clearRect(0, 0, mcvs.clientWidth, mcvs.clientHeight);

          // --- إصلاح: استخدام لون متغيّر ---
          mctx.globalAlpha = 1;
          mctx.shadowColor = "var(--brand-primary)";
          mctx.shadowBlur = 6;

          for (let i = 0; i < chaosPts.length; i++) {
            const p0 = chaosPts[i];
            const tg = subset[i % subset.length];
            const x = p0.x + (cx + tg.x - p0.x) * p;
            const y = p0.y + (cy + tg.y - p0.y) * p;

            mctx.fillStyle = "var(--brand-primary)"; // ذهبي
            mctx.fillRect(x, y, 2.2, 2.2);
          }

          if (p > 0.95) {
            mctx.globalAlpha = 1;
            mctx.shadowBlur = 10;
            mctx.fillStyle = "#d4b87b"; // ذهبي
            mctx.font = "bold 130px Tajawal, sans-serif";
            mctx.textAlign = "center";
            mctx.textBaseline = "middle";
            mctx.fillText("نمو", mcvs.clientWidth / 2, mcvs.clientHeight / 2);
          }
        };

        const stMorph = ScrollTrigger.create({
          trigger: section,
          start: "top 85%",
          end: "bottom 70%",
          scrub: 0.5,
          onUpdate: (self) => {
            const adjustedProgress = Math.min(self.progress * 1.4, 1);
            if (adjustedProgress > 0.95) {
              gsap.to(mcvs, { autoAlpha: 1, duration: 0.4 });
            }
            drawProgress(adjustedProgress);
          },
        });

        ScrollTrigger.create({
          trigger: section,
          start: "bottom center",
          onEnterBack: () => gsap.to(mcvs, { autoAlpha: 1, duration: 0.4 }),
          onLeave: () => gsap.to(mcvs, { autoAlpha: 0.3, duration: 0.6 }),
        });

        triggersRef.current.push(stMorph);
      }
    }

    /* ---------- cleanup ---------- */
    setTimeout(() => ScrollTrigger.refresh(), 0);

    return () => {
      window.removeEventListener("resize", resizeChaos);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      triggersRef.current.forEach((t) => t?.kill());
      triggersRef.current = [];
    };
  }, [enableMorphScrub]);

  const scrollToTarget = () => {
    const el = document.getElementById(ctaTargetId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={rootRef}
      // --- إصلاح: استخدام ألوان متغيرة ---
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden 
                 bg-[var(--background)] 
                 dark:bg-gradient-to-b dark:from-[#0b0b0b] dark:via-[#111316] dark:to-[#0b0b0b] 
                 rounded-tl-[48px] rounded-tr-[48px] transition-colors duration-300"
      aria-label="فلسفة التركيز"
    >
      {/* chaos canvas (background grid & points) */}
      <canvas
        ref={chaosCanvasRef}
        className="absolute inset-0 w-full h-full z-0"
      />

      {/* subtle vignette layer */}
      <div
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          // --- إصلاح: استخدام ألوان متغيرة ---
          background:
            "radial-gradient(60% 60% at 50% 40%, rgba(0,0,0,0.01), var(--background))",
        }}
      />

      {/* spotlight (follows mouse) */}
      <div
        className="philo-spotlight absolute inset-0 z-6 pointer-events-none"
        style={{
          transition: "background 140ms linear",
        }}
      />

      {/* morph canvas on top */}
      <canvas
        ref={morphCanvasRef}
        className="absolute inset-0 w-full h-full  pointer-events-none z-50"
        style={{ opacity: 1 }}
      />

      {/* content */}
      <div className="philo-content relative z-20 container mx-auto px-6 text-center py-28">
        <h2
          className="philo-title font-extrabold leading-[1.15] mx-auto"
          style={{
            fontSize: "clamp(1.8rem,3.6vw,3rem)",
            maxWidth: "56rem",
            lineHeight: 1.12,
            WebkitTextStroke: "0px",
          }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              className="philo-word inline-block mr-1"
              style={{
                // --- إصلاح: استخدام لون متغيّر (الذهبي يبدو جيداً في الوضعين) ---
                backgroundImage:
                  "linear-gradient(90deg, var(--brand-primary) 0%, #FFFFFF 45%, var(--brand-accent) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                textShadow: "0 6px 28px rgba(0,0,0,0.45)",
              }}
            >
              {w}
            </span>
          ))}
        </h2>

        {/* growth area panel (lighter) */}
        <div
          ref={growthWrapRef}
          className="mx-auto mt-18 relative"
          style={{
            maxWidth: 760,
            // --- إصلاح: استخدام لون متغيّر ---
            background: "var(--muted)",
            padding: "18px 22px",
            borderRadius: 12,
            backdropFilter: "blur(6px)",
          }}
        >
          <svg
            className="w-full h-[146px]"
            viewBox="0 0 720 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--brand-primary)" />
                <stop offset="100%" stopColor="var(--brand-accent)" />
              </linearGradient>
            </defs>
            {/* faint grid lines in the svg */}
            <g opacity="0.12">
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={"v" + i}
                  x1={(i + 1) * 60}
                  y1="8"
                  x2={(i + 1) * 60}
                  y2="188"
                  stroke="var(--border)" // --- إصلاح ---
                />
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={"h" + i}
                  x1="16"
                  y1={24 + i * 18}
                  x2="704"
                  y2={24 + i * 18}
                  stroke="var(--border)" // --- إصلاح ---
                />
              ))}
            </g>
            <path
              id="growth-line"
              d="M16,80 C120,70 140,68 180,60 C220,52 248,54 300,44 C360,32 420,52 468,40 C520,28 560,26 612,22 C660,18 688,20 704,16"
              stroke="url(#g)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle id="growth-arrow" r="5" fill="var(--brand-primary)" />{" "}
            {/* --- إصلاح --- */}
          </svg>
        </div>

        <p
          // --- إصلاح: استخدام لون متغيّر ---
          className="mx-auto mt-6 text-[var(--muted-foreground)] dark:text-white/85"
          style={{ maxWidth: "64ch", fontSize: "clamp(.98rem,1.2vw,1.05rem)" }}
        >
          {body}
        </p>

        <div className="mt-8">
          <button
            onClick={scrollToTarget}
            // --- إصلاح: استخدام لون متغيّر ---
            className="inline-flex items-center justify-center rounded-full 
                       border border-[var(--border)] bg-[var(--card)] 
                       px-6 py-3 text-[var(--foreground)] 
                       hover:bg-[var(--muted)] 
                       dark:border-white/30 dark:bg-white/6 dark:text-white dark:hover:bg-white/12 
                       transition-colors duration-200"
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
