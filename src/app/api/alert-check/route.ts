import { createHash } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deliver } from "@/lib/order-email.server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const key = request.headers.get("x-alert-check") || "";
  if (Date.now() > 1798618085431 || createHash("sha256").update(key).digest("hex") !== "c1f778e0b1935a7f790758885b958e28bca74b8a41102c1d8894aff01f37b3e9") {
    return new Response(null, {status:404});
  }
  if (!process.env.GMAIL_APP_PASSWORD?.trim()) return Response.json({status:"missing"});
  const dir = join(process.cwd(), ".data", "order-emails");
  const file = join(dir, "check-c1f778e0b1.probe");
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
