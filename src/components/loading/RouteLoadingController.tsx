"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { LoadingBus } from "@/components/loading/LoadingBus";

const ROUTE_FADE_TIMEOUT = 900;
const isEventRoute = (pathname: string) => {
  const normalized =
    pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return normalized === "/event" || normalized.endsWith("/event");
};

export function RouteLoadingController() {
  const pathname = usePathname();
  const mountedRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!pathname) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isEventRoute(pathname)) {
      LoadingBus.endRoute();
      return;
    }

    LoadingBus.startRoute();
    timerRef.current = setTimeout(() => {
      LoadingBus.endRoute();
      timerRef.current = null;
    }, ROUTE_FADE_TIMEOUT);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      LoadingBus.endRoute();
    };
  }, []);

  return null;
}

export default RouteLoadingController;
