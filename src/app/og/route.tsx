import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { BRAND_NAME, SITE_URL } from "@/lib/seo/constants";

export const runtime = "edge";

const INTER_FONT_URL = "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTcviYwY.woff2";
const NOTO_FONT_URL = "https://fonts.gstatic.com/s/notosansarabic/v17/oxygY4f8BW72JF4eUnV5dtTRx8Cq3uk.ttf";

const loadFont = async (url: string) => {
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) throw new Error("Failed to load font");
    return res.arrayBuffer();
  } catch {
    return undefined;
  }
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const titleParam = searchParams.get("title") || BRAND_NAME;
  const hasArabic = /[\u0600-\u06FF]/.test(titleParam);
  const fontData = await loadFont(hasArabic ? NOTO_FONT_URL : INTER_FONT_URL);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg,#080808,#0f0f0f 45%,#0b0d0f 100%)",
          color: "#f5f5f5",
          padding: "60px 80px",
          fontFamily: hasArabic ? "Noto Sans Arabic" : "Inter",
        }}
      >
        <div style={{ fontSize: 32, opacity: 0.8 }}>{SITE_URL.replace("https://", "")}</div>
        <div
          style={{
            fontSize: hasArabic ? 84 : 96,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: "90%",
            textTransform: "none",
          }}
        >
          {titleParam}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 32,
            width: "100%",
          }}
        >
          <div>{BRAND_NAME}</div>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "999px",
              padding: "14px 32px",
              fontSize: 28,
            }}
          >
            Tech · Ops · Growth
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fontData
        ? [
            {
              name: hasArabic ? "Noto Sans Arabic" : "Inter",
              data: fontData,
              weight: 700,
              style: "normal",
            },
          ]
        : [],
    },
  );
}
