import * as THREE from 'three';

/**
 * Geometry for the signature object, derived directly from the GrowSpot mark.
 *
 * The two arrays below are the literal path data from
 * public/brand/icon-mark.svg — the navy bracket and the emerald bracket. Nothing
 * here is an artistic interpretation of the logo; it is the logo, sampled.
 *
 * The object is built as a dense chain of small faceted boxes laid along each
 * bracket's centreline. Because each box is as wide as the stroke and they
 * overlap, the chain reads as one solid square-section extrusion at rest — and
 * because it is really N independent instances, the whole thing can redistribute
 * into the six-node Growth Leak Map on one continuous timeline, with no
 * geometry swap and no keyframe jump.
 */

/**
 * Units match public/brand/icon-mark.svg exactly — both are the pixel
 * measurements taken from the brand master by scripts/extract-mark-geometry.mjs.
 * Stroke 280, so half-stroke (and the rounded join radius) is 140.
 */
const STROKE = 280;
const CORNER_RADIUS = 140;

/** Centre of the mark's outer bounds (2999 x 3019), used to centre the object. */
const CENTER_X = 1499.5;
const CENTER_Y = 1509.5;
/** Divisor taking mark units into world units — the mark ends up ~3.6 units wide. */
const UNIT = 830;

export const BOX_SIZE = STROKE / UNIT;

const NAVY_BRACKET: readonly [number, number][] = [
  [1063, 1008],
  [140, 1008],
  [140, 2879],
  [1816, 2879],
  [1816, 2025],
];

const EMERALD_BRACKET: readonly [number, number][] = [
  [1382, 696],
  [1382, 140],
  [2859, 140],
  [2859, 1783],
  [2112, 1783],
];

/** SVG space (y down, origin top-left) → world space (y up, origin centred). */
function toWorld([x, y]: readonly [number, number]): THREE.Vector3 {
  return new THREE.Vector3((x - CENTER_X) / UNIT, -(y - CENTER_Y) / UNIT, 0);
}

/**
 * Builds a path with rounded corners matching the mark's round line joins.
 * Each interior vertex becomes a quadratic arc of CORNER_RADIUS.
 */
function roundedPath(points: readonly [number, number][]): THREE.CurvePath<THREE.Vector3> {
  const pts = points.map(toWorld);
  const r = CORNER_RADIUS / UNIT;
  const path = new THREE.CurvePath<THREE.Vector3>();

  let cursor = pts[0]!.clone();

  for (let i = 1; i < pts.length - 1; i++) {
    const corner = pts[i]!;
    const next = pts[i + 1]!;

    const inDir = new THREE.Vector3().subVectors(corner, cursor).normalize();
    const outDir = new THREE.Vector3().subVectors(next, corner).normalize();

    // Never round more than half of either adjoining segment.
    const inLen = cursor.distanceTo(corner);
    const outLen = corner.distanceTo(next);
    const radius = Math.min(r, inLen / 2, outLen / 2);

    const arcStart = corner.clone().addScaledVector(inDir, -radius);
    const arcEnd = corner.clone().addScaledVector(outDir, radius);

    if (arcStart.distanceTo(cursor) > 1e-6) {
      path.add(new THREE.LineCurve3(cursor.clone(), arcStart));
    }
    path.add(new THREE.QuadraticBezierCurve3(arcStart, corner.clone(), arcEnd));
    cursor = arcEnd;
  }

  path.add(new THREE.LineCurve3(cursor, pts[pts.length - 1]!.clone()));
  return path;
}

/** Deterministic PRNG so server and client agree and renders are reproducible. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type BracketId = 'navy' | 'emerald';

export type Instance = {
  /** Resting position — on the mark. */
  idle: THREE.Vector3;
  /** Formed position — in the six-node Growth Leak Map. */
  target: THREE.Vector3;
  /** Scale multiplier at rest and when formed. */
  idleScale: number;
  targetScale: number;
  /** Which bracket this instance came from — drives its base colour. */
  bracket: BracketId;
  /**
   * Which of the six nodes this instance belongs to once formed, or null if it
   * becomes part of a connector strand between nodes.
   */
  nodeIndex: number | null;
  /** Fixed per-instance rotation offset, for facet variation. */
  spin: THREE.Euler;
};

export type MorphLayout = 'wide' | 'stacked';

/** Centres of the six nodes once formed. */
export function nodeCenters(layout: MorphLayout): THREE.Vector3[] {
  if (layout === 'stacked') {
    // Narrow viewports: 2 columns x 3 rows, so nodes stay large enough to read.
    return Array.from({ length: 6 }, (_, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      return new THREE.Vector3(col === 0 ? -0.78 : 0.78, 1.5 - row * 1.5, row % 2 === 0 ? 0.1 : -0.1);
    });
  }

  // Wide viewports: a shallow arc reading left-to-right as a journey.
  return Array.from({ length: 6 }, (_, i) => {
    const t = i / 5;
    return new THREE.Vector3(-2.75 + t * 5.5, Math.sin(t * Math.PI) * 0.5 - 0.1, Math.cos(t * Math.PI * 1.1) * 0.35);
  });
}

