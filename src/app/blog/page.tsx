import Link from "next/link";
import { ArrowUpRight, Calculator, Columns3, ShieldCheck, Wallet } from "lucide-react";
import PageHero from "@/components/PageHero";
import { guides } from "@/lib/guides";

export const metadata = {
  title: "Cloud Comparisons and Virtual Card Guides",
  description: "Compare cloud providers, check account permissions and estimate virtual card fees using DotCloudShop prices and links to provider documentation.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  return <>
    <PageHero crumbs={[{ label: "Guides" }]} badge="DotCloudShop guides" title="Compare options." highlight="Check the costs." text="Explore cloud hosting, account access and card fees with worked examples and links to the original terms." />
    <section className="container-xl pb-24">
      {["Comparison", "Guides"].map(group => (
        <div key={group} className="mb-12">
          <h2 className="heading mb-5 text-2xl">{group === "Comparison" ? "Cloud provider comparisons" : "Buying guides and tools"}</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.filter(g => (group === "Comparison") === (g.topic === "Comparison")).map(g => {
              const Icon = g.topic === "Comparison" ? Columns3 : g.topic === "Account access" ? ShieldCheck : g.slug === "virtual-card-fees" ? Calculator : Wallet;
              return <Link key={g.slug} href={`/blog/${g.slug}/`} className="group flex flex-col rounded-3xl border border-white/10 bg-ink-card p-6 transition hover:border-accent/60">
                <div className="mb-6 flex items-center justify-between"><Icon className="h-6 w-6 text-accent-bright" /><ArrowUpRight className="w-5 text-white/45 group-hover:text-accent" /></div>
                <h3 className="font-display mb-3 text-xl font-bold text-white">{g.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-white/65">{g.description}</p>
                <span className="mt-5 text-sm font-semibold text-accent-soft">{g.topic === "Comparison" ? "Compare providers" : g.slug === "virtual-card-fees" ? "Calculate fees" : "Read guide"} →</span>
              </Link>;
            })}
          </div>
        </div>
      ))}
    </section>
  </>;
}
