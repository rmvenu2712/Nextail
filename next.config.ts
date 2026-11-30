import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
      },
    ],
  },
  experimental: {
    // generateStaticParams fans out to ~200 product pages; dummyjson's rate
    // limit can't absorb that many concurrent build-time requests, so cap
    // how many pages each worker renders in parallel. Paired with the retry
    // logic in lib/api/client.ts for the requests that still get a 429.
    staticGenerationMaxConcurrency: 4,
    staticGenerationMinPagesPerWorker: 50,
  },
};

export default nextConfig;
