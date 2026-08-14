/**
 * Verifies the §3.4 hard constraint: the signature object is never cropped.
 *
 * Run with:  npm run verify:framing
 *
 * Projects every instance corner into normalised device coordinates across the
 * full matrix of states the object can be in:
 *
 *   breakpoints   375 / 768 / 1024 / 1440 / 1920 (x realistic canvas heights)
 *   morph         t = 0 .. 1, sampled finely (idle -> mid-morph -> formed)
 *   tilt          none, and both extremes of the ±12° cursor tilt
 *   spin          a full turn of the autonomous Y rotation
 *
 * Any |ndc| > 1 on x or y means geometry left the frustum — i.e. a crop — and
 * fails the run. This is a shipping blocker, so it is a script rather than a
 * manual eyeball at a handful of sizes.
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const THREE = require(path.join(root, 'node_modules/three/build/three.cjs'));
const { buildInstances, boundingRadius, BOX_SIZE } = await import(
  path.join(root, '.verify/markGeometry.js')
);

/** Mirrors the camera fit in SpotNode.useFrame exactly. */
const FOV = 42;
const MARGIN = 1.1;

function fitDistance(radius, aspect) {
  const vFov = (FOV * Math.PI) / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
  const limiting = Math.min(vFov, hFov);
  return (radius / Math.sin(limiting / 2)) * MARGIN;
}

const MAX_TILT = (12 * Math.PI) / 180;

const VIEWPORTS = [
  { label: '375x667  (mobile)', w: 375, h: 667 },
  { label: '375x812  (mobile tall)', w: 375, h: 812 },
  { label: '768x1024 (tablet)', w: 768, h: 1024 },
  { label: '1024x768 (tablet landscape)', w: 1024, h: 768 },
  { label: '1440x900 (laptop)', w: 1440, h: 900 },
  { label: '1920x1080 (desktop)', w: 1920, h: 1080 },
  { label: '1920x600 (short desktop)', w: 1920, h: 600 },
];

let failures = 0;
let worstOverall = 0;

for (const vp of VIEWPORTS) {
  const layout = vp.w < 720 ? 'stacked' : 'wide';
  const lowPower = vp.w < 768;
  const count = lowPower ? 96 : 168;
  const offsetXIdle = vp.w >= 1024 ? 1.15 : 0;

  const instances = buildInstances(count, layout);
  const aspect = vp.w / vp.h;

  const camera = new THREE.PerspectiveCamera(FOV, aspect, 0.1, 100);
  const group = new THREE.Group();
  const half = (BOX_SIZE * Math.sqrt(3)) / 2;

  let worst = 0;

  for (let step = 0; step <= 40; step++) {
    const t = step / 40;

    const radius = boundingRadius(instances, t) + Math.abs(offsetXIdle * (1 - t));
    const dist = fitDistance(radius, aspect);
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);

    // Tilt extremes plus a full sweep of the autonomous spin.
    for (const tiltX of [-MAX_TILT, 0, MAX_TILT]) {
      for (const tiltZ of [-MAX_TILT * 0.25, 0, MAX_TILT * 0.25]) {
        for (let s = 0; s < 8; s++) {
          const spinY = (s / 8) * Math.PI * 2;
          group.rotation.set(tiltX * (1 - t * 0.7), spinY, tiltZ * (1 - t * 0.7));
          group.position.set(offsetXIdle * (1 - t), 0, 0);
          group.updateMatrixWorld(true);

          const p = new THREE.Vector3();
          for (const inst of instances) {
            p.lerpVectors(inst.idle, inst.target, t);
            // Check the box's outermost corner, not just its centre.
            const scale = inst.idleScale + (inst.targetScale - inst.idleScale) * t;
            for (const sx of [-1, 1]) {
              for (const sy of [-1, 1]) {
                for (const sz of [-1, 1]) {
                  const corner = new THREE.Vector3(
                    p.x + sx * half * scale,
                    p.y + sy * half * scale,
                    p.z + sz * half * scale,
                  );
                  corner.applyMatrix4(group.matrixWorld);
                  corner.project(camera);
                  worst = Math.max(worst, Math.abs(corner.x), Math.abs(corner.y));
                }
              }
            }
          }
        }
      }
    }
  }

  worstOverall = Math.max(worstOverall, worst);
  const ok = worst <= 1;
  if (!ok) failures++;
  const pct = ((1 - worst) * 100).toFixed(1);
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${vp.label.padEnd(28)} layout=${layout.padEnd(7)} ` +
      `max|ndc|=${worst.toFixed(4)}  margin=${pct}%`,
  );
}

console.log(
  `\n${failures === 0 ? 'All viewports pass' : `${failures} viewport(s) FAILED`} — ` +
    `worst |ndc| across every state: ${worstOverall.toFixed(4)} (must be <= 1.0)`,
);

process.exit(failures === 0 ? 0 : 1);
