/**
 * Measures the GrowSpot mark's geometry directly from a raster master.
 *
 * Run with:  node scripts/extract-mark-geometry.mjs <path-to-png>
 *
 * The mark is two interlocking, axis-aligned rounded-rectangle outlines, each
 * with a notch. That means its geometry is fully described by a handful of
 * integers, and those can be measured from pixels rather than eyeballed — which
 * is how public/brand/icon-mark.svg and components/3d/markGeometry.ts get their
 * numbers. Re-run this if the brand master is ever re-exported.
 */
import path from 'node:path';
import sharp from 'sharp';

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/extract-mark-geometry.mjs <png>');
  process.exit(1);
}

const img = sharp(file).ensureAlpha();
const meta = await img.metadata();
const width = meta.width ?? 0;
const height = meta.height ?? 0;
const { data } = await img.raw().toBuffer({ resolveWithObject: true });

const at = (x, y) => {
  const i = (y * width + x) * 4;
  return [data[i], data[i + 1], data[i + 2], data[i + 3]];
};

// Navy is dark with a blue bias; emerald is mid-green. Both are tested against
// the alpha channel first so transparent margins never register.
const isNavy = (p) => p[3] > 128 && p[2] > 40 && p[2] < 120 && p[0] < 70 && p[1] < 70;
const isEmerald = (p) => p[3] > 128 && p[1] > 90 && p[0] < 100 && p[2] < 140 && p[1] > p[2] + 20;

function bbox(pred) {
  let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1, n = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pred(at(x, y))) {
        n++;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  return { x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1, px: n };
}

/** Contiguous runs of matching pixels along a row. */
function rowRuns(pred, y) {
  const runs = [];
  let s = -1;
  for (let x = 0; x < width; x++) {
    if (pred(at(x, y))) {
      if (s < 0) s = x;
    } else if (s >= 0) {
      runs.push({ from: s, to: x - 1, len: x - s });
      s = -1;
    }
  }
  if (s >= 0) runs.push({ from: s, to: width - 1, len: width - s });
  return runs;
}

/** Contiguous runs of matching pixels along a column. */
function colRuns(pred, x) {
  const runs = [];
  let s = -1;
  for (let y = 0; y < height; y++) {
    if (pred(at(x, y))) {
      if (s < 0) s = y;
    } else if (s >= 0) {
      runs.push({ from: s, to: y - 1, len: y - s });
      s = -1;
    }
  }
  if (s >= 0) runs.push({ from: s, to: height - 1, len: height - s });
  return runs;
}

const navy = bbox(isNavy);
const emerald = bbox(isEmerald);

/** Inset from a shape's edge to the first painted pixel on its outermost line —
 *  equals the outer corner radius for a rounded rectangle. */
const cornerRadius = (pred, box) => {
  const topRun = rowRuns(pred, box.y0 + 1)[0];
  const leftRun = colRuns(pred, box.x0 + 1)[0];
  return {
    fromTopRow: topRun ? topRun.from - box.x0 : null,
    fromLeftCol: leftRun ? leftRun.from - box.y0 : null,
  };
};

const S = 280; // measured stroke width
const half = Math.round(S / 2);

const report = {
  file: path.basename(file),
  canvas: { width, height },
  navy,
  emerald,
  // Mid-span runs reveal stroke thickness: an outline crossed at its middle
  // gives runs one stroke wide.
  navyMidRow: rowRuns(isNavy, Math.round((navy.y0 + navy.y1) / 2)),
  navyMidCol: colRuns(isNavy, Math.round((navy.x0 + navy.x1) / 2)),
  emeraldMidRow: rowRuns(isEmerald, Math.round((emerald.y0 + emerald.y1) / 2)),
  emeraldMidCol: colRuns(isEmerald, Math.round((emerald.x0 + emerald.x1) / 2)),

  // Where each open arm terminates — the notch that makes the two shapes
  // interlock.
  navyTopArm: rowRuns(isNavy, navy.y0 + half),
  navyRightArm: colRuns(isNavy, navy.x1 - half),
  navyBottomArm: rowRuns(isNavy, navy.y1 - half),
  navyLeftArm: colRuns(isNavy, navy.x0 + half),
  emeraldTopArm: rowRuns(isEmerald, emerald.y0 + half),
  emeraldRightArm: colRuns(isEmerald, emerald.x1 - half),
  emeraldBottomArm: rowRuns(isEmerald, emerald.y1 - half),
  emeraldLeftArm: colRuns(isEmerald, emerald.x0 + half),

  navyCorner: cornerRadius(isNavy, navy),
  emeraldCorner: cornerRadius(isEmerald, emerald),
};

console.log(JSON.stringify(report, null, 1));
