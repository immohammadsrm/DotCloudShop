import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createTransport } from "nodemailer";
import { getCoin, type Quote } from "./payments";
import { site } from "./site";

// Private order notifications are separate from the public customer support address.
const inbox = "mrscloudvault@gmail.com";
const domain = new URL(site.url).hostname.replace(/^www\./, "");
const directory = join(process.cwd(), ".data", "order-emails");
const retryDelay = 5 * 60_000;

function makeAlert(q: Quote, txHash: string, received: string) {
  const coin = getCoin(q.coin)!;
  const total = "$" + q.usdTotal.toFixed(2);
  const customer = q.customer;
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  return {
    subject: `[${site.name} | ${domain}] Order ${q.id} confirmed — ${total}`,
    text: [
      `Payment confirmed for ${site.name} (${site.url})`,
      `Order: ${q.id}`,
      `Order placed: ${new Date(q.createdAt).toISOString()}`,
      `Payment confirmed: ${new Date().toISOString()}`,
      "",
      "ITEMS",
      ...q.items.flatMap(i => [
        `${i.name}${i.variant ? " — " + i.variant : ""} [${i.id}]`,
        `  ${i.qty} × $${i.unit.toFixed(2)} each = $${(i.unit * i.qty).toFixed(2)}`,
      ]),
      `Total quantity: ${q.items.reduce((sum, item) => sum + item.qty, 0)}`,
      `Order total: ${total} USD`,
      "",
      "PAYMENT",
      `Requested: ${q.amount} ${coin.symbol}`,
      `Received: ${received} ${coin.symbol} on ${coin.network}`,
      `Receiving wallet: ${q.address}`,
      `Transaction ID: ${txHash}`,
      `Explorer: ${coin.explorerTx(txHash)}`,
      "",
      "CUSTOMER",
      `Full name: ${oneLine(customer.name)}`,
      `Delivery email: ${oneLine(customer.email)}`,
      `Telegram: ${customer.telegram || "Not provided"}`,
      `WhatsApp: ${customer.whatsapp || "Not provided"}`,
      ...(customer.contact ? [`Previous contact field: ${oneLine(customer.contact)}`] : []),
      "Order notes:",
      customer.notes ? customer.notes.split(/\r\n?|\n/).map(line => "> " + line).join("\n") : "None",
    ].join("\n"),
  };
}

// Persist before returning the paid response. Repeated verification of the same
// order, including a concurrent request on another worker, must not enqueue twice.
export function queueOrderEmail(q: Quote, txHash: string, received: string) {
  try {
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    const file = join(directory, q.id + ".json");
    if (existsSync(file + ".sent")) return;
    writeFileSync(file, JSON.stringify(makeAlert(q, txHash, received)), { flag: "wx", mode: 0o600 });
    void deliver(file);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "EEXIST") {
      console.error("[order-email] Could not queue alert for", q.id);
    }
  }
}

async function deliver(file: string) {
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!password) {
    console.warn("[order-email] Alert queued. Set GMAIL_APP_PASSWORD to enable delivery.");
    return;
  }
  const sender = process.env.GMAIL_SENDER?.trim() || inbox;
  const lock = file + ".lock";
  let locked = false;
  try {
    // Recover a delivery interrupted by a server restart.
    if (existsSync(lock) && Date.now() - statSync(lock).mtimeMs > retryDelay) unlinkSync(lock);
    writeFileSync(lock, "", { flag: "wx" });
    locked = true;
    if (existsSync(file + ".sent") || !existsSync(file)) return;
    const { subject, text } = JSON.parse(readFileSync(file, "utf8"));
    const mailer = createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      auth: { user: sender, pass: password },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000,
    });
    await mailer.sendMail({
      from: { name: site.name + " Orders", address: sender },
      to: inbox, subject, text,
    });
    renameSync(file, file + ".sent");
    // Keep only the receipt used for deduplication once Gmail accepts the alert.
    writeFileSync(file + ".sent", "");
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "EEXIST") console.error("[order-email] Delivery failed, will retry.", code);
  } finally {
    if (locked) {
      try { unlinkSync(lock); } catch { /* A stale lock expires automatically. */ }
    }
  }
}

async function retryOrderEmails() {
  if (!process.env.GMAIL_APP_PASSWORD || !existsSync(directory)) return;
  try {
    for (const name of readdirSync(directory)) {
      const file = join(directory, name);
      if (name.endsWith(".json")) await deliver(file);
      // Match the gateway's seven-day payment claim retention.
      if (name.endsWith(".sent") && Date.now() - statSync(file).mtimeMs > 7 * 86_400_000) unlinkSync(file);
    }
  } catch (err) {
    console.error("[order-email] Queue scan failed", (err as NodeJS.ErrnoException).code);
  }
}

export function startOrderEmailRetries() {
  async function run() {
    await retryOrderEmails();
    setTimeout(run, retryDelay).unref();
  }
  void run();
}
