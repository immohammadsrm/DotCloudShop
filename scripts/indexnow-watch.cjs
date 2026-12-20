// Called by the local DotCloudShop auto-sync process. No tokens required.
const { execFile } = require("node:child_process");
const { promisify } = require("node:util");
const fs = require("node:fs");
const path = require("node:path");
const run = promisify(execFile);

module.exports = function start({ file, git, ready }) {
  const marker = file("indexed-commit");
  let previous = fs.existsSync(marker) ? fs.readFileSync(marker, "utf8").trim() : "";
  let waiting = "", failures = 0;
  const log = message => fs.appendFileSync(file("indexnow.log"), new Date().toISOString() + " " + message + "\n");
  const remote = () => git("rev-parse", "refs/remotes/origin/main");

  async function poll() {
    let delay = 30000;
    try {
      if (!ready()) return;
      const head = remote();
      if (head === previous || head !== git("rev-parse", "HEAD") || !/^[a-f0-9]{40}$/.test(head)) return;
      if (waiting !== head) {
        waiting = head;
        failures = 0;
        log("Waiting for Vercel " + head);
      }
      const endpoint = "https://api.github.com/repos/immohammadsrm/DotCloudShop/commits/" + head + "/status";
      const result = await fetch(endpoint, { signal: AbortSignal.timeout(12000), cache: "no-store" });
      if (!result.ok) throw Error("GitHub HTTP " + result.status);
      const state = (await result.json()).statuses.find(s => s.context === "Vercel")?.state;
      if (state !== "success") {
        if (state === "error" || state === "failure") throw Error("Deployment " + state);
        if (++failures > 10) delay = 300000;
        return;
      }
      // Let production caches settle. A newer push supersedes this one.
      await new Promise(resolve => setTimeout(resolve, 25000));
      if (!ready() || head !== remote() || head !== git("rev-parse", "HEAD")) return;
      const { stdout } = await run(process.execPath, [path.join(__dirname, "indexnow.mjs"), "--submit"], {
        windowsHide: true, timeout: 360000, cwd: path.resolve(__dirname, ".."),
      });
      fs.writeFileSync(marker, head);
      previous = head;
      log(head + " " + stdout.trim().replaceAll("\n", " / "));
    } catch (e) {
      log(String(e.message).slice(0, 360));
      delay = Math.min(1800000, 60000 * 2 ** Math.min(5, failures++));
    } finally {
      setTimeout(poll, delay);
    }
  }
  poll();
};
