/**
 * Rasterises the horizontal lockups from the measured mark geometry plus the
 * Poppins Bold wordmark.
 *
 * Run with:  npm run lockups   (runs install-fonts.sh first)
 *
 * The site itself does not use these PNGs — Header and Footer render the lockup
 * as inline SVG + live Poppins text, which stays crisp at any size. They exist
 * for consumers that can only take a bitmap: the Organization JSON-LD `logo`
 * field, and social profile uploads.
 *
 * Proportions match the supplied lockup: wordmark font-size is 0.63x the mark
 * height, separated by 0.27x, vertically centred on the mark.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const NAVY = '#0A1C3D';
const EMERALD = '#0B8F5A';
const PAPER = '#FCFEF0';

const MARK_W = 2999;
const MARK_H = 3019;

const NAVY_PATH = 'M 1063,1008 L 140,1008 L 140,2879 L 1816,2879 L 1816,2025';
const EMERALD_PATH = 'M 1382,696 L 1382,140 L 2859,140 L 2859,1783 L 2112,1783';

function lockupSvg(markColor, textColor, background) {
  const fontSize = Math.round(MARK_H * 0.63);
  const gap = Math.round(MARK_H * 0.27);
  const textX = MARK_W + gap;
  // Poppins cap height is ~0.70em; centring the caps on the mark puts the
  // baseline half a cap-height below the mark's midpoint.
  const baseline = Math.round(MARK_H / 2 + (fontSize * 0.7) / 2);
  // Generous canvas — "GrowSpot" at this size runs to ~13k px. The result is
  // trimmed back to the artwork afterwards, so over-allocating costs nothing
  // but under-allocating silently clips the wordmark.
  const canvasW = 18000;

  return Buffer.from(`
<svg width="${canvasW}" height="${MARK_H}" viewBox="0 0 ${canvasW} ${MARK_H}"
     xmlns="http://www.w3.org/2000/svg">
  ${background ? `<rect width="${canvasW}" height="${MARK_H}" fill="${background}"/>` : ''}
  <g fill="none" stroke-width="280" stroke-linecap="butt" stroke-linejoin="round">
    <path d="${NAVY_PATH}" stroke="${markColor}"/>
    <path d="${EMERALD_PATH}" stroke="${EMERALD}"/>
  </g>
  <text x="${textX}" y="${baseline}" font-family="Poppins" font-weight="700"
        font-size="${fontSize}" letter-spacing="-${Math.round(fontSize * 0.01)}"
        fill="${textColor}">GrowSpot</text>
</svg>`);
}

async function render(svg, file, background) {
  let pipeline = sharp(svg, { density: 96 }).trim({ threshold: 1 });
  // Re-flatten after trimming so the reversed lockup keeps its navy field.
  if (background) pipeline = pipeline.flatten({ background });
  await pipeline.resize({ width: 2400 }).png().toFile(out('public', 'brand', file));
  const meta = await sharp(out('public', 'brand', file)).metadata();
  console.log(`  ${file} — ${meta.width}x${meta.height}`);
}

async function main() {
  await mkdir(out('public', 'brand'), { recursive: true });
  console.log('Lockups:');
  // Navy wordmark on transparent — for light/paper backgrounds.
  await render(lockupSvg(NAVY, NAVY, null), 'logo-horizontal-navy.png', null);
  // Reversed: paper mark and wordmark, emerald unchanged, transparent field.
  await render(lockupSvg(PAPER, PAPER, null), 'logo-horizontal-reversed.png', null);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
