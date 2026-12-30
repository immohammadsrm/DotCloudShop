// One switch for both page metadata and HTTP headers.
const ALLOW_INDEXING = true;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Trailing-slash URLs (/shop/, /<slug>/, /refund_returns/ ...)
  trailingSlash: true,
  env: { NEXT_PUBLIC_INDEXING: String(ALLOW_INDEXING), MAIL_CHECK_BUILD: String(!!process.env.GMAIL_APP_PASSWORD?.trim()) },
  async headers() {
    const headers = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    const sources = ALLOW_INDEXING ? ["/cart/:path*", "/checkout/:path*", "/api/:path*"] : ["/:path*"];
    const rules = sources.map(source => ({ source, headers }));
    const revision = process.env.VERCEL_GIT_COMMIT_SHA;
    if (revision && /^[a-f0-9]{40}$/.test(revision)) {
      rules.push({ source: "/sitemap.xml", headers: [{ key: "X-Site-Revision", value: revision }] });
    }
    return rules;
  },
  async redirects() {
    return [
      // Product pages moved from /p/<slug>/ to /<slug>/ — keep old links and rankings working.
      { source: "/p/:slug", destination: "/:slug/", permanent: true },
    ];
  },
};

export default nextConfig;
