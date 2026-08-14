/**
 * Generates every raster icon the site needs from the corrected vector symbol.
 *
 * Run with:  npm run icons
 *
 * Sources (public/brand/):
 *   icon-mark.svg            corrected-viewBox symbol, transparent
 *   icon-mark-navy-tile.svg  symbol on a rounded navy tile
 *
 * Outputs:
 *   app/icon.svg             SVG favicon (modern browsers)
 *   app/favicon.ico          16/32/48px fallback, PNG-in-ICO container
 *   app/apple-icon.png       180x180 Apple touch icon (navy tile, no alpha)
 *   public/icons/*.png       192/512 manifest icons + maskable variant
 */
import { Buffer } from 'node:buffer';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

/** Builds an .ico containing PNG-encoded frames (supported by IE11+ and all modern browsers). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);

  let offset = 6 + pngs.length * 16;
  const entries = [];
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width  (0 means 256)
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // palette size
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const render = (svg, size, opts = {}) =>
  sharp(svg, { density: 72 }).resize(size, size, { fit: 'contain', ...opts }).png().toBuffer();

async function main() {
  await mkdir(out('public', 'icons'), { recursive: true });

  const markSvg = await readFile(out('public', 'brand', 'icon-mark.svg'));
  const tileSvg = await readFile(out('public', 'brand', 'icon-mark-navy-tile.svg'));

  // SVG favicon — served directly, scales perfectly at any tab density.
  await copyFile(out('public', 'brand', 'icon-mark.svg'), out('app', 'icon.svg'));

  // .ico fallback. Uses the navy tile so the mark stays legible against both
  // light and dark browser chrome at 16px, where a transparent navy-on-navy
  // mark would disappear.
  const icoFrames = [];
  for (const size of [16, 32, 48]) {
    icoFrames.push({ size, data: await render(tileSvg, size) });
  }
  await writeFile(out('app', 'favicon.ico'), buildIco(icoFrames));

  // Apple touch icon — must be opaque; iOS composites no alpha and will show
  // black where transparency exists.
  await sharp(tileSvg, { density: 72 })
    .resize(180, 180)
    .flatten({ background: '#0A1C3D' })
    .png()
    .toFile(out('app', 'apple-icon.png'));

  // Manifest icons.
  for (const size of [192, 512]) {
    await sharp(tileSvg, { density: 72 })
      .resize(size, size)
      .png()
      .toFile(out('public', 'icons', `icon-${size}.png`));
  }

  // Maskable icon — Android crops to a circle, so the mark is inset to ~62%
  // of the canvas to survive the safe-zone crop.
  const inner = Math.round(512 * 0.62);
  await sharp({
    create: { width: 512, height: 512, channels: 4, background: '#0A1C3D' },
  })
    .composite([{ input: await render(markSvg, inner), gravity: 'centre' }])
    .png()
    .toFile(out('public', 'icons', 'icon-maskable-512.png'));

  // Raster copy of the transparent mark for use as the 3D canvas poster and
  // any place next/image needs a bitmap.
  await sharp(markSvg, { density: 72 })
    .resize(512, 512)
    .png()
    .toFile(out('public', 'brand', 'icon-mark.png'));

  console.log('Icons generated.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
