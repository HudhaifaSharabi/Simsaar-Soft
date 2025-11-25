"use client";

import { useCallback, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollOptions = {
  trigger?: Element | string | null;
  start?: string;
  end?: string;
  once?: boolean;
  delay?: number;
  duration?: number;
  stagger?: number;
  y?: number;
  x?: number;
  scaleFrom?: number;
  scrub?: boolean | number;
};

const canAnimate = () => typeof window !== "undefined";

function useGsapEffect<T extends HTMLElement>(
  effect: (element: T) => gsap.Context | void
) {
  const ctxRef = useRef<gsap.Context | void>(undefined);

  const ref = useCallback(
    (node: T | null) => {
      ctxRef.current?.revert?.();
      ctxRef.current = undefined;

      if (!node || !canAnimate()) return;
      ctxRef.current = effect(node);
    },
    [effect]
  );

  useLayoutEffect(
    () => () => {
      ctxRef.current?.revert?.();
    },
    []
  );

  return ref;
}

export function useFadeIn(options: ScrollOptions = {}) {
  return useGsapEffect<HTMLElement>((el) =>
    gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: options.duration ?? 0.9,
          delay: options.delay ?? 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: options.trigger ?? el,
            start: options.start ?? "top 80%",
            end: options.end ?? "top 40%",
            once: options.once ?? true,
          },
        }
      );
    }, el)
  );
}

export function useFadeUp(options: ScrollOptions = {}) {
  return useGsapEffect<HTMLElement>((el) =>
    gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: options.y ?? 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: options.duration ?? 0.9,
          delay: options.delay ?? 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: options.trigger ?? el,
            start: options.start ?? "top 85%",
            end: options.end ?? "bottom 40%",
            once: options.once ?? true,
          },
        }
      );
    }, el)
  );
}

export function useScaleIn(options: ScrollOptions = {}) {
  return useGsapEffect<HTMLElement>((el) =>
    gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, scale: options.scaleFrom ?? 0.94 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: options.duration ?? 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: options.trigger ?? el,
            start: options.start ?? "top 85%",
            end: options.end ?? "bottom 40%",
            once: options.once ?? true,
          },
        }
      );
    }, el)
  );
}

export function useParallax<T extends HTMLElement = HTMLElement>(options: ScrollOptions = {}) {
  return useGsapEffect<T>((el) =>
    gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -10 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: options.trigger ?? el,
            start: options.start ?? "top bottom",
            end: options.end ?? "bottom top",
            scrub: options.scrub ?? true,
          },
        }
      );
    }, el)
  );
}

export function useStagger(options: ScrollOptions = {}) {
  return useGsapEffect<HTMLElement>((el) =>
    gsap.context(() => {
      const targets = Array.from(el.children) as HTMLElement[];
      if (!targets.length) return;
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: options.y ?? 24, x: options.x ?? 0 },
        {
          autoAlpha: 1,
          y: 0,
          x: 0,
          duration: options.duration ?? 0.8,
          ease: "power2.out",
          stagger: options.stagger ?? 0.12,
          scrollTrigger: {
            trigger: options.trigger ?? el,
            start: options.start ?? "top 80%",
            end: options.end ?? "bottom 30%",
            once: options.once ?? true,
          },
        }
      );
    }, el)
  );
}
