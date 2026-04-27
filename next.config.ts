import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  images: {
    remotePatterns: [
      { hostname: "ui-avatars.com" },
      { hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
