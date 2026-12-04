// Converts the source photos in src/assets/images/ to WebP in public/images/
// and builds the favicons from the logo. Runs before `astro dev` and `astro build`.
// Only files that changed since the last run are processed.
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'src/assets/images';
const OUT = 'public/images';
const MAX_WIDTH = 1600;

async function newer(src, out) {
  try {
    const [a, b] = await Promise.all([stat(src), stat(out)]);
    return a.mtimeMs > b.mtimeMs;
  } catch {
    return true;
  }
}

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let done = 0;
for (const file of files) {
  const src = path.join(SRC, file);
  const out = path.join(OUT, file.replace(/\.(jpe?g|png)$/i, '.webp'));
  if (!(await newer(src, out))) continue;
  await sharp(src)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(out);
  done++;
}

const logo = path.join(SRC, 'logo.png');
const icons = [
  ['public/favicon-32.png', 32],
  ['public/apple-touch-icon.png', 180],
];
for (const [out, size] of icons) {
  if (!(await newer(logo, out))) continue;
  await sharp(logo)
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 253, b: 245, alpha: size === 32 ? 0 : 1 } })
    .png()
    .toFile(out);
  done++;
}
console.log(`[images] ${done} file(s) written, ${files.length} source image(s)`);
