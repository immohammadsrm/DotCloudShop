import { guideFor } from "@/lib/guides";
import { feedbackLink, reviews } from "@/lib/reviews";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { allProducts, formatPrice, getProduct, priceLabel } from "@/lib/products";
import { getArticle } from "@/lib/articles";
import { site } from "@/lib/site";
import ProductArticle from "@/components/ProductArticle";
import { ProviderTile } from "@/components/Icons";
import BuyBox from "@/components/BuyBox";
import ProductCard from "@/components/ProductCard";
import PlanCards from "@/components/PlanCards";
import ProductShowcase from "@/components/ProductShowcase";
import Reveal from "@/components/Reveal";
import AddToCartButton from "@/components/AddToCartButton";

type Props = { params: Promise<{ slug: string }> };

// Only the product slugs below exist at the root — any other URL is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const guide = getArticle(p.id);
  const title = guide?.meta.title ?? p.name;
  const description = guide?.meta.description ?? p.description;
  const url = site.url + "/" + p.slug + "/";
  const image = site.url + "/products/" + p.slug + ".png";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: site.name,
      images: [{ url: image, width: 1200, height: 630, alt: p.name + " at DotCloudShop" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const isVcc = p.category === "vcc";
  const variants = p.variants ?? [];
  const hasPlans = variants.some((x) => x.plan);
  const article = getArticle(p.id);
  const related = (article?.related ?? []).flatMap(id => allProducts.filter(product => product.id === id));
  const guide = guideFor(p.id);
  const customerReviews = reviews.filter(r => r.productId === p.id);
  const summary = article?.short ?? p.description;
  const url = site.url + "/" + p.slug + "/";
  const name = isVcc ? p.headline + " Virtual Card" : p.name;
  const specs: Array<[string, string]> = isVcc
    ? [
        ["Loaded balance", formatPrice(p.balance ?? 0)],
        ["Creation fee", formatPrice(p.creationFee ?? 0)],
        ["Service fee", formatPrice(p.serviceFee ?? 0)],
        ["Total price", formatPrice(p.price)],
        ["You receive", "Card number, expiry date & CVV"],
        ["Delivery", "Digital delivery after payment"],
        ["Payment", "BTC, USDT + more crypto"],
      ]
    : [
        ["Provider", p.provider],
        ["Price", priceLabel(p)],
        ["Options", variants.length > 1 ? `${variants.length} options` : variants[0]?.name ?? "Single account"],
        ["Includes", p.bullets.join(" · ")],
        ["Warranty", hasPlans ? "7 days replacement" : "Login warranty"],
        ["Payment", "BTC, USDT + more crypto"],
      ];

  const offer = (label: string, price: number, inStock: boolean, hasOption = false) => ({
    "@type": "Offer",
    name: label,
    priceCurrency: "USD",
    price,
    availability: "https://schema.org/" + (inStock ? "InStock" : "OutOfStock"),
    url: !hasOption ? url : url + "?option=" + encodeURIComponent(label),
    seller: { "@type": "Organization", "@id": site.url + "/#organization", name: site.name },
  });
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Product",
      "@id": url + "#product", url, name, sku: p.id, description: summary,
      image: site.url + "/products/" + p.slug + ".png",
      offers: variants.length > 1
        ? variants.map(v => offer(v.name, v.price, v.inStock, true))
        : offer(variants[0]?.name ?? name, p.price, variants[0]?.inStock ?? true),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: "Shop", item: site.url + "/shop/" },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      {/* overflow-clip (not overflow-hidden) so the sticky product image keeps working */}
      <section className="relative overflow-x-clip pb-14 pt-36 lg:pt-40">
        <div data-parallax="0.3" className="pointer-events-none absolute" style={{ top: "-20%", left: "-5%", width: 760, height: 600, background: `radial-gradient(circle, ${p.color}26 0%, transparent 65%)`, filter: "blur(80px)" }} />
        <div className="container-xl relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[12px] text-white/35">
            <Link href="/" className="hover:text-white">Home</Link> /
            <Link href="/shop/" className="hover:text-white">Shop</Link> /
            <span className="text-white/60">{name}</span>
          </nav>

          <div className="grid min-w-0 grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            {/* Visual */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ProductShowcase product={p} />
            </div>

            {/* Info + buy box */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <ProviderTile mono={p.mono} color={p.color} size="lg" logo={p.logo} alt="" />
                <p className="text-[13px] text-white/65">{p.provider}</p>
              </div>
              <h1 className="heading mb-3 text-[clamp(30px,3.6vw,46px)] font-black">
                {isVcc ? "Buy a " : "Buy "}
                <span className="text-gradient">{name}</span>
              </h1>
              <section aria-label="Product summary" className="mb-5">
                <p className="text-[15px] leading-relaxed text-white/75">{summary}</p>
                <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-white/10 py-3 text-sm">
                  <div><dt className="text-xs text-white/60">{isVcc ? "Total including fees" : "Account price"}</dt>
                    <dd className="mt-1 font-semibold text-accent-soft">{priceLabel(p)} USD</dd></div>
                  <div><dt className="text-xs text-white/60">{isVcc ? "Available to spend" : "In-stock options"}</dt>
                    <dd className="mt-1 font-semibold text-white">{isVcc ? p.headline : variants.length ? variants.filter(v => v.inStock).length : 1}</dd></div>
                </dl>
              </section>
              <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent-bright">
                {article && <a href="#guide-title">Buying guide</a>}
                {article && <a href="#faq">FAQs</a>}
                <Link href="/contact-us/">Contact support</Link>
              </div>
              {!isVcc && <p className="mb-5 text-sm leading-relaxed text-white/65">
                Confirm provider permission, regional access and billing responsibility before purchase.
                Login support does not guarantee an ownership transfer or continued access.
              </p>}
              <BuyBox product={p} />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing-plan cards */}
      {hasPlans && (
        <section className="pb-14">
          <div className="container-xl">
            <Reveal>
              <h2 className="heading mb-5 text-2xl md:text-3xl">Choose your <span className="text-gradient">plan</span></h2>
              <PlanCards product={p} />
            </Reveal>
          </div>
        </section>
      )}

      {/* All options & prices */}
      {!hasPlans && variants.length > 1 && (
        <section className="pb-14">
          <div className="container-xl">
            <Reveal>
              <h2 className="heading mb-5 text-2xl md:text-3xl">All options <span className="text-gradient">&amp; prices</span></h2>
              <div className="overflow-x-auto rounded-2xl border border-white/[0.06] bg-ink-card">
                <table className="w-full text-left text-[13px] max-sm:[&_td]:px-2 max-sm:[&_th]:px-2">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-[10px] uppercase tracking-[0.14em] text-white/30">
                      <th className="px-5 py-3 font-semibold">Option</th>
                      <th className="hidden px-5 py-3 font-semibold sm:table-cell">Regular</th>
                      <th className="px-5 py-3 text-right font-semibold">Price</th>
                      <th className="px-5 py-3 text-right font-semibold"><span className="sr-only">Add to cart</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {variants.map((x) => (
                      <tr key={x.name} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                        <td className="px-5 py-3">
                          <span className={`font-medium ${x.inStock ? "text-white/85" : "text-white/35 line-through"}`}>{x.name}</span>
                          {x.group && <span className="ml-2 hidden text-[11px] text-white/30 md:inline">{x.group}</span>}
                          {!x.inStock && <span className="ml-2 rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-semibold text-red-400">Sold out</span>}
                        </td>
                        <td className="hidden px-5 py-3 tabular-nums text-white/30 line-through sm:table-cell">{x.regular ? formatPrice(x.regular) : ""}</td>
                        <td className="font-display px-5 py-3 text-right font-bold tabular-nums" style={{ color: x.inStock ? "#fdba74" : "rgba(255,255,255,0.3)" }}>
                          {formatPrice(x.price)}
                        </td>
                        <td className="w-px whitespace-nowrap px-5 py-2.5 text-right">
                          <AddToCartButton id={p.id} option={x.name} inStock={x.inStock} productLabel={`${p.name} — ${x.name}`} variant={x.inStock ? "primary" : "outline"} className="!px-2.5 !py-2 !text-[11px] sm:!px-3.5" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Details + how to order */}
      <section className="pb-14">
        <div className="container-xl grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display mb-4 text-xl font-bold text-white">Details</h2>
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-card">
              <table className="w-full text-[13px]">
                <tbody>
                  {specs.map(([k, val]) => (
                    <tr key={k} className="border-b border-white/[0.04] last:border-0">
                      <td className="w-1/3 px-5 py-3 text-white/40">{k}</td>
                      <td className="px-5 py-3 font-medium text-white/85">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display mb-4 text-xl font-bold text-white">How to order</h2>
            <ol className="grid gap-3">
              {[
                ["01", variants.length > 1 ? "Choose an option" : "Review the price", isVcc ? "Check the loaded amount and fees before adding the card." : "Check what is included and confirm eligibility before ordering."],
                ["02", "Pay with crypto", "Review the payment currency, network and total at checkout."],
                ["03", "Receive details", isVcc ? "Check your delivery email for the card number, expiry and CVV." : "Check your email and test login within 30 minutes of delivery. Report issues immediately."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-ink-card p-4">
                  <span className="font-display text-[22px] font-black leading-none text-accent-bright">{n}</span>
                  <div>
                    <p className="mb-0.5 text-[14px] font-semibold text-white">{t}</p>
                    <p className="text-[12px] leading-relaxed text-white/45">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Long-form buyer's guide (src/content/articles) */}
      {article && <ProductArticle article={article} />}
      <section className="container-xl mb-16 grid items-start gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-ink-card p-6">
          <h2 className="heading mb-3 text-xl">Further reading</h2>
          <Link className="text-accent-soft hover:underline" href={`/blog/${guide.slug}/`}>{guide.title} →</Link>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{guide.description}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink-card p-6">
          <h2 className="heading mb-3 text-xl">{customerReviews.length ? "Customer reviews" : "Share your experience"}</h2>
          {customerReviews.map(r => <figure className="mb-4" key={r.displayName + r.published}>
            <blockquote>{r.text}</blockquote>
            <figcaption className="mt-2 text-sm text-white/65">{r.displayName} · {r.published}</figcaption>
          </figure>)}
          <p className="text-sm leading-relaxed text-white/65">Bought this product? We check orders privately and ask permission before publishing feedback.</p>
          <a href={feedbackLink(name)} className="mt-3 inline-block text-sm text-accent-soft hover:underline">Email a review →</a>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="heading text-2xl md:text-3xl">You may also <span className="text-gradient">like</span></h2>
            <Link href={isVcc ? "/shop/#vcc" : "/shop/#cloud"} className="flex items-center gap-1 text-[13px] font-semibold text-accent-bright">
              {isVcc ? "Compare virtual cards" : "Compare cloud accounts"} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
