"use client";

import { useEffect } from "react";
import { CLARITY_PROJECT_ID } from "@/lib/event-tracking";

export function EventTracking() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const win = window as typeof window & {
      __clarityInitialized?: boolean;
    };

    if (win.__clarityInitialized) {
      return;
    }

    (function (
      c: typeof window & { [key: string]: unknown },
      l: Document,
      a: string,
      r: "script",
      i: string,
      t?: HTMLScriptElement,
      y?: Element | null,
    ) {
      c[a] =
        c[a] ||
        function (...args: unknown[]) {
          const clarityFn = c[a] as { q?: unknown[] };
          clarityFn.q = clarityFn.q || [];
          clarityFn.q.push(args);
        };
      t = l.createElement(r);
      t.async = true;
      t.src = `https://www.clarity.ms/tag/${i}`;
      y = l.getElementsByTagName(r)[0];
      if (y?.parentNode) {
        y.parentNode.insertBefore(t, y);
      } else {
        l.head.appendChild(t);
      }
    })(
      window as typeof window & { [key: string]: unknown },
      document,
      "clarity",
      "script",
      CLARITY_PROJECT_ID,
    );

    win.__clarityInitialized = true;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const win = window as typeof window & {
      snaptr?: (...args: unknown[]) => void;
      __snapPixelInitialized?: boolean;
    };

    type SnaptrFn = ((...args: unknown[]) => void) & {
      handleRequest?: (...args: unknown[]) => void;
      queue: unknown[];
    };

    (function (e: typeof window, t: Document, n: string) {
      if ((e as typeof win).snaptr) {
        return;
      }
      const a: SnaptrFn = function (...args: unknown[]) {
        if (a.handleRequest) {
          a.handleRequest(...args);
        } else {
          a.queue.push(args);
        }
      };
      (e as typeof win).snaptr = a;
      a.queue = [];
      const s = "script";
      const r = t.createElement(s);
      r.async = true;
      r.src = n;
      const u = t.getElementsByTagName(s)[0];
      if (u?.parentNode) {
        u.parentNode.insertBefore(r, u);
      } else {
        t.head.appendChild(r);
      }
    })(window, document, "https://sc-static.net/scevent.min.js");

    if (!win.snaptr) {
      return;
    }

    if (!win.__snapPixelInitialized) {
      win.snaptr("init", "4fe385b8-18df-485d-b0bc-f15d29698e02");
      win.__snapPixelInitialized = true;
    }

    win.snaptr("track", "PAGE_VIEW");
  }, []);

  return null;
}
