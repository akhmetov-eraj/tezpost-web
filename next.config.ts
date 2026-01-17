import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "api.tezpost.ru",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "api.tezpost.ru",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
