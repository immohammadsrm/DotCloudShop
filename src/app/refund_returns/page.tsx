import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, CircleAlert, Cloud, CreditCard, Headphones } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund and Returns Policy",
  description: "Refund and returns policy for DotCloudShop cloud accounts and virtual cards.",
  alternates: { canonical: "/refund_returns/" },
};

const policies = [
  {
    title: "Cloud Accounts",
    id: "cloud-accounts",
    icon: Cloud,
    rows: [
      {
        label: "Login warranty",
        text: <>Cloud accounts come with a login warranty only. You must log in within <strong>30 minutes of delivery</strong>.</>,
      },
      {
        label: "Reporting a problem",
        text: <>Any login issue must be reported within the warranty period. After a successful login, we are not responsible for later suspensions or other problems.</>,
      },
      {
        label: "Late delivery",
        text: <>If we miss the delivery time, you receive a <strong>full refund within 24 hours</strong>.</>,
      },
    ],
  },
  {
    title: "Virtual Cards",
    id: "virtual-cards",
    icon: CreditCard,
    rows: [
      {
        label: "Refund amount",
        text: <>If a card fails on the buyer's side, the creation fee and 10% of the loaded funds are deducted, so you receive <strong>90% of the main balance</strong>.</>,
      },
      {
        label: "Verification",
        text: <>Refunds are issued only after verification.</>,
      },
      {
        label: "Merchant restrictions",
        text: <>Restrictions set by merchants are not our responsibility.</>,
      },
    ],
  },
];

const notices = [
  "Making a purchase means you agree to these terms.",
  "Disputes raised after purchase are not accepted.",
  "Refunds can be refused for terms violations or misleading information.",
];

export default function RefundPage() {
  return (
    <div className="container-xl pb-20 pt-36 lg:pt-40">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/60">
        <Link href="/" className="hover:text-white">Home</Link>
        <ChevronRight aria-hidden className="h-3.5 w-3.5" />
        <span aria-current="page" className="text-white/80">Refund Policy</span>
      </nav>
      <h1 className="heading text-[clamp(32px,4vw,50px)] font-black">
        Refund and Returns <span className="text-gradient">Policy</span>
      </h1>
      <p className="mb-8 mt-4 text-[15px] leading-6 text-white/70">
        This policy covers both cloud accounts and virtual cards purchased from DotCloudShop.
      </p>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {policies.map(({ title, id, icon: Icon, rows }) => (
          <section key={id} aria-labelledby={id} className="overflow-hidden rounded-3xl border border-white/10 bg-ink-card lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
            <div className="relative flex items-center gap-4 overflow-hidden border-b border-orange-300/15 bg-gradient-to-r from-accent/15 to-transparent px-5 py-6 sm:px-8 sm:py-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent-bright">
                <Icon aria-hidden className="h-6 w-6" />
              </span>
              <h2 id={id} className="font-display text-xl font-bold text-white sm:text-2xl">{title}</h2>
              <div aria-hidden className="absolute -right-1 hidden h-32 w-44 items-center justify-center text-accent-bright sm:flex">
                {[88, 124, 160].map(size => (
                  <span key={size} className="absolute rotate-[-22deg] rounded-full border border-accent/20" style={{ width: size, height: size * 0.58 }} />
                ))}
                <Icon className="h-12 w-12 -rotate-12 opacity-40" strokeWidth={1.2} />
                <span className="absolute right-7 top-7 h-1.5 w-1.5 rounded-full bg-accent-bright shadow-[0_0_10px_#f97316]" />
              </div>
            </div>
            {rows.map(({ label, text }) => (
              <div key={label} className="mx-5 border-b border-white/[0.08] py-5 last:border-0 sm:mx-8 sm:py-6">
                <h3 className="font-display mb-1.5 text-[17px] font-bold text-white">{label}</h3>
                <p className="text-[15px] leading-6 text-white/70 [text-wrap:pretty] [&_strong]:font-semibold [&_strong]:text-accent-soft">{text}</p>
              </div>
            ))}
          </section>
        ))}
      </div>

      <section aria-labelledby="notice" className="mt-6 rounded-3xl border border-amber-400/20 bg-[#1c1713] p-5 sm:p-8">
        <h2 id="notice" className="font-display mb-5 flex items-center gap-3 text-xl font-bold text-amber-200">
          <CircleAlert aria-hidden className="h-5 w-5" /> Important Notice
        </h2>
        <ul className="grid gap-4 text-[15px] leading-6 text-white/80 lg:grid-cols-3 lg:gap-8">
          {notices.map(text => (
            <li key={text} className="border-l-2 border-amber-400/35 pl-4">{text}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="help" className="mt-6 flex flex-col items-start gap-5 rounded-3xl border border-white/10 bg-ink-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4 sm:items-center">
          <Headphones aria-hidden className="mt-1 h-7 w-7 shrink-0 text-accent-bright sm:mt-0" />
          <div>
            <h2 id="help" className="font-display text-xl font-bold text-white">Have a question about a refund?</h2>
            <p className="mt-1 text-sm leading-6 text-white/65">For an existing purchase, have your order reference ready.</p>
          </div>
        </div>
        <Link href="/contact-us/" className="btn-primary shrink-0">
          <span>Contact Support</span><ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
