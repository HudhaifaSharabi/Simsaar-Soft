"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Languages } from "lucide-react";
import clsx from "clsx";

/**
 * props:
 * - mode: "nav" | "floating"
 * - className: string
 */
const LanguageToggle = ({ mode = "nav", className }) => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  if (mode === "nav") {
    // نسخة مخصصة لشريط التنقل: أيقونة فقط، أنيقة
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleLanguage}
        className={clsx(
          "h-9 w-9 rounded-full border border-white/15",
          "bg-white/10 hover:bg-white/20 text-white",
          "backdrop-blur-md",
          className
        )}
        aria-label={
          language === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
        }
      >
        <Languages className="h-4 w-4" />
      </Button>
    );
  }

  // خيار بديل: زر عائم منفصل (لو رغبت)
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className={clsx(
        "fixed top-4 right-4 z-50",
        "rounded-full bg-background/75 backdrop-blur-md",
        "border-white/15 hover:border-white/30 text-foreground",
        className
      )}
    >
      <Languages className="w-4 h-4 mr-2 opacity-80" />
      <span className="font-medium">
        {language === "en" ? "العربية" : "English"}
      </span>
    </Button>
  );
};

export default LanguageToggle;