/** Order the connector strands link the nodes in. */
const CONNECTOR_PAIRS: readonly [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
];

/**
 * Positions one instance on a node's ring — a small rounded square echoing the
 * bracket geometry rather than a generic sphere.
 */
function nodeRingPoint(center: THREE.Vector3, t: number, radius: number): THREE.Vector3 {
  const angle = t * Math.PI * 2;
  // Squircle: pushes a circle toward a rounded square.
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const p = 0.62;
  const x = Math.sign(c) * Math.pow(Math.abs(c), p);
  const y = Math.sign(s) * Math.pow(Math.abs(s), p);
  return new THREE.Vector3(center.x + x * radius, center.y + y * radius, center.z);
}

/**
 * Builds the full instance set.
 *
 * @param count total instances — lowered on low-power devices.
 */
export function buildInstances(count: number, layout: MorphLayout): Instance[] {
  const rand = mulberry32(0x59075);

  const navyPath = roundedPath(NAVY_BRACKET);
  const emeraldPath = roundedPath(EMERALD_BRACKET);
  const navyLen = navyPath.getLength();
  const emeraldLen = emeraldPath.getLength();
  const totalLen = navyLen + emeraldLen;

  // Split instances between the brackets proportionally to their path length,
  // so the stroke reads at an even density across both.
  const navyCount = Math.max(8, Math.round((count * navyLen) / totalLen));
  const emeraldCount = Math.max(8, count - navyCount);

  const idlePoints: { p: THREE.Vector3; bracket: BracketId }[] = [];
  for (let i = 0; i < navyCount; i++) {
    idlePoints.push({ p: navyPath.getPointAt(i / (navyCount - 1)), bracket: 'navy' });
  }
  for (let i = 0; i < emeraldCount; i++) {
    idlePoints.push({ p: emeraldPath.getPointAt(i / (emeraldCount - 1)), bracket: 'emerald' });
  }

  const total = idlePoints.length;
  const centers = nodeCenters(layout);

  // ~62% of instances form the six node rings; the rest become the strands
  // that connect them.
  const perNode = Math.max(6, Math.floor((total * 0.62) / 6));
  const nodeTotal = perNode * 6;
  const perConnector = Math.max(3, Math.floor((total - nodeTotal) / CONNECTOR_PAIRS.length));

  const targets: { p: THREE.Vector3; scale: number; nodeIndex: number | null }[] = [];

  for (let n = 0; n < 6; n++) {
    const center = centers[n]!;
    const radius = layout === 'stacked' ? 0.34 : 0.32;
    for (let k = 0; k < perNode; k++) {
      targets.push({ p: nodeRingPoint(center, k / perNode, radius), scale: 1, nodeIndex: n });
    }
  }

  for (const [a, b] of CONNECTOR_PAIRS) {
    const from = centers[a]!;
    const to = centers[b]!;
    for (let k = 0; k < perConnector; k++) {
      const t = (k + 1) / (perConnector + 1);
      const p = new THREE.Vector3().lerpVectors(from, to, t);
      // Bow the strand slightly off-axis so connectors read as links, not a bar.
      p.z += Math.sin(t * Math.PI) * 0.18;
      targets.push({ p, scale: 0.42, nodeIndex: null });
    }
  }

  // Any remainder joins the final node ring rather than being dropped.
  while (targets.length < total) {
    const center = centers[5]!;
    targets.push({
      p: nodeRingPoint(center, rand(), 0.32),
      scale: 1,
      nodeIndex: 5,
    });
  }

  return idlePoints.map((src, i) => {
    const t = targets[i % targets.length]!;
    return {
      idle: src.p.clone(),
      target: t.p.clone(),
      idleScale: 1,
      targetScale: t.scale,
      bracket: src.bracket,
      nodeIndex: t.nodeIndex,
      spin: new THREE.Euler(
        (rand() - 0.5) * 0.5,
        (rand() - 0.5) * 0.5,
        (rand() - 0.5) * 0.5,
      ),
    };
  });
}

/**
 * Bounding-sphere radius of the instance cloud at morph progress `t`.
 *
 * Camera fitting uses a sphere rather than a box precisely because a sphere is
 * rotation-invariant: once the object fits, no amount of idle rotation or
 * cursor tilt can push any part of it outside the frustum. That is what makes
 * the "never cropped at any interaction state" guarantee hold.
 */
export function boundingRadius(instances: readonly Instance[], t: number): number {
  let maxSq = 0;
  const p = new THREE.Vector3();
  for (const inst of instances) {
    p.lerpVectors(inst.idle, inst.target, t);
    const d = p.lengthSq();
    if (d > maxSq) maxSq = d;
  }
  // Add the half-diagonal of a box so corners are inside the sphere too.
  return Math.sqrt(maxSq) + (BOX_SIZE * Math.sqrt(3)) / 2;
}
