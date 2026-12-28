import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // The rate card is reachable by direct link only; this also covers its PDFs.
    return [
      {
        source: "/rate-card/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/media-kit.html", destination: "/media-kit", permanent: true },
    ];
  },
};

export default nextConfig;
