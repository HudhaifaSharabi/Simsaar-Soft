"use client";

import { useTransition } from "react";
import { Languages } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";

import { Button } from "@/components/ui/button";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  mode?: "nav" | "floating";
  className?: string;
};

const buildTargetPath = (
  pathname: string,
  targetLocale: Locale,
  search?: string | null,
) => {
  const segments = pathname.split("?")[0]?.split("/").filter(Boolean) ?? [];
  const hasLocale = locales.includes(segments[0] as Locale);
  const rest = hasLocale ? segments.slice(1) : segments;
  const trailing = rest.length ? `/${rest.join("/")}` : "";
  const query = search ? `?${search}` : "";
  return `/${targetLocale}${trailing || ""}${query}`;
};

export function LanguageSwitcher({
  mode = "nav",
  className,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() || `/${defaultLocale}`;
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = locales.includes(segments[0] as Locale)
    ? (segments[0] as Locale)
    : defaultLocale;
  const nextLocale: Locale = currentLocale === "en" ? "ar" : "en";

  const handleToggle = () => {
    startTransition(() => {
      const target = buildTargetPath(
        pathname,
        nextLocale,
        searchParams?.toString(),
      );
      router.push(target);
    });
  };

  const ariaLabel =
    currentLocale === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية";

  if (mode === "nav") {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleToggle}
        disabled={isPending}
        className={clsx(
          "h-9 w-9 rounded-full border border-white/15",
          "bg-white/10 hover:bg-white/20 text-white",
          "backdrop-blur-md transition",
          className,
        )}
        aria-live="polite"
        aria-label={ariaLabel}
      >
        <Languages className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={handleToggle}
      className={clsx(
        "fixed top-4 right-4 z-50",
        "rounded-full bg-background/75 backdrop-blur-md",
        "border-white/15 hover:border-white/30 text-foreground",
        className,
      )}
      aria-label={ariaLabel}
    >
      <Languages className="w-4 h-4 mr-2 opacity-80" />
      <span className="font-medium">
        {currentLocale === "en" ? "العربية" : "English"}
      </span>
    </Button>
  );
}

export default LanguageSwitcher;
