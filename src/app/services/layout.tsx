import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";

import ScrollProgressSync from "@/components/ScrollProgressSync";
import GradientWash from "@/components/loading/GradientWash";
import LogoStrokeLoader from "@/components/loading/LogoStrokeLoader";
import TopProgress from "@/components/loading/TopProgress";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function ServicesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <TopProgress />
      <GradientWash />
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <LogoStrokeLoader />
        <LanguageProvider initialLanguage="en">
          <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
            <ScrollProgressSync />
            {children}
          </ReactLenis>
        </LanguageProvider>
      </ThemeProvider>
    </>
  );
}
