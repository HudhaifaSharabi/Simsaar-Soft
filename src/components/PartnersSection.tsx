// "use client";

// import { useRef } from "react";
// import { useLanguage } from "@/contexts/LanguageContext";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import * as THREE from "three";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// // ... (الكود الخاص بـ LOCAL_COPY يبقى كما هو) ...
// const LOCAL_COPY = {
//   ar: [
//     {
//       title: "نحن لا نعمل مع الجميع.",
//       text: "نختار من يؤمن أن النجاح ليس إعلانًا بل نظامًا متكاملاً.",
//     },
//     {
//       title: "شريك خلف الكواليس.",
//       text: "ندعم شركاءنا الإقليميين في مشاريعهم مع الحفاظ الكامل على هويتهم. لأن النجاح الحقيقي لا يحتاج للأضواء، بل للنتائج.",
//     },
//     {
//       title: "العمق أهم من العدد.",
//       text: "القاعدة بسيطة. تركيزنا يضمن جودتنا ويصنع الفرق.",
//     },
//   ],
//   en: [
//     {
//       title: "We don't work with everyone.",
//       text: "We choose partners who believe success is a system, not just an ad.",
//     },
//     {
//       title: "The partner behind the partner.",
//       text: "We support our regional partners behind the scenes, maintaining their brand. True success needs results, not just spotlights.",
//     },
//     {
//       title: "Depth over number.",
//       text: "The rule is simple. Our focus ensures quality and makes the difference.",
//     },
//   ],
// };

// const PartnersSection = () => {
//   const { language } = useLanguage();
//   const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];

//   const mainRef = useRef<HTMLDivElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   // --- مراجع للعناصر الجديدة ---
//   const textStepsRef = useRef<HTMLDivElement[]>([]);
//   const underlinesRef = useRef<HTMLSpanElement[]>([]);
//   const spotlightRef = useRef<HTMLDivElement>(null);
//   const cardRef = useRef<HTMLDivElement>(null); // مرجع للكارت الشفاف

//   useGSAP(
//     () => {
//       if (!canvasRef.current || !mainRef.current) return;

//       const steps = textStepsRef.current;
//       const underlines = underlinesRef.current;
//       const spotlight = spotlightRef.current;
//       const card = cardRef.current;
//       if (steps.length === 0 || !spotlight || !card) return;

//       let crystalMesh: THREE.Mesh;
//       let animationFrameId: number;

//       const scene = new THREE.Scene();
//       const camera = new THREE.PerspectiveCamera(
//         75,
//         window.innerWidth / window.innerHeight,
//         0.1,
//         1000
//       );
//       camera.position.z = 6; // نبدأ بعيداً

//       const renderer = new THREE.WebGLRenderer({
//         canvas: canvasRef.current,
//         alpha: true,
//         antialias: true,
//       });
//       renderer.setSize(window.innerWidth, window.innerHeight);

//       const geometry = new THREE.IcosahedronGeometry(1.5, 0);
//       const material = new THREE.MeshPhysicalMaterial({
//         roughness: 0.1,
//         transmission: 1.0,
//         thickness: 1.5,
//         color: new THREE.Color(0xd4b87b),
//         metalness: 0.2,
//         reflectivity: 0.8,
//       });

//       crystalMesh = new THREE.Mesh(geometry, material);

//       // --- 1. تحديد الموقع المبدئي للمجسم (أعلى اليمين) ---
//       crystalMesh.position.set(3, 2, 0); // (x: 3 = يمين, y: 2 = أعلى)
//       crystalMesh.rotation.set(0.5, 0.5, 0);
//       crystalMesh.scale.set(1.2, 1.2, 1.2); // يبدأ بحجم أكبر قليلاً
//       scene.add(crystalMesh);

//       const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
//       scene.add(ambientLight);
//       const pointLight = new THREE.PointLight(0xffffff, 1.5);
//       pointLight.position.set(3, 3, 5);
//       scene.add(pointLight);

//       const animate = () => {
//         renderer.render(scene, camera);
//         animationFrameId = requestAnimationFrame(animate);
//       };
//       animate();

//       const onResize = () => {
//         camera.aspect = window.innerWidth / window.innerHeight;
//         camera.updateProjectionMatrix();
//         renderer.setSize(window.innerWidth, window.innerHeight);
//       };
//       window.addEventListener("resize", onResize);

//       // --- 2. إعداد الـ Timeline المعقد ---

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: mainRef.current,
//           start: "top top",
//           end: `+=${steps.length * 150}%`, // 150% لكل خطوة
//           pin: true,
//           scrub: 1.5, // تمرير أنعم
//         },
//       });

//       // --- 3. إخفاء كل العناصر في البداية ---
//       gsap.set(steps, { opacity: 0, y: 50 });
//       gsap.set(underlines, { scaleX: 0 });
//       gsap.set(spotlight, { opacity: 0, scale: 0.5 });
//       gsap.set(card, { opacity: 0, y: 50, scale: 0.95 }); // إخفاء الكارت

//       // --- الخطوة 1: ظهور العبارة الأولى + حركة المجسم الأولى ---
//       tl.addLabel("step1")
//         // إظهار الكارت والضوء
//         .to(card, { opacity: 1, y: 0, scale: 1, duration: 1 }, "step1")
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step1") // ظهور الضوء

//         // إظهار النص (بعد ظهور الكارت)
//         .to(steps[0], { opacity: 1, y: 0, duration: 0.8 }, "step1+=0.5")
//         .to(
//           underlines[0],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step1+=0.8"
//         ) // رسم الخط

//         // حركة المجسم (من أعلى اليمين إلى أسفل اليسار + تصغير الحجم)
//         .to(crystalMesh.position, { x: -3, y: -2, duration: 1.5 }, "step1")
//         .to(
//           crystalMesh.scale,
//           { x: 0.7, y: 0.7, z: 0.7, duration: 1.5 },
//           "step1"
//         ) // (تصغير الحجم)
//         .to(crystalMesh.rotation, { y: Math.PI * 1.5, duration: 1.5 }, "step1");

//       // --- الخطوة 2: تبديل العبارة + حركة المجسم الثانية ---
//       tl.addLabel("step2", ">1.5") // إضافة انتظار 1.5 ثانية
//         // إخفاء العنصر الأول (يختفي قبل ظهور الثاني)
//         .to(steps[0], { opacity: 0, y: -50, duration: 0.8 }, "step2")
//         .to(underlines[0], { scaleX: 0, duration: 0.5 }, "step2")
//         .to(spotlight, { opacity: 0.5, scale: 0.8, duration: 1 }, "step2") // إضعاف الضوء

//         // إظهار العنصر الثاني
//         .to(steps[1], { opacity: 1, y: 0, duration: 0.8 }, "step2+=0.8") // يظهر بعد الاختفاء
//         .to(
//           underlines[1],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step2+=1.1"
//         )
//         .to(spotlight, { opacity: 1, scale: 1.2, duration: 1 }, "step2+=0.8") // تقوية الضوء

//         // حركة المجسم (عودة للمركز + زووم إن)
//         .to(crystalMesh.position, { x: 0, y: 0, duration: 1.5 }, "step2")
//         .to(
//           crystalMesh.scale,
//           { x: 1.2, y: 1.2, z: 1.2, duration: 1.5 },
//           "step2"
//         ) // (تكبير الحجم)
//         .to(crystalMesh.rotation, { y: Math.PI * 3, duration: 1.5 }, "step2");

