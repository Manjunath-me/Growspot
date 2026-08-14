/**
 * Generates the static 1200x630 Open Graph image.
 *
 * Run with:  npm run og
 *
 * Built as a committed static PNG rather than a runtime ImageResponse, because
 * `output: 'export'` ships plain files with no server to render one on demand.
 *
 * Requires Space Grotesk and Inter to be resolvable by fontconfig (sharp
 * rasterises SVG text through librsvg, which reads system fonts). See
 * scripts/install-fonts.sh.
 */
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const NAVY = '#0A1C3D';
const EMERALD = '#0B8F5A';
const PAPER = '#FCFEF0';

const W = 1200;
const H = 630;

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function main() {
  await mkdir(out('public', 'og'), { recursive: true });

  const markSvg = await readFile(out('public', 'brand', 'icon-mark-white.svg'));

  // Large mark, sized and inset so the full lockup geometry stays on-canvas
  // with clear space on every side — never cropped by the frame edge.
  const mark = await sharp(markSvg, { density: 72 }).resize(360, 360).png().toBuffer();

  const headline = 'Your online presence should generate business — not just attention.';

  const layer = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="brackets" width="150" height="150" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="butt"
         stroke-linejoin="round" opacity="0.07">
        <path d="M64.1 62.7 L41 62.7 L41 109.5 L82.9 109.5 L82.9 88.2"/>
        <path d="M72.1 54.9 L72.1 41 L109 41 L109 82.1 L90.3 82.1"/>
      </g>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <rect width="${W}" height="${H}" fill="url(#brackets)"/>

  <!-- Emerald rule, echoing the accent's role as the interactive/among-nodes colour -->
  <rect x="80" y="118" width="64" height="5" rx="2.5" fill="${EMERALD}"/>

  <text x="80" y="103" font-family="Space Grotesk" font-size="21" font-weight="500"
        letter-spacing="3.2" fill="${PAPER}" fill-opacity="0.72">
    DIGITAL GROWTH PARTNER · BANGALORE
  </text>

  <text font-family="Space Grotesk" font-size="52" font-weight="700"
        letter-spacing="-1" fill="${PAPER}">
    <tspan x="80" y="218">Your online presence</tspan>
    <tspan x="80" y="280">should generate business</tspan>
    <tspan x="80" y="342">— not just attention.</tspan>
  </text>

  <text x="80" y="412" font-family="Inter" font-size="23" fill="${PAPER}" fill-opacity="0.72">
    <tspan x="80" dy="0">Find where growth is leaking across brand, website</tspan>
    <tspan x="80" dy="34">and marketing — then fix it in the right order.</tspan>
  </text>

  <!-- Wordmark in Poppins Bold — the logo's actual typeface, not the heading face -->
  <text x="168" y="562" font-family="Poppins" font-size="40" font-weight="700"
        letter-spacing="-0.4" fill="${PAPER}">GrowSpot</text>

  <rect x="80" y="596" width="${W - 160}" height="1" fill="${PAPER}" fill-opacity="0.14"/>
</svg>`;

  const smallMark = await sharp(markSvg, { density: 72 }).resize(58, 58).png().toBuffer();

  await sharp({ create: { width: W, height: H, channels: 4, background: NAVY } })
    .composite([
      { input: Buffer.from(layer), top: 0, left: 0 },
      { input: mark, top: 135, left: 782 },
      { input: smallMark, top: 522, left: 84 },
    ])
    .png()
    .toFile(out('public', 'og', 'og-default.png'));

  console.log(`OG image written (${W}x${H}) — headline: ${escapeXml(headline).slice(0, 40)}…`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
