import type { ReactNode } from "react";

import { ThemeProvider } from "next-themes";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { defaultLocale } from "@/lib/i18n";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LanguageProvider initialLanguage={defaultLocale}>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
