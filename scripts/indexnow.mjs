// Run after the production deployment is live. The protocol key is intentionally public.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";

const host = "www.dotcloudshop.com";
const origin = "https://" + host;
const key = "0b21b50a1cc44431962ff2dcaccae44a";
const keyLocation = origin + "/" + key + ".txt";
const file = process.env.INDEXNOW_STATE || ".indexnow-state.json";
const old = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
const send = process.argv.includes("--submit");
const publicPage = url => /^https:\/\/www\.dotcloudshop\.com\/(?!api\/|checkout\/|cart\/)(?:[a-z0-9_-]+\/)*$/.test(url);

async function read(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
      assert(r.ok, url + " returned " + r.status);
      assert(!/noindex/i.test(r.headers.get("x-robots-tag") || ""), "Indexing disabled");
      return await r.text();
    } catch (error) {
      if (attempt >= 2) throw error;
      await sleep(3000);
    }
  }
}

assert.equal((await read(keyLocation)).trim(), key);
const xml = await read(origin + "/sitemap.xml");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert(urls.includes(origin + "/") && urls.every(publicPage) && new Set(urls).size === urls.length, "Unexpected sitemap");
const queue = [...urls], current = {};
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    const html = await read(url);
    assert(!/<meta[^>]+name="(?:robots|googlebot)"[^>]+noindex/i.test(html), "Blocked " + url);
    assert(html.includes('rel="canonical" href="' + url + '"'), "Unexpected canonical " + url);
    // Ignore build IDs, inline hydration scripts and animation styles.
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert(main, "Page missing main content " + url);
    const text = main.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const meta = html.match(/<title>[^<]+<\/title>|<meta name="description"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/gi);
    const links = main.match(/(?:src|href|alt)="[^"]*"/g);
    current[url] = createHash("sha256").update(JSON.stringify({ text, meta, links })).digest("hex");
  }
}));
const changed = urls.filter(url => current[url] !== old[url]);
for (const url of Object.keys(old)) {
  if (!publicPage(url) || current[url]) continue;
  const r = await fetch(url, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(15000) });
  assert([301,302,307,308,404,410].includes(r.status), "Confirm deletion of " + url);
  changed.push(url);
}
console.log(changed.length + " changed URLs out of " + urls.length + " public pages");
if (changed.length && send) {
  assert(changed.length <= 10000);
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList: changed }), signal: AbortSignal.timeout(30000),
  });
  console.log("IndexNow HTTP", result.status);
  assert([200,202].includes(result.status), "IndexNow rejected submission");
}
if (send) writeFileSync(file, JSON.stringify(current, null, 2) + "\n");