//       // --- الخطوة 3: تبديل العبارة + حركة المجسم الثالثة ---
//       tl.addLabel("step3", ">1.5") // انتظار
//         // إخفاء العنصر الثاني
//         .to(steps[1], { opacity: 0, y: -50, duration: 0.8 }, "step3")
//         .to(underlines[1], { scaleX: 0, duration: 0.5 }, "step3")
//         .to(spotlight, { opacity: 0.5, scale: 0.9, duration: 1 }, "step3") // إضعاف الضوء

//         // إظهار العنصر الثالث
//         .to(steps[2], { opacity: 1, y: 0, duration: 0.8 }, "step3+=0.8")
//         .to(
//           underlines[2],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step3+=1.1"
//         )
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step3+=0.8") // تقوية الضوء

//         // حركة المجسم (استقرار في المركز)
//         .to(crystalMesh.position, { x: 0, y: 0, duration: 1.5 }, "step3")
//         .to(crystalMesh.scale, { x: 1, y: 1, z: 1, duration: 1.5 }, "step3") // حجم طبيعي
//         .to(
//           crystalMesh.rotation,
//           { y: Math.PI * 4, x: 0.2, duration: 1.5 },
//           "step3"
//         );

//       // تنظيف
//       return () => {
//         window.removeEventListener("resize", onResize);
//         cancelAnimationFrame(animationFrameId);
//         if (renderer) renderer.dispose();
//         if (geometry) geometry.dispose();
//         if (material) material.dispose();
//         ScrollTrigger.getAll().forEach((st) => st.kill());
//       };
//     },
//     { dependencies: [language] }
//   );

//   return (
//     // زيادة ارتفاع القسم لإعطاء مساحة كافية للـ ScrollTrigger
//     <section
//       ref={mainRef}
//       id="partners"
//       className="relative"
//       style={{ height: "500vh" }}
//     >
//       {/* الـ Canvas الخاص بـ Three.js (خلف كل شيء) */}
//       <canvas
//         ref={canvasRef}
//         className="fixed top-0 left-0 w-full h-full z-0"
//       />

//       {/* حاوية النصوص اللاصقة (فوق الـ Canvas) */}
//       <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
//         {/* --- 4. تأثير الضوء (Spotlight) --- */}
//         <div
//           ref={spotlightRef}
//           className="absolute w-[800px] h-[800px] bg-[var(--brand-primary)]/20 dark:bg-[var(--brand-primary)]/10
//                      rounded-full filter blur-[150px]
//                      opacity-0 scale-50 z-20" // خلف الكارت
//           style={{ willChange: "opacity, transform" }}
//         />
//         {/* --- 5. الكارت الشفاف المودرن --- */}
//         <div
//           ref={cardRef}
//           className="absolute w-[90%] max-w-3xl h-auto
//                      bg-white/5 dark:bg-black/10
//                      backdrop-blur-md
//                      border border-white/10 dark:border-white/5
//                      rounded-2xl shadow-xl z-30
//                      p-8 md:p-12
//                      opacity-0" // يبدأ مخفياً
//           style={{ willChange: "opacity, transform" }}
//         >
//           {/* حاوية داخلية لتسهيل تحديد ارتفاع النصوص */}
//           <div className="relative w-full h-64 text-center">
//             {/* نصوص المراحل (ستظهر واحدة تلو الأخرى) */}
//             {t.map((step, index) => (
//               <div
//                 key={index}
//                 ref={(el) => {
//                   if (el) textStepsRef.current[index] = el;
//                 }}
//                 className="text-step absolute inset-0 flex flex-col justify-center items-center opacity-0"
//                 style={{ willChange: "opacity, transform" }}
//               >
//                 <h2
//                   className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-glow)] dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)]"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.title}
//                 </h2>

//                 {/* --- 6. تأثير الخط المرتسم --- */}
//                 <span
//                   ref={(el) => {
//                     if (el) underlinesRef.current[index] = el;
//                   }}
//                   className="underline-animator block h-[2px] w-1/3 mt-3
//                              bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent
//                              transform scale-x-0 origin-center"
//                   style={{ willChange: "transform" }}
//                 />

//                 <p
//                   className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.text}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>{" "}
//         {/* نهاية الكارت الشفاف */}
//       </div>
//     </section>
//   );
// };

// export default PartnersSection;

// "use client";

// import { useRef, useMemo } from "react"; // إضافة useMemo
// import { useLanguage } from "@/contexts/LanguageContext";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import * as THREE from "three";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// // --- المحتوى ---
// const LOCAL_COPY = {
//   ar: [
//     {
//       title: "نحن لا نعمل مع الجميع.",
//       text: "نختار من يؤمن أن النجاح ليس إعلانًا بل نظامًا متكاملاً.",
//     },
//     {
//       title: "شريك خلف الكواليس.",
//       text: "ندعم شركاءنا الإقليميين في مشاريعهم مع الحفاظ الكامل على هويتهم. لأن النجاح الحقيقي لا يحتاج للأضواء، بل للنتائج.",
//     },
//     {
//       title: "العمق أهم من العدد.",
//       text: "القاعدة بسيطة. تركيزنا يضمن جودتنا ويصنع الفرق.",
//     },
//   ],
//   en: [
//     {
//       title: "We don't work with everyone.",
//       text: "We choose partners who believe success is a system, not just an ad.",
//     },
//     {
//       title: "The partner behind the partner.",
//       text: "We support our regional partners behind the scenes, maintaining their brand. True success needs results, not just spotlights.",
//     },
//     {
//       title: "Depth over number.",
//       text: "The rule is simple. Our focus ensures quality and makes the difference.",
//     },
//   ],
// };

// const PartnersSection = () => {
//   const { language } = useLanguage();
//   const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];

//   const mainRef = useRef<HTMLDivElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const textContentsRef = useRef<HTMLDivElement[]>([]);
//   const underlinesRef = useRef<HTMLSpanElement[]>([]);
//   const spotlightRef = useRef<HTMLDivElement>(null);
//   const cardRef = useRef<HTMLDivElement>(null);

//   // --- 1. إعداد شبكة الـ Plexus (نقاط وخطوط) ---
//   const { plexusPoints, plexusLines } = useMemo(() => {
//     const numVertices = 200;
//     const threshold = 1.5; // المسافة للربط
//     const vertices = [];
//     const positions = [];

//     // إنشاء النقاط (Nodes)
//     for (let i = 0; i < numVertices; i++) {
//       const x = (Math.random() - 0.5) * 10;
//       const y = (Math.random() - 0.5) * 10;
//       const z = (Math.random() - 0.5) * 10;
//       vertices.push(new THREE.Vector3(x, y, z));
//       positions.push(x, y, z);
//     }

//     const geometry = new THREE.BufferGeometry();
//     geometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(positions, 3)
//     );

//     // إنشاء مادة النقاط (ذهبية)
//     const pointsMaterial = new THREE.PointsMaterial({
//       color: 0xd4b87b,
//       size: 0.05,
//       transparent: true,
//       opacity: 0.8,
//     });
//     const plexusPoints = new THREE.Points(geometry, pointsMaterial);

