import { guides } from "@/lib/guides";
import type { MetadataRoute } from "next";
import { allProducts } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/shop/", "/contact-us/", "/refund_returns/", "/about/", "/blog/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...guides.map(g => ({ url: `${site.url}/blog/${g.slug}/` })),
    ...allProducts.map((p) => ({ url: `${site.url}/${p.slug}/` })),
  ];
}
