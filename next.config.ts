import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // Ignore typescript build errors to prevent the TS build worker from triggering SWC WASM crashes on Windows
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ignore lint errors during build to prevent build worker crashes
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