//     // إنشاء الخطوط (Edges)
//     const lines = [];
//     for (let i = 0; i < numVertices; i++) {
//       for (let j = i + 1; j < numVertices; j++) {
//         const p1 = vertices[i];
//         const p2 = vertices[j];
//         const dist = p1.distanceTo(p2);
//         if (dist < threshold) {
//           lines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
//         }
//       }
//     }
//     const edgesGeometry = new THREE.BufferGeometry();
//     edgesGeometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(lines, 3)
//     );

//     // مادة الخطوط (بيضاء شفافة)
//     const linesMaterial = new THREE.LineBasicMaterial({
//       color: 0xffffff,
//       transparent: true,
//       opacity: 0.1,
//     });
//     const plexusLines = new THREE.LineSegments(edgesGeometry, linesMaterial);

//     return { plexusPoints, plexusLines };
//   }, []);

//   useGSAP(
//     () => {
//       if (!canvasRef.current || !mainRef.current) return;

//       const textContents = textContentsRef.current;
//       const underlines = underlinesRef.current;
//       const spotlight = spotlightRef.current;
//       const card = cardRef.current;
//       if (textContents.length === 0 || !spotlight || !card) return;

//       const scene = new THREE.Scene();
//       const camera = new THREE.PerspectiveCamera(
//         75,
//         window.innerWidth / window.innerHeight,
//         0.1,
//         1000
//       );
//       // --- 2. نبدأ الكاميرا بعيدة لرؤية الشبكة ---
//       camera.position.z = 8;

//       const renderer = new THREE.WebGLRenderer({
//         canvas: canvasRef.current,
//         alpha: true,
//         antialias: true,
//       });
//       renderer.setSize(window.innerWidth, window.innerHeight);

//       // إضافة الشبكة للمشهد
//       scene.add(plexusPoints);
//       scene.add(plexusLines);

//       // --- الإضاءة ---
//       const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
//       scene.add(ambientLight);
//       const pointLight = new THREE.PointLight(0xffffff, 1.0);
//       pointLight.position.set(5, 5, 5);
//       scene.add(pointLight);

//       // --- 3. حلقة الأنيميشن (فقط للـ render) ---
//       // لا يوجد دوران ذاتي، فقط render
//       const animate = () => {
//         renderer.render(scene, camera);
//         requestAnimationFrame(animate);
//       };
//       animate();

//       const onResize = () => {
//         camera.aspect = window.innerWidth / window.innerHeight;
//         camera.updateProjectionMatrix();
//         renderer.setSize(window.innerWidth, window.innerHeight);
//       };
//       window.addEventListener("resize", onResize);

//       // --- 4. إعداد الـ Timeline (نفس المنطق) ---

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: mainRef.current,
//           start: "top top",
//           end: "+=300%", // 100% لكل خطوة/عبارة
//           pin: true,
//           scrub: 1.5,
//         },
//       });

//       // --- 5. إخفاء كل العناصر في البداية ---
//       gsap.set(textContents, { opacity: 0, scale: 0.95, y: 50 });
//       gsap.set(underlines, { scaleX: 0 });
//       gsap.set(spotlight, { opacity: 0, scale: 0.5 });
//       gsap.set(card, { opacity: 0, y: 50, scale: 0.95 });

//       // --- الخطوة 1: (0% -> 33% من التمرير) ---
//       tl.addLabel("step1")
//         // إظهار الكارت والضوء
//         .to(card, { opacity: 1, scale: 1, y: 0, duration: 1 }, "step1")
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step1")
//         // إظهار النص الأول (بعد ظهور الكارت)
//         .to(
//           textContents[0],
//           { opacity: 1, scale: 1, y: 0, duration: 0.8 },
//           "step1+=0.3"
//         )
//         .to(
//           underlines[0],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step1+=0.6"
//         )

//         // حركة الكاميرا والشبكة (الخطوة الأولى: زووم إن ودوران خفيف)
//         .to(camera.position, { z: 6, duration: 1 }, "step1")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 0.5, duration: 1 },
//           "step1"
//         );

//       // --- الخطوة 2: (33% -> 66% من التمرير) ---
//       tl.addLabel("step2", ">+0.5") // انتظار نصف ثانية قبل البدء
//         // 6. إخفاء النص الأول (يختفي تماماً)
//         .to(
//           textContents[0],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step2"
//         )
//         .to(underlines[0], { scaleX: 0, duration: 0.3 }, "step2")
//         .to(spotlight, { opacity: 0.3, scale: 0.8, duration: 0.5 }, "step2") // إضعاف الضوء

//         // 7. إظهار النص الثاني (بعد الاختفاء)
//         .to(
//           textContents[1],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step2+=0.5"
//         ) // يظهر بعد 0.5 ثانية
//         .to(
//           underlines[1],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step2+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1.2, duration: 1 }, "step2+=0.5") // تقوية الضوء

//         // حركة الكاميرا والشبكة (الخطوة الثانية: دوران أكثر)
//         .to(camera.position, { z: 5.5, duration: 1 }, "step2")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI, x: 0.2, duration: 1 },
//           "step2"
//         );

//       // --- الخطوة 3: (66% -> 100% من التمرير) ---
//       tl.addLabel("step3", ">+0.5") // انتظار
//         // إخفاء النص الثاني
//         .to(
//           textContents[1],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step3"
//         )
//         .to(underlines[1], { scaleX: 0, duration: 0.3 }, "step3")
//         .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step3")

//         // إظهار النص الثالث
//         .to(
//           textContents[2],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step3+=0.5"
//         )
//         .to(
//           underlines[2],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step3+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step3+=0.5")

//         // حركة الكاميرا والشبكة (الخطوة الثالثة: زووم نهائي ودوران)
//         .to(camera.position, { z: 5, duration: 1 }, "step3")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 1.5, x: -0.2, duration: 1 },
//           "step3"
//         );

//       // تنظيف
//       return () => {
//         window.removeEventListener("resize", onResize);
//         // لا نحتاج لإلغاء animation frame لأننا نطلبه مرة واحدة
//         if (renderer) renderer.dispose();

//         // تنظيف الـ geometry و materials
//         if (geometry) geometry.dispose();
//         if (edgesGeometry) edgesGeometry.dispose();
//         if (pointsMaterial) pointsMaterial.dispose();
//         if (linesMaterial) linesMaterial.dispose();

//         ScrollTrigger.getAll().forEach((st) => st.kill());
//       };
//     },
//     { dependencies: [language] }
//   );

//   return (
//     // زيادة ارتفاع القسم لإعطاء مساحة كافية للـ ScrollTrigger (3 خطوات + خروج)
//     <section
//       ref={mainRef}
//       id="partners"
//       className="relative"
//       style={{ height: "400vh" }}
//     >
//       {/* الـ Canvas الخاص بـ Three.js (خلف كل شيء) */}
//       <canvas
//         ref={canvasRef}
//         className="fixed top-0 left-0 w-full h-full z-0"
//       />

