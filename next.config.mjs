// One switch for both page metadata and HTTP headers.
const ALLOW_INDEXING = false;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Trailing-slash URLs (/shop/, /<slug>/, /refund_returns/ ...)
  trailingSlash: true,
  env: { NEXT_PUBLIC_INDEXING: String(ALLOW_INDEXING) },
  async headers() {
    const headers = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    const sources = ALLOW_INDEXING ? ["/cart/:path*", "/checkout/:path*", "/api/:path*"] : ["/:path*"];
    return sources.map(source => ({ source, headers }));
  },
  async redirects() {
    return [
      // Product pages moved from /p/<slug>/ to /<slug>/ — keep old links and rankings working.
      { source: "/p/:slug", destination: "/:slug/", permanent: true },
    ];
  },
};

export default nextConfig;
