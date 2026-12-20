import { guides } from "@/lib/guides";
import { cloudProducts, vccProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const link = (title: string, path: string) => "- [" + title + "](" + site.url + path + ")";
  return new Response([
    "# " + site.name, "", "> " + site.description,
    "", "Prices are in USD. Account access, cloud usage and promotional credit eligibility are separate. Consult the product and provider terms.",
    "", "## Store", "", link("About and contact information", "/about/"), link("Catalog", "/shop/"),
    link("Customer support", "/contact-us/"), link("Refund and returns policy", "/refund_returns/"),
    "", "## Guides", "", link("All guides", "/blog/"), ...guides.map(g => link(g.title, "/blog/" + g.slug + "/")),
    "", "## Cloud and marketplace listings", "", ...cloudProducts.map(p => link(p.name, "/" + p.slug + "/")),
    "", "## Virtual cards", "", ...vccProducts.map(p => link(p.headline + " virtual card", "/" + p.slug + "/")), "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
