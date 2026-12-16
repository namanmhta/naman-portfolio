import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const [source, output, width = "2560", quality = "90"] = process.argv.slice(2);
const pixels = Number(width);
const compression = Number(quality);
if (!source || !output?.endsWith(".webp") || resolve(source) === resolve(output) ||
    !Number.isInteger(pixels) || pixels < 1 || !Number.isInteger(compression) || compression < 1 || compression > 100) {
  throw new Error("Usage: node scripts/optimize-image.mjs SOURCE OUTPUT.webp [max-width] [quality]");
}

await mkdir(dirname(output), { recursive: true });
const result = await sharp(source)
  .autoOrient()
  .resize({ width: pixels, withoutEnlargement: true })
  .webp({ quality: compression, alphaQuality: 100, effort: 6, smartSubsample: true })
  .toFile(output);
console.log(`${output} · ${result.width}×${result.height} · ${result.size} bytes`);
