import { createHash } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { deliver } from "@/lib/order-email.server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const key = request.headers.get("x-alert-check") || "";
  if (Date.now() > 1798618121215 || createHash("sha256").update(key).digest("hex") !== "5071ea7e8143170859d6f4a9374bf848af236e95e0ef9ba9fe623e86822f24a7") {
    return new Response(null, {status:404});
  }
  if (!process.env.GMAIL_APP_PASSWORD?.trim()) {
    const keyName = ["GMAIL", "APP", "PASSWORD"].join("_");
    const defined = Object.hasOwn(process.env, keyName);
    const nearMatch = Object.keys(process.env).some(name => name !== keyName && name.replace(/[^a-z]/gi, "").toUpperCase() === "GMAILAPPPASSWORD");
    const inFile = [".env", ".env.local", ".env.production", ".env.production.local"].some(file => {
      try { return /^\s*(?:export\s+)?GMAIL_APP_PASSWORD\s*=/m.test(readFileSync(join(process.cwd(), file), "utf8")); }
      catch { return false; }
    });
    return Response.json({status:"missing", defined, nearMatch, inFile, build:process.env.MAIL_CHECK_BUILD === "true"});
  }
  const dir = join(process.cwd(), ".data", "order-emails");
  const file = join(dir, "check-5071ea7e81.probe");
  if (existsSync(file + ".sent")) return Response.json({status:"already-sent"});
  try {
    mkdirSync(dir, {recursive:true,mode:0o700});
    writeFileSync(file, JSON.stringify({
      subject: "[DotCloudShop | dotcloudshop.com] Test of order notifications",
      text: "This is a test of confirmed order alerts for " + site.name + " (" + site.url + "). No order or payment was created. No action is required."
    }), {flag:"wx",mode:0o600});
  } catch (e) {
    return Response.json({status:(e as NodeJS.ErrnoException).code || "storage-error"});
  }
  return Response.json({status:(await deliver(file)) || "busy"});
}
