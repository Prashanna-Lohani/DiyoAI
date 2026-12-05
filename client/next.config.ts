import type { NextConfig } from "next";

const API_URL = (process.env.CMS_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Pictures uploaded in the admin live on the backend. Serving them from the
  // same /blog/uploads/… path keeps saved posts working with next/image.
  async rewrites() {
    return [{ source: "/blog/uploads/:file", destination: `${API_URL}/media/blog/uploads/:file` }];
  },
};

export default nextConfig;
