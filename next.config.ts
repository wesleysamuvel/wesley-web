import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "preview-chat-9454b2eb-d753-424b-be56-23493c5130f9.space-z.ai",
    "*.space-z.ai",
  ],
};

export default nextConfig;
