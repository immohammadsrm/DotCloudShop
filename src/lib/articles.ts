// Product guides are rendered on the server. Keep the keys in sync with product IDs.
import aws from "@/content/articles/aws.json";
import awsCredits from "@/content/articles/aws-credits.json";
import azure from "@/content/articles/azure.json";
import googleCloud from "@/content/articles/google-cloud.json";
import digitalocean from "@/content/articles/digitalocean.json";
import akamaiConnected from "@/content/articles/akamai-connected.json";
import linode from "@/content/articles/linode.json";
import hetzner from "@/content/articles/hetzner.json";
import oracleCloud from "@/content/articles/oracle-cloud.json";
import alibabaCloud from "@/content/articles/alibaba-cloud.json";
import ibmCloud from "@/content/articles/ibm-cloud.json";
import kamatera from "@/content/articles/kamatera.json";
import ovhcloud from "@/content/articles/ovhcloud.json";
import upcloud from "@/content/articles/upcloud.json";
import vultr from "@/content/articles/vultr.json";
import civo from "@/content/articles/civo.json";
import scaleway from "@/content/articles/scaleway.json";
import atlanticCloud from "@/content/articles/atlantic-cloud.json";
import amazonSes from "@/content/articles/amazon-ses.json";
import amazonSeller from "@/content/articles/amazon-seller.json";
import vcc10 from "@/content/articles/vcc-10.json";
import vcc25 from "@/content/articles/vcc-25.json";
import vcc50 from "@/content/articles/vcc-50.json";
import vcc100 from "@/content/articles/vcc-100.json";
import vcc200 from "@/content/articles/vcc-200.json";
import vcc500 from "@/content/articles/vcc-500.json";
import vcc1000 from "@/content/articles/vcc-1000.json";
import vcc2000 from "@/content/articles/vcc-2000.json";

export type ArticleBlock =
  | { t: "h2" | "h3" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "faq"; title: string; intro?: string[]; items: FaqItem[] };

export type FaqItem = { q: string; a: Array<{ t: "p"; text: string } | { t: "ul" | "ol"; items: string[] }> };

export interface Article {
  key: string;
  short: string;
  related: string[];
  title: string;
  tagline?: string;
  meta: { title?: string; description?: string };
  intro: string[];
  blocks: ArticleBlock[];
}


const guides = [
  aws,
  awsCredits,
  azure,
  googleCloud,
  digitalocean,
  akamaiConnected,
  linode,
  hetzner,
  oracleCloud,
  alibabaCloud,
  ibmCloud,
  kamatera,
  ovhcloud,
  upcloud,
  vultr,
  civo,
  scaleway,
  atlanticCloud,
  amazonSes,
  amazonSeller,
  vcc10,
  vcc25,
  vcc50,
  vcc100,
  vcc200,
  vcc500,
  vcc1000,
  vcc2000
] as Article[];

const articles = new Map(guides.map(article => [article.key, article]));

export function getArticle(productId: string): Article | undefined {
  return articles.get(productId.replace(/^cloud-/, ""));
}

/** URL-safe anchor id for a heading. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
