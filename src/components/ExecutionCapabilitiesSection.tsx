"use client";

import { useRef, useMemo, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import * as THREE from "three";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Magnet from "@/Animations/Magnet/Magnet";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const LOCAL_COPY = {
  ar: {
    intro: {
      title: "قدرات تنفيذ تعمل باسمك",
      subtext:
        "من الهوية وحتى الأنظمة الرقمية — ننفذ ما يراه عميلك كأنه خرج من داخل شركتك.",
    },
    panels: [
      {
        title: "الهوية التي تبدو ثابتة في كل ظهور",
        desc: "أنظمة تصميم وهوية بصرية تحافظ على اتساق العلامة عبر كل نقطة اتصال.",
        services: [
          "بناء الهوية البصرية",
          "تصميم الشعارات",
          "أنظمة الألوان والخطوط",
          "Brand Guidelines",
          "تصميم السوشال ميديا",
          "المواد التسويقية",
        ],
      },
      {
        title: "محتوى يحافظ على صورة العلامة",
        desc: "إنتاج بصري وتسويقي يعكس مستوى العلامة ويحافظ على اتساق ظهورها.",
        services: [
          "كتابة المحتوى",
          "Copywriting",
          "صناعة الأفكار الإعلانية",
          "كتابة السيناريو",
          "إدارة المحتوى",
          "التسويق بالمحتوى",
          "Email Marketing",
          "SEO Optimization",
        ],
      },
      {
        title: "إنتاج بصري يختصر المسافة بينك وبين العميل",
        desc: "تصوير وإنتاج مرئي يمنح العلامة حضورًا أكثر احترافية وتأثيرًا.",
        services: [
          "تصوير المنتجات",
          "تصوير الحملات",
          "Reels Production",
          "Video Editing",
          "Motion Visuals",
          "Commercial Shoots",
        ],
      },
      {
        title: "واجهات وتجارب رقمية تبدو أكبر من حجم الفريق",
        desc: "منصات رقمية وتجارب استخدام مصممة لتظهر بثبات وسلاسة واحترافية.",
        services: [
          "تصميم وتطوير المواقع",
          "Landing Pages",
          "UI/UX Systems",
          "المتاجر الإلكترونية",
          "Shopify",
          "Zid",
          "Salla",
          "WooCommerce",
          "تطوير التطبيقات",
        ],
      },
      {
        title: "أنظمة تشغيل تقلل الفوضى وتزيد السيطرة",
        desc: "حلول تشغيل وأنظمة ذكية تحول العمليات اليومية إلى تدفقات أكثر كفاءة وتنظيمًا.",
        services: [
          "CRM Systems",
          "Automation",
          "Workflow Systems",
          "Operational Dashboards",
          "Internal Platforms",
          "Smart Integrations",
          "Custom Software Solutions",
        ],
      },
    ],
    outro: {
      title: "كل ما يراه العالم من عملك… يمكن تنفيذه باسمك.",
      subtext:
        "شريك تنفيذ يعمل خلف الكواليس — بثبات، دقة، واتساق يشبه فريقك الداخلي.",
      cta: "ابدأ تقييم التنفيذ",
    },
  },
  en: {
    intro: {
      title: "Execution Capabilities Under Your Brand",
      subtext:
        "From branding to digital systems — we execute what your clients see, as if it came from inside your company.",
    },
    panels: [
      {
        title: "Identity That Remains Consistent in Every Appearance",
        desc: "Design systems and visual identity that maintain brand consistency across every touchpoint.",
        services: [
          "Visual Identity Creation",
          "Logo Design",
          "Color & Typography Systems",
          "Brand Guidelines",
          "Social Media Design",
          "Marketing Materials",
        ],
      },
      {
        title: "Content That Preserves Brand Image",
        desc: "Visual and marketing production that reflects the brand's level and maintains its consistency.",
        services: [
          "Content Writing",
          "Copywriting",
          "Ad Idea Generation",
          "Scriptwriting",
          "Content Management",
          "Content Marketing",
          "Email Marketing",
          "SEO Optimization",
        ],
      },
      {
        title: "Visual Production That Bridges the Gap with Your Client",
        desc: "Photography and visual production giving the brand a more professional and impactful presence.",
        services: [
          "Product Photography",
          "Campaign Photography",
          "Reels Production",
          "Video Editing",
          "Motion Visuals",
          "Commercial Shoots",
        ],
      },
      {
        title: "Digital Interfaces and Experiences That Look Bigger Than Your Team",
        desc: "Digital platforms and user experiences designed to appear stable, smooth, and professional.",
        services: [
          "Website Design & Dev",
          "Landing Pages",
          "UI/UX Systems",
          "E-Commerce Stores",
          "Shopify",
          "Zid",
          "Salla",
          "WooCommerce",
          "App Development",
        ],
      },
      {
        title: "Operating Systems That Reduce Chaos and Increase Control",
        desc: "Operational solutions and smart systems transforming daily operations into more efficient and organized flows.",
        services: [
          "CRM Systems",
          "Automation",
          "Workflow Systems",
          "Operational Dashboards",
          "Internal Platforms",
          "Smart Integrations",
          "Custom Software Solutions",
        ],
      },
    ],
    outro: {
      title: "Everything the world sees of your work… can be executed under your brand.",
      subtext:
        "An execution partner working behind the scenes — with consistency, precision, and alignment resembling your internal team.",
      cta: "Start Execution Assessment",
    },
  },
} as const;

export default function ExecutionCapabilitiesSection() {
  const { language } = useLanguage();
  const t = LOCAL_COPY[language === "ar" ? "ar" : "en"];
  const isAr = language === "ar";
  const router = useRouter();

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<SVGCircleElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);

  // Set up Three.js background
  const { points, lines } = useMemo(() => {
    const numVertices = 150;
    const vertices = [];
    for (let i = 0; i < numVertices; i++) {
      vertices.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        )
      );
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(vertices);
    const pMaterial = new THREE.PointsMaterial({
      color: 0xd4b87b,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const pts = new THREE.Points(geometry, pMaterial);

    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd4b87b,
      transparent: true,
      opacity: 0.08,
    });
    const lineGeo = new THREE.BufferGeometry();
    const lns = new THREE.LineSegments(lineGeo, lineMat);

    return { points: pts, lines: lns, vertices };
  }, []);

  useGSAP(
    () => {
      if (
        !containerRef.current ||
        !scrollWrapperRef.current ||
        !canvasRef.current ||
        panelsRef.current.length === 0
      )
        return;

      // THREE.JS SETUP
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

      scene.add(points);
      scene.add(lines);

      let frameId: number;
      const animate3D = () => {
        points.rotation.y += 0.0005;
        points.rotation.x += 0.0002;
        lines.rotation.y += 0.0005;
        lines.rotation.x += 0.0002;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate3D);
      };
      animate3D();

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      // HORIZONTAL SCROLL ANIMATION
      const panels = panelsRef.current;
      const totalWidth = panels.length * 100; // in vw

      gsap.set(scrollWrapperRef.current, {
        width: `${totalWidth}vw`,
        xPercent: isAr ? 0 : 0, 
      });

      // SVG Path length setup
      const pathLength = pathRef.current?.getTotalLength() || 0;
      if (pathRef.current) {
        gsap.set(pathRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${panels.length * 100}%`,
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
        },
      });

      // Move horizontally
      tl.to(scrollWrapperRef.current, {
        x: isAr ? `${100 * (panels.length - 1)}vw` : `-${100 * (panels.length - 1)}vw`,
        ease: "none",
      }, 0);

      // Animate SVG path and orb
      tl.to(
        pathRef.current,
        {
          strokeDashoffset: 0,
          ease: "none",
        },
        0
      );

      tl.to(
        orbRef.current,
        {
          motionPath: {
            path: pathRef.current as SVGPathElement,
            align: pathRef.current as SVGPathElement,
            alignOrigin: [0.5, 0.5],
          },
          ease: "none",
        },
        0
      );

      // Spotlight follows mouse
      const spotlight = spotlightRef.current;
      if (spotlight) {
        const onMouseMove = (e: MouseEvent) => {
          gsap.to(spotlight, {
            x: e.clientX - 300,
            y: e.clientY - 300,
            duration: 0.8,
            ease: "power3.out",
          });
        };
        window.addEventListener("mousemove", onMouseMove);
        return () => {
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("resize", onResize);
          cancelAnimationFrame(frameId);
          renderer.dispose();
          ScrollTrigger.getAll().forEach((st) => st.kill());
        };
      }
    },
    { dependencies: [language] }
  );

  return (
    <section
      id="execution-capabilities"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#080f0b] text-[#f0f0f0]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* 3D Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen"
      />

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(212,184,123,0.05)_0%,rgba(8,15,11,0.9)_80%)] pointer-events-none" />
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-[#d4b87b] opacity-5 blur-[150px] pointer-events-none z-0"
      />
      <div className="absolute inset-0 z-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

      {/* SVG Path Tracker */}
      <svg
        className="absolute top-1/2 left-0 w-[500vw] h-24 -translate-y-1/2 z-0 pointer-events-none opacity-30 hidden md:block"
        viewBox="0 0 5000 100"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M0,50 Q250,10 500,50 T1000,50 T1500,50 T2000,50 T2500,50 T3000,50 T3500,50 T4000,50 T4500,50 T5000,50"
          fill="none"
          stroke="#d4b87b"
          strokeWidth="2"
          className="vector-path"
        />
        <circle ref={orbRef} r="6" fill="#f0f0f0" className="drop-shadow-[0_0_10px_#d4b87b]" />
      </svg>

      {/* Horizontal Scroll Container */}
      <div ref={scrollWrapperRef} className="relative flex h-full will-change-transform z-10">
        
        {/* Intro Panel */}
        <div
          ref={(el) => {
            if (el) panelsRef.current[0] = el;
          }}
          className="w-screen h-full flex flex-col items-center justify-center px-6 md:px-20 shrink-0"
        >
          <div className="max-w-4xl text-center space-y-6">
            <h2 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-[#d4b87b] drop-shadow-[0_0_30px_rgba(212,184,123,0.2)] pb-4 leading-normal md:leading-normal">
              {t.intro.title}
            </h2>
            <p className="text-lg md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed">
              {t.intro.subtext}
            </p>
          </div>
        </div>

        {/* Dynamic Panels */}
        {t.panels.map((panel, idx) => (
          <div
            key={idx}
            ref={(el) => {
              if (el) panelsRef.current[idx + 1] = el;
            }}
            className="w-screen h-full flex items-center justify-center px-6 md:px-20 shrink-0"
          >
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              {/* Left/Right Text Content */}
              <div className="space-y-8 z-10">
                <span className="inline-block text-[#b89458] font-mono tracking-widest text-sm uppercase">
                  [ 0{idx + 1} // CAPABILITY ]
                </span>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white drop-shadow-md tracking-tight">
                  {panel.title}
                </h3>
                <p className="text-[#f0f0f0]/95 text-lg md:text-xl font-medium leading-loose">
                  {panel.desc}
                </p>
              </div>

              {/* Glassmorphism Services List */}
              <div className="relative p-8 md:p-12 rounded-[2rem] border border-[#d4b87b]/20 bg-[#253c3c]/10 backdrop-blur-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden group hover:border-[#d4b87b]/40 transition-colors duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4b87b]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <h4 className="text-xl font-bold text-[#d4b87b] mb-6">
                  {isAr ? "الخدمات المدمجة:" : "Services Included:"}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                  {panel.services.map((service, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-center space-x-3 space-x-reverse text-[#f0f0f0]/80 font-light"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b89458] shadow-[0_0_8px_#d4b87b]" />
                      <span className={isAr ? "mr-3" : "ml-3"}>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}

        {/* Outro Panel */}
        <div
          ref={(el) => {
            if (el) panelsRef.current[t.panels.length + 1] = el;
          }}
          className="w-screen h-full flex flex-col items-center justify-center px-6 md:px-20 shrink-0"
        >
          <div className="max-w-4xl text-center space-y-8 relative z-10 p-12 rounded-[3rem] border border-[#d4b87b]/10 bg-black/40 backdrop-blur-2xl shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              {t.outro.title}
            </h2>
            <p className="text-xl md:text-2xl text-[#f0f0f0]/70 font-light">
              {t.outro.subtext}
            </p>
            <div className="pt-8 flex justify-center">
              <Magnet padding={100} disabled={false} magnetStrength={20}>
                <div className="relative group">
                  <span className="absolute -inset-1 rounded-full blur-xl bg-[#d4b87b]/30 opacity-50 group-hover:opacity-100 transition duration-500" />
                  <Button
                    size="lg"
                    className="relative z-10 rounded-full px-12 py-8 text-xl bg-[#d4b87b] text-[#080f0b] font-bold hover:bg-[#b89458] shadow-[0_0_40px_rgba(212,184,123,0.3)] transition-all duration-300 border-none"
                    onClick={() => {
                      document.getElementById("final-cta")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    اطلب تواصلنا الآن
                  </Button>
                </div>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
