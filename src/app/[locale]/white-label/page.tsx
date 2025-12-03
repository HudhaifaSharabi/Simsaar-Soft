import type { Metadata } from "next";
import Hero from "@/components/whiteLabel/Hero";
import WhyWhiteLabel from "@/components/whiteLabel/WhyWhiteLabel";
import HowItWorks from "@/components/whiteLabel/HowItWorks";
import WhatCanBeWL from "@/components/whiteLabel/WhatCanBeWL";
import WhySimSaar from "@/components/whiteLabel/WhySimSaar";
import CTASection from "@/components/whiteLabel/CTASection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { buildSchema } from "@/lib/whiteLabelSchema";
import { normalizeLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo/constants";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const description =
    normalizedLocale === "ar"
      ? "نظام تنفيذ White-Label صامت يسلّم مخرجات متسقة وتشبه هويتك باسمك."
      : "A silent white-label execution system delivering consistent, brand-aligned output under your name.";

  return {
    title: "White-Label Execution — Delivered Under Your Brand | SimSaar",
    description,
    alternates: {
      canonical: `/${normalizedLocale}/white-label`,
    },
    openGraph: {
      title: "White-Label Execution — Delivered Under Your Brand | SimSaar",
      description,
      url: `${SITE_URL}/${normalizedLocale}/white-label`,
      images: [{ url: "/og?title=White-Label Execution" }],
    },
  };
};

const WhiteLabelPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const normalizedLocale = normalizeLocale(locale);
  const description =
    normalizedLocale === "ar"
      ? "نظام تنفيذ White-Label صامت يسلّم مخرجات متسقة وتشبه هويتك باسمك."
      : "A silent white-label execution system delivering consistent, brand-aligned output under your name.";

  const url = `${SITE_URL}/${normalizedLocale}/white-label`;
  const schema = buildSchema({
    url,
    title: "White-Label Execution — Delivered Under Your Brand | SimSaar",
    description,
  });

  return (
    <div className="bg-[#171e19] text-white">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Hero />
        <WhyWhiteLabel />
        <HowItWorks />
        <WhatCanBeWL />
        <WhySimSaar />
        <CTASection />
      <Footer />
    </div>
  );
};

export default WhiteLabelPage;
