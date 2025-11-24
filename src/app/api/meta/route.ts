import { NextResponse } from "next/server";

import { posts } from "@/data/posts";
import { services } from "@/data/services";
import { BRAND_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/seo/constants";

export const revalidate = 3600;
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    name: BRAND_NAME,
    url: SITE_URL,
    description: "Tech-driven partner for web, apps, and growth across MENA.",
    languages: ["en", "ar"],
    services: services.map((service) => ({
      name: service.name,
      description: service.summary,
      url: `${SITE_URL}${service.href}`,
      deliverables: service.deliverables,
    })),
    articles: posts.map((post) => ({
      title: post.title,
      summary: post.summary ?? post.excerpt,
      url: `${SITE_URL}/${post.locale ?? "en"}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      language: post.locale ?? "en",
    })),
    social: SOCIAL_PROFILES,
    lastUpdated: new Date().toISOString(),
  });
}
