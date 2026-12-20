import { NextResponse, type NextRequest } from "next/server";
import { guides } from "./lib/guides";
import { allProducts } from "./lib/products";

const publicPaths = new Set([
  "/", "/about/", "/shop/", "/contact-us/", "/refund_returns/", "/blog/",
  ...guides.map(g => "/blog/" + g.slug + "/"),
  ...allProducts.map(p => "/" + p.slug + "/"),
]);

const sources = [
  ["ChatGPT", "chatgpt.com", "chat.openai.com"],
  ["Perplexity", "perplexity.ai"],
  ["Copilot", "copilot.microsoft.com"],
  ["Gemini", "gemini.google.com"],
  ["Claude", "claude.ai"],
  ["Grok", "grok.com"],
] as const;

// Only attribute document landings. Search engines don't reliably distinguish
// ordinary results from AI summaries, so generic Google and Bing traffic is excluded.
export function middleware(request: NextRequest) {
  const { pathname: path, searchParams } = request.nextUrl;
  if (request.method === "GET" && publicPaths.has(path)
      && request.headers.get("accept")?.includes("text/html")
      && !request.headers.has("rsc") && !request.headers.has("next-router-prefetch")
      && !/bot|crawler|spider/i.test(request.headers.get("user-agent") ?? "")) {
    let host = "";
    try { host = new URL(request.headers.get("referer") || "").hostname; } catch { /* Missing or opaque referrer */ }
    const tag = searchParams.get("utm_source")?.toLowerCase();
    const referrer = sources.find(([, ...domains]) => domains.some(d => host === d || host.endsWith("." + d)));
    const source = referrer ?? sources.find(([name, ...domains]) => tag === name.toLowerCase() || domains.some(d => tag === d));
    if (source) {
      console.info(JSON.stringify({ event: "ai_referral", source: source[0], path, via: referrer ? "referrer" : "utm" }));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/|products/|logos/|cart/|checkout/|.*\\..*).*)"],
};
