// Takes a thumbnail of each live project page, with headless Microsoft Edge or Chrome over the
// DevTools protocol (Node 22+, no extra packages).
//
//   node tools/shots.mjs              -> client/public/shots/<slug>.jpg for every entry in tools/shots.json
//   node tools/shots.mjs aksar spean  -> only those slugs
//   node tools/shots.mjs og            -> client/public/og.jpg (needs the dev server on port 5190)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "client", "public", "shots");
const LIST = JSON.parse(readFileSync(join(import.meta.dirname, "shots.json"), "utf8"));
const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium",
];
const W = 1280, H = 800, SCALE = 0.6;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const only = process.argv.slice(2);
  const shots = only.length ? LIST.filter((s) => only.includes(s.slug)) : LIST;
  const exe = BROWSERS.find(existsSync);
  if (!exe) throw new Error("No Edge or Chrome found");
  mkdirSync(OUT, { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), "folio-shots-"));
  const port = 9341;
  const proc = spawn(exe, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run",
    "--hide-scrollbars", `--window-size=${W},${H}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets;
    for (let i = 0; i < 50 && !targets; i++) {
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(200); }
    }
    const page = targets.find((t) => t.type === "page");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener("open", r, { once: true }));
    let id = 0;
    const waiting = new Map();
    ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } });
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; waiting.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    const evaluate = async (expr) => (await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    for (const shot of shots) {
      await send("Emulation.setDeviceMetricsOverride", { width: shot.width ?? W, height: shot.height ?? H, deviceScaleFactor: 1, mobile: false });
      await send("Page.navigate", { url: shot.url });
      for (const t0 = Date.now(); Date.now() - t0 < 30000; await sleep(300)) {
        if (await evaluate(`document.readyState === "complete"`)) break;
      }
      await sleep(shot.wait ?? 2500);
      if (shot.scroll) await evaluate(`window.scrollTo(0, ${shot.scroll}); 1`);
      if (shot.scrollTo) await evaluate(`(document.querySelector(${JSON.stringify(shot.scrollTo)})||document.body).scrollIntoView({block:"start"}); 1`);
      await sleep(500);
      const y = (await evaluate(`window.scrollY`)) || 0;
      const { result } = await send("Page.captureScreenshot", { format: "jpeg", quality: shot.quality ?? 78, clip: { x: 0, y, width: shot.width ?? W, height: shot.height ?? H, scale: shot.scale ?? SCALE } });
      if (!result?.data) { console.warn(`  ${shot.slug}: no image`); continue; }
      const out = shot.out ? join(ROOT, shot.out) : join(OUT, `${shot.slug}.jpg`);
      writeFileSync(out, Buffer.from(result.data, "base64"));
      console.log(`  ${out}`);
    }
    ws.close();
  } finally {
    proc.kill();
    await sleep(1500);
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); }
    catch { console.warn(`  (could not remove the temporary profile ${profile}; it is safe to delete)`); }
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
