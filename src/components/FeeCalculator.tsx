"use client";

import { useState } from "react";
import Link from "next/link";
import { vccProducts, formatPrice } from "@/lib/products";

export default function FeeCalculator() {
  const [id, setId] = useState("vcc-100");
  const card = vccProducts.find(p => p.id === id) ?? vccProducts[0];
  return (
    <section className="mb-10 rounded-3xl border border-accent/25 bg-ink-card p-5 sm:p-8">
      <h2 className="heading mb-5 text-2xl">Virtual card fee calculator</h2>
      <label htmlFor="amount" className="text-sm text-white/75">Choose a loaded balance in USD</label>
      <select id="amount" className="mt-2 w-full rounded-xl border border-white/20 bg-ink p-3 text-white" value={id} onChange={e => setId(e.target.value)}>
        {vccProducts.map(p => <option key={p.id} value={p.id}>{p.headline}</option>)}
      </select>
      <dl aria-live="polite" className="my-5 divide-y divide-white/10">
        {([["Available to spend", card.balance], ["Creation fee", card.creationFee], ["Service fee", card.serviceFee], ["Order total", card.price]] as const).map(([label,amount]) =>
          <div key={label} className="flex justify-between py-3 text-white/75 last:text-lg last:font-semibold last:text-accent-soft">
            <dt>{label}</dt><dd>{formatPrice(amount ?? 0)}</dd>
          </div>)}
      </dl>
      <Link href={`/${card.slug}/`} className="btn-primary">View the {card.headline} card</Link>
    </section>
  );
}
