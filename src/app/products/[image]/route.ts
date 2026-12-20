import { createElement } from "react";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { allProducts, getProduct } from "@/lib/products";
import ProductPreview from "@/components/ProductPreview";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allProducts.map(({ slug }) => ({ image: slug + ".png" }));
}

export async function GET(_: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const product = getProduct(image.replace(/\.png$/, ""));
  if (!product || image !== product.slug + ".png") return new Response(null, { status: 404 });
  const logo = product.logo
    ? "data:image/png;base64," + (await readFile(join(process.cwd(), "public", product.logo))).toString("base64")
    : undefined;
  return new ImageResponse(createElement(ProductPreview, { product, logo }), { width: 1200, height: 630 });
}
