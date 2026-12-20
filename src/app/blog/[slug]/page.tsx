import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import FeeCalculator from "@/components/FeeCalculator";
import { guides } from "@/lib/guides";
import { getProductById, priceLabel } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function readGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(g => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { title, description, slug, published } = await readGuide(props);
  const url = site.url + "/blog/" + slug + "/";
  return { title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", publishedTime: published, siteName: site.name } };
}

export default async function GuidePage(props: Props) {
  const g = await readGuide(props);
  const url = site.url + "/blog/" + g.slug + "/";
  const org = { "@type": "Organization", "@id": site.url + "/#organization", name: site.name, url: site.url + "/about/" };
  const schema = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: g.title, description: g.description,
      mainEntityOfPage: url, datePublished: g.published, author: org, publisher: org },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement:
      [["Home", site.url + "/"], ["Guides", site.url + "/blog/"], [g.title, url]].map(([name,item], i) =>
        ({ "@type": "ListItem", position: i+1, name, item })) },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <PageHero crumbs={[{label:"Guides", href:"/blog/"},{label:g.title}]} badge={g.topic} title={g.title} text={g.description} />
    <div className="container-xl grid items-start gap-12 pb-24 lg:grid-cols-[minmax(0,1fr)_300px]">
      <article className="min-w-0 max-w-3xl">
        <p className="mb-7 text-sm text-white/60">By <Link href="/about/" className="text-accent-soft">DotCloudShop</Link> · <time dateTime={g.published}>{new Date(g.published).toLocaleDateString("en-GB", {dateStyle:"long", timeZone:"UTC"})}</time></p>
        {g.slug === "virtual-card-fees" && <FeeCalculator />}
        {g.topic === "Comparison" && <div className="mb-10 rounded-2xl border border-white/10 bg-ink-card p-4 sm:p-6">
          <h2 className="heading text-xl">Account prices at DotCloudShop</h2>
          <p className="mt-2 text-sm text-white/65">USD per account. Servers, storage and other provider charges are separate.</p>
          <table className="mt-4 w-full text-left text-sm">
            <thead><tr className="text-white/55"><th className="py-3">Provider</th><th>Options</th><th className="text-right">Price</th></tr></thead>
            <tbody>{g.products.map(id => {
              const p = getProductById(id)!;
              return <tr key={id} className="border-t border-white/10">
                <th className="py-4 pr-2"><Link href={`/${p.slug}/`} className="text-accent-soft hover:underline">{p.headline}</Link></th>
                <td>{p.variants?.filter(v => v.inStock).length ?? 1}</td>
                <td className="text-right tabular-nums">{priceLabel(p)}</td>
              </tr>;
            })}</tbody>
          </table>
          <p className="mt-3 text-xs leading-relaxed text-white/60">Options count in-stock listings. Confirm eligibility and provider permission before payment.</p>
        </div>}
        {g.sections.map(s => <section key={s.heading} className="mb-9">
          <h2 className="heading mb-3 text-2xl">{s.heading}</h2>
          <p className="text-[16px] leading-8 text-white/75">{s.text}</p>
        </section>)}
        <h2 className="heading text-xl">Sources and further reading</h2>
        <ul className="mt-3 space-y-2">{g.sources.map(([label,href]) => <li key={href}><a className="text-accent-soft underline underline-offset-4" href={href}>{label}</a></li>)}</ul>
      </article>
      <aside className="rounded-2xl border border-white/10 bg-ink-card p-6 lg:sticky lg:top-28">
        <h2 className="heading mb-4 text-lg">Related products</h2>
        {g.products.map(id => {
          const p = getProductById(id)!;
          return <Link className="block border-t border-white/10 py-3 text-sm text-white/75 hover:text-accent-soft" key={id} href={`/${p.slug}/`}>{p.name} →</Link>;
        })}
        <Link className="mt-5 block text-sm font-semibold text-accent-soft" href="/blog/">All guides →</Link>
      </aside>
    </div>
  </>;
}