//       {/* حاوية الكارت اللاصقة (فوق الـ Canvas) */}
//       <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
//         {/* --- 8. تأثير الضوء (Spotlight) --- */}
//         <div
//           ref={spotlightRef}
//           className="absolute w-[800px] h-[800px] bg-[var(--brand-primary)]/20 dark:bg-[var(--brand-primary)]/10
//                      rounded-full filter blur-[150px]
//                      opacity-0 scale-50 z-20" // خلف الكارت
//           style={{ willChange: "opacity, transform" }}
//         />
//         {/* --- 9. الكارت الزجاجي *الواحد* والثابت --- */}
//         <div
//           ref={cardRef}
//           className="absolute w-[90%] max-w-2xl h-auto
//                      bg-white/5 dark:bg-black/10
//                      backdrop-blur-md
//                      border border-white/10 dark:border-white/5
//                      rounded-2xl shadow-xl z-30
//                      p-8 md:p-12
//                      opacity-0" // يبدأ مخفياً
//           style={{ willChange: "opacity, transform" }}
//         >
//           {/* حاوية داخلية لتسهيل تحديد ارتفاع النصوص */}
//           <div className="relative w-full h-72 text-center">
//             {/* نصوص المراحل (ستظهر واحدة تلو الأخرى) */}
//             {t.map((step, index) => (
//               <div
//                 key={index}
//                 ref={(el) => {
//                   if (el) textContentsRef.current[index] = el;
//                 }}
//                 // هذا هو محتوى النص الذي يختفي ويظهر
//                 className="text-content absolute inset-0 flex flex-col justify-center items-center
//                            opacity-0" // يبدأ مخفياً
//                 style={{ willChange: "opacity, transform" }}
//               >
//                 <h2
//                   className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-glow)] dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.title}
//                 </h2>

//                 {/* --- 10. تأثير الخط المرتسم --- */}
//                 <span
//                   ref={(el) => {
//                     if (el) underlinesRef.current[index] = el;
//                   }}
//                   className="underline-animator block h-[2px] w-1/3 mt-3
//                              bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent
//                              transform scale-x-0 origin-center"
//                   style={{ willChange: "transform" }}
//                 />

//                 <p
//                   className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.text}
//                 </p>
//               </div>
//             ))}
//           </div>{" "}
//           {/* نهاية حاوية النصوص */}
//         </div>{" "}
//         {/* نهاية الكارت الزجاجي */}
//       </div>
//     </section>
//   );
// };

// export default PartnersSection;

// "use client";

// import { useRef, useMemo } from "react"; // إضافة useMemo
// import { useLanguage } from "@/contexts/LanguageContext";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import * as THREE from "three";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// // --- 1. تم دمج النص الخاص بك هنا كنقطة ثانية ---
// const LOCAL_COPY = {
//   ar: [
//     {
//       title: "نحن لا نعمل مع الجميع.",
//       text: "نختار من يؤمن أن النجاح ليس إعلانًا بل نظامًا متكاملاً.",
//     },
//     {
//       title: "شريك خلف الكواليس.", // <- هذه هي النقطة التي طلبتها
//       text: "ندعم شركاءنا الإقليميين خلف الكواليس، مع الحفاظ الكامل على هويتهم. لأن النجاح الحقيقي لا يحتاج للأضواء، بل للنتائج.",
//     },
//     {
//       title: "العمق أهم من العدد.",
//       text: "القاعدة بسيطة. تركيزنا يضمن جودتنا ويصنع الفرق.",
//     },
//   ],
//   en: [
//     {
//       title: "We don't work with everyone.",
//       text: "We choose partners who believe success is a system, not just an ad.",
//     },
//     {
//       title: "The Partner Behind the Partner.", // <- Your requested point
//       text: "We support our regional partners behind the scenes, maintaining their brand. True success needs results, not just spotlights.",
//     },
//     {
//       title: "Depth over Number.",
//       text: "The rule is simple. Our focus ensures quality and makes the difference.",
//     },
//   ],
// };

// const PartnersSection = () => {
//   const { language } = useLanguage();
//   const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];

//   const mainRef = useRef<HTMLDivElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const textContentsRef = useRef<HTMLDivElement[]>([]);
//   const underlinesRef = useRef<HTMLSpanElement[]>([]);
//   const spotlightRef = useRef<HTMLDivElement>(null);
//   const cardRef = useRef<HTMLDivElement>(null);

//   // --- إعداد شبكة الـ Plexus (نقاط وخطوط) ---
//   const { plexusPoints, plexusLines } = useMemo(() => {
//     const numVertices = 200;
//     const threshold = 1.5;
//     const vertices = [];
//     const positions = [];

//     for (let i = 0; i < numVertices; i++) {
//       const x = (Math.random() - 0.5) * 10;
//       const y = (Math.random() - 0.5) * 10;
//       const z = (Math.random() - 0.5) * 10;
//       vertices.push(new THREE.Vector3(x, y, z));
//       positions.push(x, y, z);
//     }

//     const geometry = new THREE.BufferGeometry();
//     geometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(positions, 3)
//     );

//     const pointsMaterial = new THREE.PointsMaterial({
//       color: 0xd4b87b,
//       size: 0.05,
//       transparent: true,
//       opacity: 0.8,
//     });
//     const plexusPoints = new THREE.Points(geometry, pointsMaterial);

//     const lines = [];
//     for (let i = 0; i < numVertices; i++) {
//       for (let j = i + 1; j < numVertices; j++) {
//         const p1 = vertices[i];
//         const p2 = vertices[j];
//         const dist = p1.distanceTo(p2);
//         if (dist < threshold) {
//           lines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
//         }
//       }
//     }
//     const edgesGeometry = new THREE.BufferGeometry();
//     edgesGeometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(lines, 3)
//     );

//     const linesMaterial = new THREE.LineBasicMaterial({
//       color: 0xffffff,
//       transparent: true,
//       opacity: 0.1,
//     });
//     const plexusLines = new THREE.LineSegments(edgesGeometry, linesMaterial);

//     return { plexusPoints, plexusLines };
//   }, []);

//   useGSAP(
//     () => {
//       if (!canvasRef.current || !mainRef.current) return;

//       const textContents = textContentsRef.current;
//       const underlines = underlinesRef.current;
//       const spotlight = spotlightRef.current;
//       const card = cardRef.current;
//       if (textContents.length === 0 || !spotlight || !card) return;

//       const scene = new THREE.Scene();
//       const camera = new THREE.PerspectiveCamera(
//         75,
//         window.innerWidth / window.innerHeight,
//         0.1,
//         1000
//       );
//       camera.position.z = 8;

//       const renderer = new THREE.WebGLRenderer({
//         canvas: canvasRef.current,
//         alpha: true,
//         antialias: true,
//       });
//       renderer.setSize(window.innerWidth, window.innerHeight);

//       scene.add(plexusPoints);
//       scene.add(plexusLines);

//       const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
//       scene.add(ambientLight);
//       const pointLight = new THREE.PointLight(0xffffff, 1.0);
//       pointLight.position.set(5, 5, 5);
//       scene.add(pointLight);

//       // --- حلقة الأنيميشن (فقط للـ render) ---
//       const animate = () => {
//         renderer.render(scene, camera);
//         requestAnimationFrame(animate);
//       };
//       animate();

//       const onResize = () => {
//         camera.aspect = window.innerWidth / window.innerHeight;
//         camera.updateProjectionMatrix();
//         renderer.setSize(window.innerWidth, window.innerHeight);
//       };
//       window.addEventListener("resize", onResize);

//       // --- إعداد الـ Timeline ---
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: mainRef.current,
//           start: "top top",
//           end: "+=300%", // 100% لكل خطوة/عبارة
//           pin: true,
//           scrub: 1.5,
//         },
//       });

