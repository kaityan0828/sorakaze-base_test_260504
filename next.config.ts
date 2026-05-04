import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Turbopack filesystem cache causes massive virtual memory usage (70GB+)
    // by memory-mapping SST files at startup. Disable until cache size is managed.
    turbopackFileSystemCacheForDev: false,

    // Load pages on-demand instead of preloading all pages into RAM at startup.
    preloadEntriesOnStart: false,

    // Reduce Webpack memory usage during builds (slight compile time increase).
    webpackMemoryOptimizations: true,
  },

  // Disable source maps in production to reduce build memory usage.
  productionBrowserSourceMaps: false,
};

export default nextConfig;
