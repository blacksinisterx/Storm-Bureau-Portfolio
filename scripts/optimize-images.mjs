// One-off: PNG -> WebP for the character and scene art (originals stay in git history).
// Usage: node scripts/optimize-images.mjs   (then delete the PNGs)
import sharp from 'sharp';
import { readdirSync, unlinkSync } from 'node:fs';

const jobs = [
  ['public/assets/character', { width: 640 }],
  ['public/assets/scenes', { width: 1000 }],
];
for (const [dir, resize] of jobs) {
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.png'))) {
    const out = `${dir}/${f.replace('.png', '.webp')}`;
    const info = await sharp(`${dir}/${f}`).resize(resize).webp({ quality: 82 }).toFile(out);
    console.log(out, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' KB');
    unlinkSync(`${dir}/${f}`);
  }
}