//       // --- إخفاء كل العناصر في البداية ---
//       gsap.set(textContents, { opacity: 0, scale: 0.95, y: 50 });
//       gsap.set(underlines, { scaleX: 0 });
//       gsap.set(spotlight, { opacity: 0, scale: 0.5 });
//       gsap.set(card, { opacity: 0, y: 50, scale: 0.95 });

//       // --- الخطوة 1: (0% -> 33% من التمرير) ---
//       tl.addLabel("step1")
//         .to(card, { opacity: 1, scale: 1, y: 0, duration: 1 }, "step1")
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step1")
//         .to(
//           textContents[0],
//           { opacity: 1, scale: 1, y: 0, duration: 0.8 },
//           "step1+=0.3"
//         )
//         .to(
//           underlines[0],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step1+=0.6"
//         )
//         .to(camera.position, { z: 6, duration: 1 }, "step1")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 0.5, duration: 1 },
//           "step1"
//         );

//       // --- الخطوة 2: (33% -> 66% من التمرير) ---
//       tl.addLabel("step2", ">+0.5")
//         // إخفاء النص الأول (يختفي تماماً)
//         .to(
//           textContents[0],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step2"
//         )
//         .to(underlines[0], { scaleX: 0, duration: 0.3 }, "step2")
//         .to(spotlight, { opacity: 0.3, scale: 0.8, duration: 0.5 }, "step2")

//         // إظهار النص الثاني (بعد الاختفاء)
//         .to(
//           textContents[1],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step2+=0.5"
//         )
//         .to(
//           underlines[1],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step2+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1.2, duration: 1 }, "step2+=0.5")

//         .to(camera.position, { z: 5.5, duration: 1 }, "step2")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI, x: 0.2, duration: 1 },
//           "step2"
//         );

//       // --- الخطوة 3: (66% -> 100% من التمرير) ---
//       tl.addLabel("step3", ">+0.5")
//         // إخفاء النص الثاني
//         .to(
//           textContents[1],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step3"
//         )
//         .to(underlines[1], { scaleX: 0, duration: 0.3 }, "step3")
//         .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step3")

//         // إظهار النص الثالث
//         .to(
//           textContents[2],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step3+=0.5"
//         )
//         .to(
//           underlines[2],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step3+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step3+=0.5")

//         .to(camera.position, { z: 5, duration: 1 }, "step3")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 1.5, x: -0.2, duration: 1 },
//           "step3"
//         );

//       // تنظيف
//       return () => {
//         window.removeEventListener("resize", onResize);
//         if (renderer) renderer.dispose();

//         if (geometry) geometry.dispose();
//         if (edgesGeometry) edgesGeometry.dispose();
//         if (pointsMaterial) pointsMaterial.dispose();
//         if (linesMaterial) linesMaterial.dispose();

//         ScrollTrigger.getAll().forEach((st) => st.kill());
//       };
//     },
//     { dependencies: [language] }
//   );

//   return (
//     <section
//       ref={mainRef}
//       id="partners"
//       className="relative"
//       style={{ height: "400vh" }}
//     >
//       {/* الـ Canvas الخاص بـ Three.js (خلف كل شيء) */}
//       <canvas
//         ref={canvasRef}
//         className="fixed top-0 left-0 w-full h-full z-0"
//       />

//       {/* حاوية الكارت اللاصقة (فوق الـ Canvas) */}
//       <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
//         {/* --- تأثير الضوء (Spotlight) --- */}
//         <div
//           ref={spotlightRef}
//           className="absolute w-[800px] h-[800px] bg-[var(--brand-primary)]/20 dark:bg-[var(--brand-primary)]/10
//                      rounded-full filter blur-[150px]
//                      opacity-0 scale-50 z-20"
//           style={{ willChange: "opacity, transform" }}
//         />
//         {/* --- الكارت الزجاجي *الواحد* والثابت --- */}
//         <div
//           ref={cardRef}
//           className="absolute w-[90%] max-w-2xl h-auto
//                      bg-white/5 dark:bg-black/10
//                      backdrop-blur-md
//                      border border-white/10 dark:border-white/5
//                      rounded-2xl shadow-xl z-30
//                      p-8 md:p-12
//                      opacity-0"
//           style={{ willChange: "opacity, transform" }}
//         >
//           {/* حاوية داخلية لتسهيل تحديد ارتفاع النصوص */}
//           <div className="relative w-full h-72 text-center">
//             {/* نصوص المراحل (ستظهر واحدة تلو الأخرى) */}
//             {t.map((step, index) => (
//               <div
//                 key={index}
//                 ref={(el) => {
//                   if (el) textContentsRef.current[index] = el;
//                 }}
//                 // هذا هو محتوى النص الذي يختفي ويظهر
//                 className="text-content absolute inset-0 flex flex-col justify-center items-center
//                            opacity-0"
//                 style={{ willChange: "opacity, transform" }}
//               >
//                 <h2
//                   className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-glow)] dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.title}
//                 </h2>

//                 {/* --- تأثير الخط المرتسم --- */}
//                 <span
//                   ref={(el) => {
//                     if (el) underlinesRef.current[index] = el;
//                   }}
//                   className="underline-animator block h-[2px] w-1/3 mt-3
//                              bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent
//                              transform scale-x-0 origin-center"
//                   style={{ willChange: "transform" }}
//                 />

//                 <p
//                   className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.text}
//                 </p>
//               </div>
//             ))}
//           </div>{" "}
//           {/* نهاية حاوية النصوص */}
//         </div>{" "}
//         {/* نهاية الكارت الزجاجي */}
//       </div>
//     </section>
//   );
// };

// export default PartnersSection;

// "use client";

// import { useRef, useMemo } from "react";
// import { useLanguage } from "@/contexts/LanguageContext";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import * as THREE from "three";

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// // --- 1. تم تحديث المحتوى إلى 4 عبارات منفصلة ---
// const LOCAL_COPY = {
//   ar: [
//     {
//       title: "نحن لا نعمل مع الجميع.",
//       text: "نختار فقط من يؤمن أن النجاح ليس إعلانًا بل نظامًا متكاملاً.",
//     },
//     {
//       title: "العمق أهم من العدد.",
//       text: "القاعدة بسيطة. تركيزنا المحدود يضمن جودتنا ويصنع الفرق.",
//     },
//     {
//       title: "شريك خلف الكواليس.", // <- هذه هي النقطة التي طلبتها
//       text: "ندعم شركاءنا الإقليميين في مشاريعهم مع الحفاظ الكامل على هويتهم.",
//     },
//     {
//       title: "النجاح لا يحتاج للأضواء.", // <- النقطة الرابعة
//       text: "بل يحتاج للنتائج. وهذا هو مقياسنا الوحيد للنجاح.",
//     },
//   ],
//   en: [
//     {
//       title: "We don't work with everyone.",
//       text: "We choose partners who believe success is a system, not just an ad.",
//     },
//     {
//       title: "Depth over Number.",
//       text: "The rule is simple. Our limited focus ensures quality and makes the difference.",
//     },
//     {
//       title: "The Partner Behind the Partner.",
//       text: "We support our regional partners behind the scenes, maintaining their brand identity.",
//     },
//     {
//       title: "Success doesn't need spotlights.",
//       text: "It needs results. That is our only metric for success.",
//     },
//   ],
// };

