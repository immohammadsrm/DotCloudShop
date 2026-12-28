// Site identity and customer support contacts.

export const site = {
  name: "DotCloudShop",
  url: "https://www.dotcloudshop.com",
  tagline: "Virtual cards · Cloud accounts · Crypto checkout",
  title: "Virtual Cards and Cloud Accounts | DotCloudShop",
  indexing: process.env.NEXT_PUBLIC_INDEXING === "true",
  description: "Compare virtual card balances, fees and cloud account options at DotCloudShop. Check provider requirements, review prices in USD and pay with crypto.",
  // Only public profiles confirmed by the business belong here.
  profiles: [] as { name: string; url: string }[],
  contact: {
    phone: "+44 7916694950",
    phoneHref: "tel:+447916694950",
    email: "claudebudinich672@gmail.com",
    telegramHandle: "@KryloxBHW",
    telegram: "https://t.me/KryloxBHW",
    whatsapp: "https://wa.link/paxc23",
    address: "339 Forton Rd, Gosport, Hampshire",
    hours: "Sat - Thurs : 8am - 12pm",
  },
};
