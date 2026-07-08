import type { NextConfig } from "next";

// Set by the Pages workflow when deploying under a subpath
// (e.g. pxtroniwnl.github.io/portfolio-web). Empty for local dev.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