// const PartnersSection = () => {
//   const { language } = useLanguage();
//   const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];

//   const mainRef = useRef<HTMLDivElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const textContentsRef = useRef<HTMLDivElement[]>([]);
//   const underlinesRef = useRef<HTMLSpanElement[]>([]);
//   const spotlightRef = useRef<HTMLDivElement>(null);
//   const cardRef = useRef<HTMLDivElement>(null);

//   // --- إعداد شبكة الـ Plexus (نقاط وخطوط) ---
//   const { plexusPoints, plexusLines } = useMemo(() => {
//     // ( ... كود useMemo الخاص بإنشاء الـ Plexus يبقى كما هو ... )
//     const numVertices = 200;
//     const threshold = 1.5;
//     const vertices = [];
//     const positions = [];
//     for (let i = 0; i < numVertices; i++) {
//       const x = (Math.random() - 0.5) * 10;
//       const y = (Math.random() - 0.5) * 10;
//       const z = (Math.random() - 0.5) * 10;
//       vertices.push(new THREE.Vector3(x, y, z));
//       positions.push(x, y, z);
//     }
//     const geometry = new THREE.BufferGeometry();
//     geometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(positions, 3)
//     );
//     const pointsMaterial = new THREE.PointsMaterial({
//       color: 0xd4b87b,
//       size: 0.05,
//       transparent: true,
//       opacity: 0.8,
//     });
//     const plexusPoints = new THREE.Points(geometry, pointsMaterial);
//     const lines = [];
//     for (let i = 0; i < numVertices; i++) {
//       for (let j = i + 1; j < numVertices; j++) {
//         const p1 = vertices[i];
//         const p2 = vertices[j];
//         const dist = p1.distanceTo(p2);
//         if (dist < threshold) {
//           lines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
//         }
//       }
//     }
//     const edgesGeometry = new THREE.BufferGeometry();
//     edgesGeometry.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(lines, 3)
//     );
//     const linesMaterial = new THREE.LineBasicMaterial({
//       color: 0xffffff,
//       transparent: true,
//       opacity: 0.1,
//     });
//     const plexusLines = new THREE.LineSegments(edgesGeometry, linesMaterial);
//     return { plexusPoints, plexusLines };
//   }, []);

//   useGSAP(
//     () => {
//       if (!canvasRef.current || !mainRef.current) return;

//       const textContents = textContentsRef.current;
//       const underlines = underlinesRef.current;
//       const spotlight = spotlightRef.current;
//       const card = cardRef.current;
//       if (textContents.length === 0 || !spotlight || !card) return;

//       const scene = new THREE.Scene();
//       const camera = new THREE.PerspectiveCamera(
//         75,
//         window.innerWidth / window.innerHeight,
//         0.1,
//         1000
//       );
//       camera.position.z = 8;

//       const renderer = new THREE.WebGLRenderer({
//         canvas: canvasRef.current,
//         alpha: true,
//         antialias: true,
//       });
//       renderer.setSize(window.innerWidth, window.innerHeight);

//       scene.add(plexusPoints);
//       scene.add(plexusLines);

//       const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
//       scene.add(ambientLight);
//       const pointLight = new THREE.PointLight(0xffffff, 1.0);
//       pointLight.position.set(5, 5, 5);
//       scene.add(pointLight);

//       const animate = () => {
//         renderer.render(scene, camera);
//         requestAnimationFrame(animate);
//       };
//       animate();

//       const onResize = () => {
//         camera.aspect = window.innerWidth / window.innerHeight;
//         camera.updateProjectionMatrix();
//         renderer.setSize(window.innerWidth, window.innerHeight);
//       };
//       window.addEventListener("resize", onResize);

//       // --- 2. إعداد الـ Timeline (لـ 4 خطوات) ---

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: mainRef.current,
//           start: "top top",
//           // --- 3. إصلاح المساحة الفارغة: المدة = 400% (100% لكل عبارة) ---
//           end: "+=400%",
//           pin: true,
//           scrub: 1.5,
//         },
//       });

//       // --- إخفاء كل العناصر في البداية ---
//       gsap.set(textContents, { opacity: 0, scale: 0.95, y: 50 });
//       gsap.set(underlines, { scaleX: 0 });
//       gsap.set(spotlight, { opacity: 0, scale: 0.5 });
//       gsap.set(card, { opacity: 0, y: 50, scale: 0.95 });

//       // --- الخطوة 1: (0% -> 25% من التمرير) ---
//       tl.addLabel("step1")
//         .to(card, { opacity: 1, scale: 1, y: 0, duration: 1 }, "step1")
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step1")
//         .to(
//           textContents[0],
//           { opacity: 1, scale: 1, y: 0, duration: 0.8 },
//           "step1+=0.3"
//         )
//         .to(
//           underlines[0],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step1+=0.6"
//         )
//         .to(camera.position, { z: 7, duration: 1 }, "step1")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 0.4, x: 0.1, duration: 1 },
//           "step1"
//         );

//       // --- الخطوة 2: (25% -> 50% من التمرير) ---
//       tl.addLabel("step2", ">+0.5")
//         .to(
//           textContents[0],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step2"
//         )
//         .to(underlines[0], { scaleX: 0, duration: 0.3 }, "step2")
//         .to(spotlight, { opacity: 0.3, scale: 0.8, duration: 0.5 }, "step2")

//         .to(
//           textContents[1],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step2+=0.5"
//         )
//         .to(
//           underlines[1],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step2+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1.2, duration: 1 }, "step2+=0.5")

//         .to(camera.position, { z: 6.5, duration: 1 }, "step2")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 0.8, x: -0.1, duration: 1 },
//           "step2"
//         );

//       // --- 4. الخطوة 3 (الجديدة): (50% -> 75% من التمرير) ---
//       tl.addLabel("step3", ">+0.5")
//         .to(
//           textContents[1],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step3"
//         )
//         .to(underlines[1], { scaleX: 0, duration: 0.3 }, "step3")
//         .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step3")

//         .to(
//           textContents[2],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step3+=0.5"
//         )
//         .to(
//           underlines[2],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step3+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step3+=0.5")

//         .to(camera.position, { z: 6, duration: 1 }, "step3")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 1.2, x: 0.3, duration: 1 },
//           "step3"
//         );

//       // --- 5. الخطوة 4 (الأخيرة): (75% -> 100% من التمرير) ---
//       tl.addLabel("step4", ">+0.5")
//         .to(
//           textContents[2],
//           { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
//           "step4"
//         )
//         .to(underlines[2], { scaleX: 0, duration: 0.3 }, "step4")
//         .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step4")

//         .to(
//           textContents[3],
//           { opacity: 1, scale: 1, y: 0, duration: 1 },
//           "step4+=0.5"
//         )
//         .to(
//           underlines[3],
//           { scaleX: 1, duration: 0.8, ease: "power2.out" },
//           "step4+=0.8"
//         )
//         .to(spotlight, { opacity: 1, scale: 1.1, duration: 1 }, "step4+=0.5")

//         .to(camera.position, { z: 5.5, duration: 1 }, "step4")
//         .to(
//           [plexusPoints.rotation, plexusLines.rotation],
//           { y: Math.PI * 1.5, x: 0, duration: 1 },
//           "step4"
//         );

//       // تنظيف
//       return () => {
//         window.removeEventListener("resize", onResize);
//         if (renderer) renderer.dispose();

