"use client";

import { useTheme } from "next-themes"; // 1. استيراد من المكتبة الجديدة
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import clsx from "clsx";
import { useEffect, useState } from "react";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme(); // 2. استخدام الهوك الجديد
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // إظهار زر وهمي بنفس الحجم أثناء التحميل
    return <div className={clsx("h-9 w-9 rounded-full", className)} />;
  }

  // 3. الدالة أصبحت أبسط
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  // determine actual theme after mount (supports `system` via resolvedTheme)
  const currentTheme = resolvedTheme ?? theme;
  const isDark = currentTheme === "dark";

  // button classes that visually change with theme
  const buttonClasses = clsx(
    "h-9 w-9 rounded-full transition-colors duration-200 relative flex items-center justify-center",
    className,
    isDark
      ? "bg-slate-900 text-yellow-300 ring-1 ring-slate-800"
      : "bg-white text-slate-900 ring-1 ring-slate-200"
  );

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={buttonClasses}
      aria-label={
        currentTheme === "light"
          ? "Switch to dark mode"
          : "Switch to light mode"
      }
    >
      {/* icon container so icons appear inside the button/shape */}
      <span className="relative inline-flex items-center justify-center h-5 w-5">
        {/* decorative background (circle) */}

        <Sun
          className={clsx(
            "relative z-10 h-4 w-4 transition-all duration-300",
            !isDark
              ? "opacity-100 scale-100 rotate-0"
              : "opacity-0 scale-75 -rotate-12"
          )}
        />

        <Moon
          className={clsx(
            "absolute z-10 h-4 w-4 transition-all duration-300",
            isDark
              ? "opacity-100 scale-100 rotate-0"
              : "opacity-0 scale-75 rotate-12"
          )}
        />
      </span>
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
