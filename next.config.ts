import type { NextConfig } from "next";

const MEDIA_KIT_URL = "https://sheebaverse.media";

const nextConfig: NextConfig = {
  // The media kit and rate card moved to their own site.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/media-kit", destination: MEDIA_KIT_URL, permanent: true },
      { source: "/media-kit.html", destination: MEDIA_KIT_URL, permanent: true },
      { source: "/rate-card/:path*", destination: `${MEDIA_KIT_URL}/rate-card/:path*`, permanent: true },
    ];
  },
};

export default nextConfig;