//         if (geometry) geometry.dispose();
//         if (edgesGeometry) edgesGeometry.dispose();
//         if (pointsMaterial) pointsMaterial.dispose();
//         if (linesMaterial) linesMaterial.dispose();

//         ScrollTrigger.getAll().forEach((st) => st.kill());
//       };
//     },
//     { dependencies: [language] }
//   );

//   return (
//     // --- 6. إصلاح المساحة الفارغة: الارتفاع = 500vh ---
//     // (100vh للقسم الأصلي + 400vh لمدة التمرير)
//     <section
//       ref={mainRef}
//       id="partners"
//       className="relative"
//       style={{ height: "500vh" }}
//     >
//       {/* الـ Canvas الخاص بـ Three.js (خلف كل شيء) */}
//       <canvas
//         ref={canvasRef}
//         className="fixed top-0 left-0 w-full h-full z-0"
//       />

//       {/* حاوية الكارت اللاصقة (فوق الـ Canvas) */}
//       <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
//         {/* --- تأثير الضوء (Spotlight) --- */}
//         <div
//           ref={spotlightRef}
//           className="absolute w-[800px] h-[800px] bg-[var(--brand-primary)]/20 dark:bg-[var(--brand-primary)]/10
//                      rounded-full filter blur-[150px]
//                      opacity-0 scale-50 z-20"
//           style={{ willChange: "opacity, transform" }}
//         />
//         {/* --- الكارت الزجاجي *الواحد* والثابت --- */}
//         <div
//           ref={cardRef}
//           className="absolute w-[90%] max-w-2xl h-auto
//                      bg-white/5 dark:bg-black/10
//                      backdrop-blur-md
//                      border border-white/10 dark:border-white/5
//                      rounded-2xl shadow-xl z-30
//                      p-8 md:p-12
//                      opacity-0"
//           style={{ willChange: "opacity, transform" }}
//         >
//           {/* حاوية داخلية لتسهيل تحديد ارتفاع النصوص */}
//           <div className="relative w-full h-72 text-center">
//             {/* --- 7. عرض العبارات الأربعة --- */}
//             {t.map((step, index) => (
//               <div
//                 key={index}
//                 ref={(el) => {
//                   if (el) textContentsRef.current[index] = el;
//                 }}
//                 // هذا هو محتوى النص الذي يختفي ويظهر
//                 className="text-content absolute inset-0 flex flex-col justify-center items-center
//                            opacity-0"
//                 style={{ willChange: "opacity, transform" }}
//               >
//                 <h2
//                   className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-glow)] dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.title}
//                 </h2>

//                 <span
//                   ref={(el) => {
//                     if (el) underlinesRef.current[index] = el;
//                   }}
//                   className="underline-animator block h-[2px] w-1C/3 mt-3
//                              bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent
//                              transform scale-x-0 origin-center"
//                   style={{ willChange: "transform" }}
//                 />

//                 <p
//                   className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 text-center"
//                   style={{ textWrap: "balance" }}
//                 >
//                   {step.text}
//                 </p>
//               </div>
//             ))}
//           </div>{" "}
//           {/* نهاية حاوية النصوص */}
//         </div>{" "}
//         {/* نهاية الكارت الزجاجي */}
//       </div>
//     </section>
//   );
// };

// export default PartnersSection;

"use client";

