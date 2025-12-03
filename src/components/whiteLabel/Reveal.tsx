"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  stagger?: number;
  y?: number;
  delay?: number;
  trigger?: string;
  once?: boolean;
  className?: string;
};

const Reveal = ({
  children,
  stagger = 0.12,
  y = 16,
  delay = 0,
  trigger,
  once = false,
  className,
}: RevealProps) => {
  const scope = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!scope.current) return;
      const elements = scope.current.querySelectorAll<HTMLElement>("[data-reveal-item]");
      if (!elements.length) return;

      gsap.fromTo(
        elements,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger,
          delay,
          scrollTrigger: {
            trigger: trigger ? scope.current.querySelector(trigger) ?? scope.current : scope.current,
            start: "top 80%",
            toggleActions: once ? "play none none none" : "play none none reverse",
          },
        }
      );
    },
    { scope }
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
};

export default Reveal;
