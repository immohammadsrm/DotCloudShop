// Long-form product guides (from the content Google Doc), one JSON file per product in src/content/articles.
// Text supports **bold** and [link text](url). To add a guide for another product, add a JSON file
// with the same shape and register it below under the product's key (the part after "cloud-" in its id).
import akamaiConnected from "@/content/articles/akamai-connected.json";
import alibaba from "@/content/articles/alibaba-cloud.json";
import amazonSeller from "@/content/articles/amazon-seller.json";
import amazonSes from "@/content/articles/amazon-ses.json";
import atlanticCloud from "@/content/articles/atlantic-cloud.json";
import aws from "@/content/articles/aws.json";
import awsCredits from "@/content/articles/aws-credits.json";
import azure from "@/content/articles/azure.json";
import civo from "@/content/articles/civo.json";
import digitalocean from "@/content/articles/digitalocean.json";
import googleCloud from "@/content/articles/google-cloud.json";
import hetzner from "@/content/articles/hetzner.json";
import ibmCloud from "@/content/articles/ibm-cloud.json";
import kamatera from "@/content/articles/kamatera.json";
import oracle from "@/content/articles/oracle-cloud.json";
import ovhcloud from "@/content/articles/ovhcloud.json";
import scaleway from "@/content/articles/scaleway.json";
import upcloud from "@/content/articles/upcloud.json";
import vultr from "@/content/articles/vultr.json";

export type ArticleBlock =
  | { t: "h2" | "h3" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "faq"; title: string; intro?: string[]; items: FaqItem[] };

export type FaqItem = { q: string; a: Array<{ t: "p"; text: string } | { t: "ul" | "ol"; items: string[] }> };

export interface Article {
  key: string;
  title: string;
  tagline?: string;
  meta: { title?: string; description?: string };
  intro: string[];
  blocks: ArticleBlock[];
}

const articles: Record<string, Article> = {
  "akamai-connected": akamaiConnected as Article,
  "alibaba-cloud": alibaba as Article,
  "amazon-seller": amazonSeller as Article,
  "amazon-ses": amazonSes as Article,
  "atlantic-cloud": atlanticCloud as Article,
  aws: aws as Article,
  "aws-credits": awsCredits as Article,
  azure: azure as Article,
  civo: civo as Article,
  digitalocean: digitalocean as Article,
  "google-cloud": googleCloud as Article,
  hetzner: hetzner as Article,
  "ibm-cloud": ibmCloud as Article,
  kamatera: kamatera as Article,
  "oracle-cloud": oracle as Article,
  ovhcloud: ovhcloud as Article,
  scaleway: scaleway as Article,
  upcloud: upcloud as Article,
  vultr: vultr as Article,
};

/** The guide for a product id such as "cloud-google-cloud", if there is one. */
export function getArticle(productId: string): Article | undefined {
  return articles[productId.replace(/^cloud-/, "")];
}

/** URL-safe anchor id for a heading. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Plain text (no **bold** / link markup), e.g. for structured data. */
export function plainText(text: string): string {
  return text.replace(/\*\*/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
}
