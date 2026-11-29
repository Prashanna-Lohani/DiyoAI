import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The admin imports the website's content definitions from ../client.
  experimental: { externalDir: true },
};

export default nextConfig;
