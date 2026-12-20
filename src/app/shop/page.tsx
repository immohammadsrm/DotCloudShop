import type { Metadata } from "next";
import { allProducts, cloudProducts, vccProducts } from "@/lib/products";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Shop Virtual Cards and Cloud Accounts",
  description: "Compare cloud account prices and virtual card balances. Check service fees, account options and provider requirements, then choose a product to review.",
  alternates: { canonical: "/shop/" },
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Shop" }]}
        badge={`All ${allProducts.length} · Virtual Cards ${vccProducts.length} · Cloud Accounts ${cloudProducts.length}`}
        title="Virtual Cards &"
        highlight="Cloud Accounts"
        text="Compare cloud account prices and virtual card balances. Check service fees, account options and provider requirements, then choose a product to review."
      />
      <section className="pb-20">
        <div className="container-xl">
          <ProductGrid products={allProducts} />
        </div>
      </section>
    </>
  );
}
