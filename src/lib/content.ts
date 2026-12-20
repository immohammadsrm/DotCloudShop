import { cloudProviderCount } from "./products";

// Page copy for DotCloudShop.
// Body text was reworded from the live site; paste your original wording here if you prefer.

/** Homepage ticker. `logo` = official provider logo; `icon` = built-in icon for the non-brand items. */
export type TickerItem = { label: string; logo?: string; icon?: "card" | "kyc" | "fast" | "crypto" | "support" | "reload" };

export const ticker: TickerItem[] = [
  { label: "Virtual Cards $10 – $2,000", icon: "card" },
  { label: "AWS", logo: "/logos/aws.png" },
  { label: "Google Cloud", logo: "/logos/google-cloud.png" },
  { label: "Microsoft Azure", logo: "/logos/azure.png" },
  { label: "No KYC", icon: "kyc" },
  { label: "DigitalOcean", logo: "/logos/digitalocean.png" },
  { label: "Hetzner", logo: "/logos/hetzner.png" },
  { label: "Reloadable Cards", icon: "reload" },
  { label: "Linode", logo: "/logos/linode.png" },
  { label: "Oracle Cloud", logo: "/logos/oracle-cloud.png" },
  { label: "Digital Delivery", icon: "fast" },
  { label: "Alibaba Cloud", logo: "/logos/alibaba-cloud.png" },
  { label: "Amazon SES", logo: "/logos/amazon-ses.png" },
  { label: "Vultr", logo: "/logos/vultr.png" },
  { label: "BTC · USDT", icon: "crypto" },
  { label: "Order Support", icon: "support" },
];

export const steps = [
  { n: "01", title: "Choose Your Product", text: `Pick a virtual card balance from $10 to $2,000, or a ready-to-use account from ${cloudProviderCount} cloud providers.` },
  { n: "02", title: "Pay With Crypto", text: "Check out with Bitcoin, USDT or other crypto. No bank, no KYC, no paperwork." },
  { n: "03", title: "Check Your Email", text: "Get your card number, expiry and CVV, or your cloud login details, after payment confirmation." },
];

export const features = [
  { icon: "headphones", title: "Order Support", text: "Reach us on Telegram and WhatsApp before and after your purchase — send your order reference for help." },
  { icon: "zap", title: "Email Delivery", text: "Enter a reachable email at checkout and ask support about delivery timing." },
  { icon: "lock", title: "Secure Transactions", text: "A secure checkout keeps your payment and order details private from start to finish." },
  { icon: "badge", title: "Login Warranty", text: "Check your cloud account login within 30 minutes of delivery and report problems immediately." },
  { icon: "wallet", title: "Flexible Payment Options", text: "Pay with Bitcoin, USDT and other cryptocurrencies — no banking delays." },
  { icon: "users", title: "Compare Options", text: "Check card fees or compare cloud account options by provider, price and listed limits." },
];

export const faqs = [
  { q: "How much can I spend on a virtual card?", a: "The loaded balance is the amount available for payments. The order total also includes the creation and service fees shown on the product page." },
  { q: "Can I pay with cryptocurrency?", a: "Yes. Check the currency, network and exact amount shown at checkout before paying." },
  { q: "Will my subscription accept a virtual card?", a: "Ask the merchant whether it supports virtual prepaid cards, recurring charges and your billing country. Include tax and temporary holds in your budget." },
  { q: "Which cloud account should I choose?", a: "Start with your project’s region, service and quota needs. Check provider permission, billing responsibilities and any credit restrictions before placing an order." },
  { q: "What does the cloud login warranty cover?", a: "Log in within 30 minutes of delivery and report access problems immediately. The standard login warranty excludes later suspensions. Confirm any listing-specific terms before ordering." },
];
