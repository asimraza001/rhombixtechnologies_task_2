import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.deezer.com",
      },
      {
        protocol: "https",
        hostname: "cdns-images.dzcdn.net", // Deezer uses this for album covers too
      },
    ],
  },
};
export default nextConfig;
