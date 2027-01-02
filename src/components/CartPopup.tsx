"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { ArrowRight, Check, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { formatPrice } from "@/lib/products";
import type { CartContextValue } from "./CartProvider";
import { ProviderTile } from "./Icons";

interface Props {
  cart: CartContextValue;
  addedKey: string;
  onDismiss: () => void;
}

export default function CartPopup({ cart, addedKey, onDismiss }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { items, subtotal, count, setQty, remove } = cart;
  const added = items.find(i => i.key === addedKey);
  const rows = added ? [added, ...items.filter(i => i !== added)] : items;

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    window.addEventListener("popstate", onDismiss);
    return () => {
      window.removeEventListener("popstate", onDismiss);
      node.close();
    };
  }, [onDismiss]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cart-title"
      className="cart-popup m-auto w-[min(32rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl border border-white/15 bg-ink-card p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}
    >
      <div className="flex max-h-[calc(100dvh-3rem)] flex-col">
        <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-accent/10 px-4 py-4 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-bright">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <h2 id="cart-title" className="font-display text-xl font-bold">Your cart</h2>
          <span className="text-xs text-white/60" aria-live="polite">{count} {count === 1 ? "item" : "items"}</span>
          <button type="button" aria-label="Close cart" onClick={onDismiss} className="ml-auto rounded-xl p-2 text-white/70 hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        {count > 0 ? (
          <>
            <ul className="min-h-0 divide-y divide-white/10 overflow-y-auto overscroll-contain px-4 sm:px-6">
              {rows.map(({ key, product, qty, variant, unit }) => {
                const label = [product.name, variant].filter(Boolean).join(", ");
                return (
                  <li key={key} className="flex items-start gap-3 py-5">
                    <ProviderTile mono={product.mono} color={product.color} logo={product.logo} />
                    <div className="min-w-0 flex-1">
                      {key === addedKey && <p className="mb-1 flex items-center gap-1 text-xs font-semibold text-green-400"><Check className="h-4 w-4" /> Added to cart</p>}
                      <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-display font-bold">
                        <h3>{product.name}</h3>
                        <span className="tabular-nums">{formatPrice(unit * qty)}</span>
                      </div>
                      {variant && <p className="mt-1 text-sm text-accent-soft">{variant}</p>}
                      <p className="mt-1 text-xs text-white/65">{formatPrice(unit)} each{qty === 100 && " · Limit reached"}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.03]">
                          <button type="button" aria-label={`Decrease quantity for ${label}`} disabled={qty <= 1} onClick={() => setQty(key, qty - 1)} className="p-3 hover:text-accent-bright disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                          <span className="w-7 text-center text-sm tabular-nums">{qty}</span>
                          <button type="button" aria-label={`Increase quantity for ${label}`} disabled={qty >= 100} onClick={() => setQty(key, qty + 1)} className="p-3 hover:text-accent-bright disabled:opacity-30"><Plus className="h-4 w-4" /></button>
                        </div>
                        <button type="button" aria-label={`Remove ${label}`} onClick={() => remove(key)} className="rounded-lg p-3 text-white/60 hover:bg-red-400/10 hover:text-red-300"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-white/10 bg-white/[0.02] p-4 sm:px-6 sm:py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-white/75">Subtotal (USD)</span>
                <strong aria-live="polite" className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</strong>
              </div>
              <Link href="/checkout/" onClick={onDismiss} className="btn-primary h-12 w-full !text-sm">
                Proceed to checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-2 flex flex-wrap items-center justify-between text-[13px] font-semibold">
                <button type="button" onClick={onDismiss} className="py-2 text-white/70 hover:text-white">Continue shopping</button>
                <Link href="/cart/" onClick={onDismiss} className="py-2 text-accent-soft hover:underline">View cart</Link>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-5 p-6 text-center">
            <p>Your cart is empty.</p>
            <button type="button" onClick={onDismiss} className="btn-primary">Continue shopping</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
