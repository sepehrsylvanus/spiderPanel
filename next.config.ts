import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.perfectcdn.com",
      },
    ],
  },
};

export default nextConfig;
