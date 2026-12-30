export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.GMAIL_APP_PASSWORD) {
    const { startOrderEmailRetries } = await import("./lib/order-email.server");
    startOrderEmailRetries();
  }
}
