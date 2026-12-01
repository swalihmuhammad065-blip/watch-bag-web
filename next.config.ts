import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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
