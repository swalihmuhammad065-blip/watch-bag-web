import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [65, 70, 75, 80],
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
  async redirects() {
    return [
      {
        source: "/checkout",
        destination: "/order",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
