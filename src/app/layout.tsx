import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ReactLenis } from "lenis/react";
import ScrollProgressSync from "@/components/ScrollProgressSync";
import TopProgress from "@/components/loading/TopProgress";
import GradientWash from "@/components/loading/GradientWash";
import LogoStrokeLoader from "@/components/loading/LogoStrokeLoader";

export const metadata: Metadata = {
  title: "Simsaar Soft",
  description: "Growth Partner for Tech, Ops, and Marketing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className="antialiased">
        <TopProgress />
        <GradientWash />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LogoStrokeLoader />
          <LanguageProvider>
            <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
              <ScrollProgressSync />
              {children}
            </ReactLenis>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
