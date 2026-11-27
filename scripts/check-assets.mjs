#!/usr/bin/env node
// Comprobación estática y sin red: cada ruta de public/ citada en src/ o index.html tiene que existir.
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicRoot = path.join(root, "public");
const assetPattern = /["'`(]\/((?:work|fonts|sticker_img|img|shapes)\/[^"'`)?#\s$]+)/g;

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? filesIn(file) : [file];
  }));
  return nested.flat();
}

const sources = [...(await filesIn(path.join(root, "src"))).filter((file) => /\.(tsx?|css|html)$/.test(file)), path.join(root, "index.html")];
const missing = [];
let checked = 0;

for (const file of sources) {
  const text = await readFile(file, "utf8");
  for (const [, asset] of text.matchAll(assetPattern)) {
    // Rutas a medio construir en una plantilla (sin extensión) se comprueban aparte.
    if (!path.extname(asset)) continue;
    checked += 1;
    try {
      await access(path.join(publicRoot, asset));
    } catch {
      missing.push(`${path.relative(root, file)} → /${asset}`);
    }
  }
}

// Las pegatinas se generan por índice en WebGLBackground (s_01 … s_15).
for (let index = 1; index <= 15; index += 1) {
  const sticker = `sticker_img/s_${String(index).padStart(2, "0")}.webp`;
  checked += 1;
  try { await access(path.join(publicRoot, sticker)); } catch { missing.push(`WebGLBackground → /${sticker}`); }
}

if (missing.length) {
  console.error(`Faltan ${missing.length} recursos:\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`Recursos comprobados: ${checked}, todos presentes.`);
