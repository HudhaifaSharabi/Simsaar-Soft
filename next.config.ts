import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/track-click",
        destination:
          "https://erpsys.simsaarsoft.com/api/method/simsaar.api.track_whatsapp_click",
      },
    ];
  },
};

export default nextConfig;
