import type { Metadata } from "next";
import "./globals.css";
import type { ReactNode } from "react";

import { RouteLoadingController } from "@/components/loading/RouteLoadingController";
import { StructuredData } from "@/components/seo/StructuredData";
import { normalizeLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo/constants";
import { getGlobalStructuredData } from "@/lib/seo";

const globalSchemas = getGlobalStructuredData();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "google-site-verification-code",
    other: {
      "msvalidate.01":
        process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "bing-site-verification-code",
      facebook: "6f4tx3a6qyym37j6qtdwue7tl9v9sa",
    },
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale?: string }>;
}) {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const dir = normalizedLocale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={normalizedLocale} dir={dir} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="video"
          type="video/mp4"
          href="/videos/forward.mp4"
          fetchPriority="high"
        />
        <StructuredData id="ld-global" data={globalSchemas} />
      </head>
      <body>
        <RouteLoadingController />
        {children}
      </body>
    </html>
  );
}
