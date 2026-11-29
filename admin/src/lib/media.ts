import path from "node:path";

/** The website's public/blog folder, where blog pictures live. */
export const MEDIA_DIR = path.join(process.cwd(), "..", "client", "public", "blog");
