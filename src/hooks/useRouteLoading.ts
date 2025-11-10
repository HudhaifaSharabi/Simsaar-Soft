"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LoadingBus } from "@/components/loading/LoadingBus";

export function useRouteLoading() {
  const pathname = usePathname();
  const endedRef = useRef(false);

  useEffect(() => {
    if (!pathname) return;
    endedRef.current = false;
    LoadingBus.startRoute();
    return () => {
      if (!endedRef.current) {
        LoadingBus.endRoute();
        endedRef.current = true;
      }
    };
  }, [pathname]);

  const endRoute = useCallback(() => {
    if (!endedRef.current) {
      LoadingBus.endRoute();
      endedRef.current = true;
    }
  }, []);

  return { endRoute };
}
