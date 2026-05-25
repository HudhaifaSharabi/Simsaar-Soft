"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const WHATSAPP_NUMBER = "967784200010";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function FloatingWhatsAppButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Pulse animation using GSAP for a premium feel
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        scale: 1.5,
        opacity: 0,
        duration: 2,
        repeat: -1,
        ease: "power2.out",
      });
    }

    // Hover animation
    if (buttonRef.current) {
      const btn = buttonRef.current;
      
      const handleMouseEnter = () => {
        gsap.to(btn, {
          y: -5,
          scale: 1.05,
          duration: 0.3,
          ease: "back.out(1.7)",
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(btn, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      btn.addEventListener("mouseenter", handleMouseEnter);
      btn.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        btn.removeEventListener("mouseenter", handleMouseEnter);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  return (
    <a
      ref={buttonRef}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed z-[9999] flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] focus-visible:outline-none isolate"
      style={{ right: "1.5rem", bottom: "1.5rem" }}
    >
      {/* Outer pulsing ring */}
      <span 
        ref={ringRef}
        className="absolute inset-0 rounded-full border-2 border-[#25D366] opacity-60 pointer-events-none" 
      />
      
      {/* Background with luxury gradient */}
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#25D366] to-[#1da851] shadow-inner" />
      
      {/* Inner highlight for glassmorphism / premium feel */}
      <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent to-white/20" />

      {/* Icon */}
      <span className="relative z-10 flex items-center justify-center">
        <MessageCircle
          className="h-7 w-7 drop-shadow-md text-white"
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
