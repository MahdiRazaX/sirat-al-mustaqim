import type { NextConfig } from "next";

const config: NextConfig = {
  ...(process.env.SIRAT_STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
