/**
 * STV Pile Foundation — Future Image Optimization Script
 * Usage:
 *   npm i -D sharp
 *   node scripts/optimize-images.mjs <input-file-or-dir> [output-dir]
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const INPUT = process.argv[2] || 'assets_backup/images_original';
const OUTPUT = process.argv[3] || 'assets/images';
const TARGET_WIDTHS = [480, 768, 1200];

async function optimizeFile(filePath, outDir) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return;

  const base = path.basename(filePath, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const meta = await sharp(filePath).metadata();
  const origW = meta.width || 1200;

  for (const tw of TARGET_WIDTHS) {
    if (tw > origW && tw !== TARGET_WIDTHS[0]) continue;
    const w = Math.min(tw, origW);

    const webpOut = path.join(outDir, `${base}-${w}.webp`);
    await sharp(filePath)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(webpOut);

    const avifOut = path.join(outDir, `${base}-${w}.avif`);
    await sharp(filePath)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 50 })
      .toFile(avifOut);

    const [wStat, aStat] = await Promise.all([fs.stat(webpOut), fs.stat(avifOut)]);
    if (aStat.size >= wStat.size) {
      await fs.unlink(avifOut);
      console.log(`${base}-${w}: webp=${(wStat.size / 1024).toFixed(1)}KB (avif skipped)`);
    } else {
      console.log(`${base}-${w}: webp=${(wStat.size / 1024).toFixed(1)}KB | avif=${(aStat.size / 1024).toFixed(1)}KB`);
    }
  }
}

async function main() {
  await fs.mkdir(OUTPUT, { recursive: true });
  const stat = await fs.stat(INPUT);
  if (stat.isDirectory()) {
    const entries = await fs.readdir(INPUT, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile()) {
        await optimizeFile(path.join(INPUT, entry.name), OUTPUT);
      }
    }
  } else {
    await optimizeFile(INPUT, OUTPUT);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
