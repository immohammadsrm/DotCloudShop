"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";

/** Pricing-plan cards for products whose variants carry plan details. */
export default function PlanCards({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(p.variants ?? []).map((x) => {
        const plan = x.plan;
        if (!plan) return null;
        const done = added === x.name;
        return (
          <div
            key={x.name}
            className="relative flex flex-col overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            style={{
              background: plan.featured ? "linear-gradient(215deg, rgba(249,115,22,0.22), #131216 55%)" : "#131216",
              border: plan.featured ? "1px solid rgba(249,115,22,0.5)" : "1px solid rgba(255,255,255,0.08)",
              boxShadow: plan.featured ? "0 0 50px -14px rgba(249,115,22,0.45)" : "none",
            }}
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/20 blur-md" />
            {plan.ribbon && (
              <span className="absolute right-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase text-black" style={{ background: "linear-gradient(90deg,#fdba4d,#f97316)" }}>
                {plan.ribbon}
              </span>
            )}

            <div className="relative flex items-center gap-3">
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[12px] font-bold text-accent-soft">
                {plan.tile}
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-green-400">{plan.tier}</p>
                <h3 className="font-display text-[19px] font-bold text-white">{x.name}</h3>
              </div>
            </div>
            <p className="relative mt-4 border-b border-white/[0.08] pb-5 text-[13px] text-white/50">{plan.text}</p>

            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-[36px] font-black leading-none tabular-nums text-accent-soft">{formatPrice(x.price)}</span>
              <span className="text-[12px] text-white/45">per account</span>
            </p>

            <ul className="my-5 flex flex-1 flex-col gap-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-[13px] text-white/80">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/20">
                    <Check className="h-2.5 w-2.5 text-accent-bright" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              type="button"
              disabled={!x.inStock}
              aria-label={`Add to cart: ${p.name}, ${x.name}`}
              onClick={() => {
                add(p.id, 1, x.name);
                setAdded(x.name);
                setTimeout(() => setAdded((cur) => (cur === x.name ? null : cur)), 1800);
              }}
              className={`${plan.featured ? "btn-primary" : "btn-outline"} h-11 w-full`}
            >
              <span>{!x.inStock ? "Sold out" : done ? "Added to cart" : "Add to Cart"}</span>
              {done ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        );
      })}
    </div>
  );
}
