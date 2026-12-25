import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the precompressed public assets without a runtime image optimizer.
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
