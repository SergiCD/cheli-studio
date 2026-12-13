// Makes public/img/og.jpg, the picture LinkedIn and chats show when someone shares the site.
// It is the 3D opening with only the name and the role on top, so it still reads at thumbnail size.
// Usage: `npm run dev -- --port 5175` in another tab, then `node scripts/og-image.mjs` (needs Playwright).
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import path from "node:path";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); }
catch { playwright = require(path.join(execSync("npm root -g").toString().trim(), "@playwright/cli/node_modules/playwright")); }

const url = process.env.SITE_URL ?? "http://127.0.0.1:5175/3d";
const browser = await playwright.chromium.launch().catch(() => playwright.chromium.launch({ channel: "chrome" }));
// 1200x630 is the size LinkedIn asks for.
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(5500); // past the loader, before the stickers start falling over the word

await page.evaluate(() => {
  const style = document.createElement("style");
  style.textContent = `
    body *:not(canvas, :has(canvas), .og, .og *) { visibility: hidden !important; }
    .og { position: fixed; inset: 0; z-index: 9999; padding: 52px 56px; color: #0e0f0b;
      display: flex; flex-direction: column; justify-content: flex-end; gap: 14px; font-family: "tiktok", sans-serif; }
    .og b { margin-left: -5px; font-size: 132px; font-weight: 700; line-height: .84; letter-spacing: -.045em; font-variation-settings: "wdth" 120; }
    .og span { font-size: 38px; font-weight: 500; line-height: 1.1; letter-spacing: -.02em; }
  `;
  document.head.append(style);
  document.body.insertAdjacentHTML("beforeend", `<div class="og"><b>Cheli</b><span>Frontend developer with a designer’s eye</span></div>`);
});
await page.waitForTimeout(500);
await page.screenshot({ path: "public/img/og.jpg", type: "jpeg", quality: 88 });
await browser.close();
console.log("ok public/img/og.jpg");