import { useRef, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// --- 1. تم تحديث المحتوى إلى 4 عبارات منفصلة ---
const LOCAL_COPY = {
  ar: [
    {
      title: "شراكات نختارها بعناية",
      text: "نختار فقط من يؤمن أن النجاح ليس إعلانًا بل نظامًا متكاملاً",
    },
    {
      title: "العمق أهم من العدد",
      text: "القاعدة بسيطة. تركيزنا المحدود يضمن جودتنا ويصنع الفرق",
    },
    {
      title: "شريك خلف الكواليس", // <- هذه هي النقطة التي طلبتها
      text: "ندعم شركاءنا الإقليميين في مشاريعهم مع الحفاظ الكامل على هويتهم",
    },
    {
      title: "النجاح لا يحتاج للأضواء", // <- النقطة الرابعة
      text: "بل يحتاج للنتائج. وهذا هو مقياسنا الوحيد للنجاح",
    },
  ],
  en: [
    {
      title: "Partnerships We Choose Carefully",
      text: "We choose partners who believe success is a system, not just an ad",
    },
    {
      title: "Depth over Number",
      text: "The rule is simple. Our limited focus ensures quality and makes the difference",
    },
    {
      title: "The Partner Behind the Partner",
      text: "We support our regional partners behind the scenes, maintaining their brand identity",
    },
    {
      title: "Success doesn't need spotlights",
      text: "It needs results. That is our only metric for success",
    },
  ],
};

const PartnersSection = () => {
  const { language } = useLanguage();
  const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];

  const mainRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const textContentsRef = useRef<HTMLDivElement[]>([]);
  const underlinesRef = useRef<HTMLSpanElement[]>([]);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // --- إعداد شبكة الـ Plexus (نقاط وخطوط) ---
  const { plexusPoints, plexusLines } = useMemo(() => {
    const numVertices = 200;
    const threshold = 1.5;
    const vertices = [];
    const positions = [];
    for (let i = 0; i < numVertices; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;
      vertices.push(new THREE.Vector3(x, y, z));
      positions.push(x, y, z);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0xd4b87b,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
    });
    const plexusPoints = new THREE.Points(geometry, pointsMaterial);
    const lines = [];
    for (let i = 0; i < numVertices; i++) {
      for (let j = i + 1; j < numVertices; j++) {
        const p1 = vertices[i];
        const p2 = vertices[j];
        const dist = p1.distanceTo(p2);
        if (dist < threshold) {
          lines.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }
      }
    }
    const edgesGeometry = new THREE.BufferGeometry();
    edgesGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lines, 3)
    );
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
    });
    const plexusLines = new THREE.LineSegments(edgesGeometry, linesMaterial);
    return { plexusPoints, plexusLines };
  }, []);

  useGSAP(
    () => {
      if (!canvasRef.current || !mainRef.current) return;

      const textContents = textContentsRef.current;
      const underlines = underlinesRef.current;
      const spotlight = spotlightRef.current;
      const card = cardRef.current;
      if (textContents.length === 0 || !spotlight || !card) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 8;

      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);

      scene.add(plexusPoints);
      scene.add(plexusLines);
      const pointsGeometry = plexusPoints.geometry as THREE.BufferGeometry;
      const linesGeometry = plexusLines.geometry as THREE.BufferGeometry;
      const pointsMaterial = plexusPoints.material;
      const linesMaterial = plexusLines.material;

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);
      const pointLight = new THREE.PointLight(0xffffff, 1.0);
      pointLight.position.set(5, 5, 5);
      scene.add(pointLight);

      const animate = () => {
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };
      animate();

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      // --- 2. إعداد الـ Timeline (لـ 4 خطوات) ---

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: mainRef.current,
          start: "top top",
          // --- 3. المدة = 400% (100% لكل عبارة) ---
          end: "+=400%",
          pin: true,
          scrub: 1.5,
        },
      });

      // --- إخفاء كل العناصر في البداية ---
      gsap.set(textContents, { opacity: 0, scale: 0.95, y: 50 });
      gsap.set(underlines, { scaleX: 0 });
      gsap.set(spotlight, { opacity: 0, scale: 0.5 });
      gsap.set(card, { opacity: 0, y: 50, scale: 0.95 });

      // --- الخطوة 1: (0% -> 25% من التمرير) ---
      tl.addLabel("step1")
        .to(card, { opacity: 1, scale: 1, y: 0, duration: 1 }, "step1")
        .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step1")
        .to(
          textContents[0],
          { opacity: 1, scale: 1, y: 0, duration: 0.8 },
          "step1+=0.3"
        )
        .to(
          underlines[0],
          { scaleX: 1, duration: 0.8, ease: "power2.out" },
          "step1+=0.6"
        )
        .to(camera.position, { z: 7, duration: 1 }, "step1")
        .to(
          [plexusPoints.rotation, plexusLines.rotation],
          { y: Math.PI * 0.4, x: 0.1, duration: 1 },
          "step1"
        );

      // --- الخطوة 2: (25% -> 50% من التمرير) ---
      tl.addLabel("step2", ">+0.5")
        .to(
          textContents[0],
          { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
          "step2"
        )
        .to(underlines[0], { scaleX: 0, duration: 0.3 }, "step2")
        .to(spotlight, { opacity: 0.3, scale: 0.8, duration: 0.5 }, "step2")

        .to(
          textContents[1],
          { opacity: 1, scale: 1, y: 0, duration: 1 },
          "step2+=0.5"
        )
        .to(
          underlines[1],
          { scaleX: 1, duration: 0.8, ease: "power2.out" },
          "step2+=0.8"
        )
        .to(spotlight, { opacity: 1, scale: 1.2, duration: 1 }, "step2+=0.5")

        .to(camera.position, { z: 6.5, duration: 1 }, "step2")
        .to(
          [plexusPoints.rotation, plexusLines.rotation],
          { y: Math.PI * 0.8, x: -0.1, duration: 1 },
          "step2"
        );

      // --- 4. الخطوة 3 (الجديدة): (50% -> 75% من التمرير) ---
      tl.addLabel("step3", ">+0.5")
        .to(
          textContents[1],
          { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
          "step3"
        )
        .to(underlines[1], { scaleX: 0, duration: 0.3 }, "step3")
        .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step3")

        .to(
          textContents[2],
          { opacity: 1, scale: 1, y: 0, duration: 1 },
          "step3+=0.5"
        )
        .to(
          underlines[2],
          { scaleX: 1, duration: 0.8, ease: "power2.out" },
          "step3+=0.8"
        )
        .to(spotlight, { opacity: 1, scale: 1, duration: 1 }, "step3+=0.5")

        .to(camera.position, { z: 6, duration: 1 }, "step3")
        .to(
          [plexusPoints.rotation, plexusLines.rotation],
          { y: Math.PI * 1.2, x: 0.3, duration: 1 },
          "step3"
        );

      // --- 5. الخطوة 4 (الأخيرة): (75% -> 100% من التمرير) ---
      tl.addLabel("step4", ">+0.5")
        .to(
          textContents[2],
          { opacity: 0, scale: 0.95, y: -50, duration: 0.5 },
          "step4"
        )
        .to(underlines[2], { scaleX: 0, duration: 0.3 }, "step4")
        .to(spotlight, { opacity: 0.3, scale: 0.9, duration: 0.5 }, "step4")

        .to(
          textContents[3],
          { opacity: 1, scale: 1, y: 0, duration: 1 },
          "step4+=0.5"
        )
        .to(
          underlines[3],
          { scaleX: 1, duration: 0.8, ease: "power2.out" },
          "step4+=0.8"
        )
        .to(spotlight, { opacity: 1, scale: 1.1, duration: 1 }, "step4+=0.5")

        .to(camera.position, { z: 5.5, duration: 1 }, "step4")
        .to(
          [plexusPoints.rotation, plexusLines.rotation],
          { y: Math.PI * 1.5, x: 0, duration: 1 },
          "step4"
        );

      // تنظيف
      return () => {
        window.removeEventListener("resize", onResize);
        if (renderer) renderer.dispose();

        if (pointsGeometry) pointsGeometry.dispose();
        if (Array.isArray(pointsMaterial)) {
          pointsMaterial.forEach((material) => material.dispose());
        } else {
          pointsMaterial.dispose();
        }
        if (linesGeometry) linesGeometry.dispose();
        if (Array.isArray(linesMaterial)) {
          linesMaterial.forEach((material) => material.dispose());
        } else {
          linesMaterial.dispose();
        }

        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    },
    { dependencies: [language] }
  );

  return (
    // --- 6. إصلاح المساحة الفارغة: الارتفاع = 100vh ---
    // (GSAP سيضيف 400vh من الـ pin padding)
    <section
      ref={mainRef}
      id="partners"
      className="relative"
      style={{ height: "100vh" }}
    >
      {/* الـ Canvas الخاص بـ Three.js (خلف كل شيء) */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full z-0"
      />

      {/* حاوية الكارت اللاصقة (فوق الـ Canvas) */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
        {/* --- تأثير الضوء (Spotlight) --- */}
        <div
          ref={spotlightRef}
          className="absolute w-[800px] h-[800px] bg-[var(--brand-primary)]/20 dark:bg-[var(--brand-primary)]/10 
                     rounded-full filter blur-[150px]
                     opacity-0 scale-50 z-20"
          style={{ willChange: "opacity, transform" }}
        />
        {/* --- الكارت الزجاجي *الواحد* والثابت --- */}
        <div
          ref={cardRef}
          className="absolute w-[90%] max-w-2xl h-auto 
                     bg-white/5 dark:bg-black/10 
                     backdrop-blur-md 
                     border border-white/10 dark:border-white/5 
                     rounded-2xl shadow-xl z-30
                     p-8 md:p-12
                     opacity-0"
          style={{ willChange: "opacity, transform" }}
        >
          {/* حاوية داخلية لتسهيل تحديد ارتفاع النصوص */}
          <div className="relative w-full h-80 text-center">
            {/* --- 7. عرض العبارات الأربعة --- */}
            {t.map((step, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) textContentsRef.current[index] = el;
                }}
                // هذا هو محتوى النص الذي يختفي ويظهر
                className="text-content absolute inset-0 flex flex-col justify-center items-center 
                           opacity-0"
                style={{ willChange: "opacity, transform" }}
              >
                <h2
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-glow)] dark:from-[var(--brand-primary)] dark:to-[var(--brand-glow)] text-center pb-4 leading-normal md:leading-normal"
                  style={{ textWrap: "balance" }}
                >
                  {step.title}
                </h2>

                <span
                  ref={(el) => {
                    if (el) underlinesRef.current[index] = el;
                  }}
                  className="underline-animator block h-[2px] w-1/3 mt-3 
                             bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent
                             transform scale-x-0 origin-center"
                  style={{ willChange: "transform" }}
                />

                <p
                  className="mt-6 text-lg md:text-xl text-[var(--muted-foreground)] dark:text-[var(--foreground)]/70 text-center"
                  style={{ textWrap: "balance" }}
                >
                  {step.text}
                </p>
              </div>
            ))}
          </div>{" "}
          {/* نهاية حاوية النصوص */}
        </div>{" "}
        {/* نهاية الكارت الزجاجي */}
      </div>
    </section>
  );
};

export default PartnersSection;
