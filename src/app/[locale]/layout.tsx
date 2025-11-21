
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";

import ScrollProgressSync from "@/components/ScrollProgressSync";
import GradientWash from "@/components/loading/GradientWash";
import LogoStrokeLoader from "@/components/loading/LogoStrokeLoader";
import TopProgress from "@/components/loading/TopProgress";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { getDictionary } from "@/lib/get-dictionary";
import { locales, normalizeLocale } from "@/lib/i18n";
import {
  generateMetadata as buildMetadata,
  getSeoValue,
} from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () =>
  locales.map((locale) => ({ locale }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dictionary = await getDictionary(normalizedLocale);
  const title = getSeoValue(dictionary, normalizedLocale, "seo.title");
  const description = getSeoValue(dictionary, normalizedLocale, "seo.description");
  const keywords = getSeoValue(dictionary, normalizedLocale, "seo.keywords")
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  return buildMetadata({
    title,
    description,
    path: `/${normalizedLocale}`,
    locale: normalizedLocale,
    keywords,
  });
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);

  return (
    <>
      <TopProgress />
      <GradientWash />
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
      >
        <LogoStrokeLoader />
        <LanguageProvider initialLanguage={normalizedLocale}>
          <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
            <ScrollProgressSync />
            {children}
          </ReactLenis>
        </LanguageProvider>
      </ThemeProvider>
    </>
  );
}
