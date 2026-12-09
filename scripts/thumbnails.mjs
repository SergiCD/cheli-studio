// Genera las miniaturas de /public/work/cheli a partir de las webs en vivo.
// Uso: node scripts/thumbnails.mjs [slug ...]   (requiere Playwright: npm i -g @playwright/cli o playwright)
// 1) Captura cada web a 1440x900 @2x.  2) La compone sobre una lámina de color (canvas -> WebP).
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); }
catch { playwright = require(path.join(execSync("npm root -g").toString().trim(), "@playwright/cli/node_modules/playwright")); }

const out = path.resolve("public/work/cheli");
const rawDir = path.resolve(".thumbnails");
mkdirSync(rawDir, { recursive: true });

// source: imagen local en lugar de captura. scale: ancho de la captura sobre la lámina (0.8).
// viewport: tamaño de ventana (por defecto 1440x900). before: pasos previos a la captura.
// plate: color de la lámina. ratio: 16/10 para web, 5/4 para apps. hide: selectores a ocultar.
const shots = [
  // PaiPai: la intro del hero (派 y wordmark) tarda ~2 s; lámina en el verde de la marca.
  // Índice de la lista (vista previa al pasar el ratón). Lámina = color de acento de cada fila.
  { slug: "pocket-beasts", url: "https://jollybeast-collector-three.vercel.app/", plate: "#3a47a8", ratio: 16 / 10,
    // La portada es una intro; la sección "Pocket Beasts" (un scroll más abajo) enseña mejor el proyecto.
    before: async (page) => { await page.mouse.move(700, 450); await page.mouse.wheel(0, 900); await page.waitForTimeout(3000); } },
  { slug: "popeye", url: "https://popeye-mag-site.vercel.app/", plate: "#345d50", ratio: 16 / 10, wait: 5000 },
  { slug: "suela", url: "https://suelasite-seven.vercel.app/", plate: "#1b1a17", ratio: 16 / 10 },
  { slug: "holo-archive", url: "https://pokemon-web-wheat.vercel.app/tcg", plate: "#e8b93f", ratio: 16 / 10 },
  { slug: "paipai", url: "https://paipai-toy.vercel.app/", plate: "#0D9687", ratio: 16 / 10, wait: 5000 },
  { slug: "untal-bakery", url: "https://untal.vercel.app/", plate: "#6b0b0c", ratio: 16 / 10, wait: 6000 },
  // MSI 2025: la intro del hero tarda ~4 s; se espera a que las letras se asienten.
  { slug: "msi-2025", url: "https://lol-msi-2025.vercel.app/", plate: "#e9372d", ratio: 16 / 10, wait: 7000 },
  // Ocarina: el hero es un vídeo en bucle; se espera a que esté reproduciendo.
  { slug: "ocarina", url: "https://ocarina-remake.vercel.app/", plate: "#1d3b35", ratio: 16 / 10, wait: 8000 },
  { slug: "ershari", url: "https://ershari.vercel.app/", plate: "#22305e", ratio: 16 / 10, wait: 7000 },
  // Ongumi tiene Vercel Authentication: se captura desde su repo en local (sereno-music, `npx vite --port 5191`).
  { slug: "ongumi", url: process.env.ONGUMI_URL ?? "http://127.0.0.1:5191/", plate: "#ff8a3d", ratio: 16 / 10, wait: 6000 },
  // StickIt: captura propia con post-its (el escritorio arranca vacío).
  { slug: "stick-it", url: "https://stick-it-sandy.vercel.app/desk", source: "scripts/thumbnail-sources/stick-it.png", plate: "#c9a06b", ratio: 5 / 4, scale: 0.76 },
  { slug: "jelly-dice", url: "https://jelly-dice.vercel.app/", plate: "#ef7fa8", ratio: 5 / 4, viewport: { width: 1200, height: 1000 },
    before: async (page) => {
      await page.getByRole("button", { name: "6 dice" }).click();
      await page.waitForTimeout(1500);
      await page.getByRole("button", { name: "ROLL 'EM" }).click();
      await page.getByText("Luck served").waitFor({ timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(1500);
    } },
  { slug: "cheli-vault", url: "https://cheli-vault.vercel.app/", plate: "#c0fe04", ratio: 5 / 4, viewport: { width: 1200, height: 1000 }, wait: 3000 },
  // World Cup 2026: private game behind a sign-up; the public face is its onboarding screen.
  { slug: "world-cup-2026", url: "https://cheli-cup.vercel.app/", plate: "#b8902f", ratio: 5 / 4, viewport: { width: 1200, height: 1000 }, wait: 4000 },
  // Budget Control is not deployed yet: run its repo locally (`npm run dev -- --port 5174`).
  // Mobile-first, so it is shot at phone size; the bubbles need a few seconds to settle.
  { slug: "budget-control", url: process.env.BUDGET_URL ?? "http://localhost:5174/", plate: "#3d63f0", ratio: 5 / 4,
    viewport: { width: 390, height: 844 }, scale: 0.34, wait: 5000 },
];

const only = process.argv.slice(2);
const list = only.length ? shots.filter((s) => only.includes(s.slug)) : shots;
const browser = await playwright.chromium.launch().catch(() => playwright.chromium.launch({ channel: "chrome" }));

for (const shot of list) {
  const ctx = await browser.newContext({ viewport: shot.viewport ?? { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  let raw;
  if (shot.source) {
    raw = readFileSync(path.resolve(shot.source));
  } else {
    await page.goto(shot.url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(shot.wait ?? 4000);
    if (shot.before) await shot.before(page);
    if (shot.hide) await page.addStyleTag({ content: `${shot.hide.join(",")}{visibility:hidden!important}` });
    await page.mouse.move(-10, -10);
    raw = await page.screenshot({ type: "png" });
    writeFileSync(path.join(rawDir, `${shot.slug}.png`), raw);
  }

  // Composición: lámina lisa + captura centrada que sangra por abajo.
  const W = 2000, H = Math.round(W / shot.ratio);
  const webp = await page.evaluate(async ({ src, plate, W, H, scale }) => {
    const img = new Image(); img.src = src; await img.decode();
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d");
    g.fillStyle = plate; g.fillRect(0, 0, W, H);
    const w = Math.round(W * scale), h = Math.round(w * img.height / img.width);
    const x = Math.round((W - w) / 2), y = Math.round(H * 0.11), r = 14;
    g.save();
    g.shadowColor = "rgba(0,0,0,.28)"; g.shadowBlur = 60; g.shadowOffsetY = 18;
    g.beginPath(); g.roundRect(x, y, w, h, [r, r, 0, 0]); g.fillStyle = "#000"; g.fill();
    g.restore();
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, [r, r, 0, 0]); g.clip();
    g.imageSmoothingQuality = "high"; g.drawImage(img, x, y, w, h); g.restore();
    return c.toDataURL("image/webp", 0.84);
  }, { src: `data:image/png;base64,${raw.toString("base64")}`, plate: shot.plate, W, H, scale: shot.scale ?? 0.8 });
  writeFileSync(path.join(out, `${shot.slug}.webp`), Buffer.from(webp.split(",")[1], "base64"));
  console.log("ok", shot.slug);
  await ctx.close();
}
await browser.close();
