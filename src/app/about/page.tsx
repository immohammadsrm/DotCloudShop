import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { cloudProducts, vccProducts } from "@/lib/products";
import { feedbackLink } from "@/lib/reviews";

export const metadata = {
  title: "About DotCloudShop | Orders, Support and Policies",
  description: "Find out what DotCloudShop sells, how orders and billing work, where to get help and how to share feedback about a purchase.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  const schema = {
    "@context": "https://schema.org", "@type": "AboutPage", url: site.url + "/about/",
    name: "About DotCloudShop", mainEntity: { "@id": site.url + "/#organization" },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <PageHero title="About" highlight="DotCloudShop" crumbs={[{label:"About"}]} badge="Our store" text="We list virtual cards and cloud accounts. Customers can compare USD prices, check purchase requirements and pay with cryptocurrency." />
    <div className="container-xl grid items-start gap-10 pb-24 lg:grid-cols-[minmax(0,1fr)_340px]">
      <article className="max-w-3xl space-y-9 text-[16px] leading-8 text-white/75">
        <section>
          <h2 className="heading mb-3 text-2xl">What we sell</h2>
          <p>We offer <Link className="text-accent-soft underline" href="/shop/#vcc">{vccProducts.length} virtual card balances</Link> and <Link className="text-accent-soft underline" href="/shop/#cloud">{cloudProducts.length} cloud and account listings</Link>. Our <Link className="text-accent-soft underline" href="/blog/">buying guides</Link> use the shop catalog for prices and link to provider documentation for eligibility and service details.</p>
          <p className="mt-3">A card’s loaded balance is the amount available for purchases. The checkout total includes fees. Check whether the merchant accepts your card type, location and intended transaction.</p>
          <p className="mt-3">For cloud products, resource usage and provider fees are separate. Provider names and logos identify the services discussed. They do not establish a partnership or reseller authorization. Confirm ownership, provider consent and eligibility directly before ordering.</p>
        </section>
        <section>
          <h2 className="heading mb-3 text-2xl">Delivery and support</h2>
          <p>Review the currency, payment network and delivery email before paying. Keep your order reference for support. Never send a password, API key, card security code or one-time code in a message.</p>
          <p className="mt-3">For cloud accounts, test access within 30 minutes of delivery and report problems immediately. The login warranty excludes later suspensions after successful login. Card refunds have separate conditions and deductions. Read the <Link className="text-accent-soft underline" href="/refund_returns/">refund and returns policy</Link> and ask us to confirm any product-specific coverage in writing.</p>
        </section>
        <section id="feedback" className="scroll-mt-28">
          <h2 className="heading mb-3 text-2xl">Share your experience</h2>
          <p>Tell us what worked and what went wrong. Include an order reference privately so we can match your purchase. Reviews require a confirmed order and your permission before publication. We publish only the agreed text and display name. You can request a correction or removal by email.</p>
          <a href={feedbackLink()} className="btn-outline mt-4">Email order feedback</a>
        </section>
        <section id="referrals" className="scroll-mt-28">
          <h2 className="heading mb-3 text-2xl">How we measure referrals</h2>
          <p>When a supported AI service identifies itself through a referring domain or campaign tag, we log the service name and the public page visited. This measurement adds no tracking cookie and excludes cart, checkout and API pages. Hosting logs may contain standard request metadata.</p>
        </section>
      </article>
      <aside className="space-y-4 rounded-3xl border border-white/10 bg-ink-card p-6 text-sm text-white/75">
        <h2 className="heading text-xl">Contact DotCloudShop</h2>
        <a className="block break-all text-accent-soft" href={"mailto:" + site.contact.email}>{site.contact.email}</a>
        <a className="block" href={site.contact.phoneHref}>{site.contact.phone}</a>
        <p>{site.contact.address}</p>
        <a className="block text-accent-soft" href={site.contact.telegram}>Telegram · {site.contact.telegramHandle}</a>
        <a className="block text-accent-soft" href={site.contact.whatsapp}>WhatsApp support</a>
        {site.profiles.map(p => <a className="block text-accent-soft" key={p.url} href={p.url}>{p.name}</a>)}
        <Link href="/contact-us/" className="btn-primary w-full">Contact support</Link>
      </aside>
    </div>
  </>;
}
