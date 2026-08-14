'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

import { BRAND } from '@/lib/brand';

import {
  BOX_SIZE,
  boundingRadius,
  buildInstances,
  nodeCenters,
  type MorphLayout,
} from './markGeometry';

const COLOR_NAVY = new THREE.Color(BRAND.navyLift);
const COLOR_EMERALD = new THREE.Color(BRAND.emerald);
const COLOR_EMERALD_BRIGHT = new THREE.Color(BRAND.emeraldBright);

/** Maximum cursor tilt, in radians (~12°). */
const MAX_TILT = (12 * Math.PI) / 180;

export type SpotNodeProps = {
  /** Morph progress 0→1, written by GSAP ScrollTrigger. Read, never set, here. */
  progressRef: React.MutableRefObject<number>;
  /** Normalised pointer position (-1..1). */
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  layout: MorphLayout;
  lowPower: boolean;
  enableTilt: boolean;
  reducedMotion: boolean;
  /** Currently highlighted node, driven by hover on either the 3D nodes or the HTML list. */
  activeNode: number | null;
  onNodeHover: (index: number | null) => void;
  /**
   * Horizontal offset at rest, in world units, so the object clears the hero
   * copy panel on wide screens. Eases back to centre as the map forms, since
   * the formed diagram is the sole focus of its own section.
   */
  offsetXIdle: number;
};

export function SpotNode({
  progressRef,
  pointerRef,
  layout,
  lowPower,
  enableTilt,
  reducedMotion,
  activeNode,
  onNodeHover,
  offsetXIdle,
}: SpotNodeProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;

  const count = lowPower ? 96 : 168;
  const instances = useMemo(() => buildInstances(count, layout), [count, layout]);
  const centers = useMemo(() => nodeCenters(layout), [layout]);

  // Scratch objects, reused every frame so the render loop allocates nothing.
  const scratch = useMemo(
    () => ({
      matrix: new THREE.Matrix4(),
      position: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      euler: new THREE.Euler(),
      scale: new THREE.Vector3(),
      color: new THREE.Color(),
      target: new THREE.Vector3(),
    }),
    [],
  );

  const smoothTilt = useRef({ x: 0, y: 0 });
  const cameraDistance = useRef(8);

  // Colours only change when the highlighted node changes, so they are written
  // outside the frame loop.
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    instances.forEach((inst, i) => {
      const base = inst.bracket === 'navy' ? COLOR_NAVY : COLOR_EMERALD;
      const isActive = activeNode !== null && inst.nodeIndex === activeNode;
      scratch.color.copy(isActive ? COLOR_EMERALD_BRIGHT : base);
      mesh.setColorAt(i, scratch.color);
    });

    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [activeNode, instances, scratch]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const group = groupRef.current;
    if (!mesh || !group) return;

    // Reduced motion snaps straight to the formed six-node state.
    const t = reducedMotion ? 1 : THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < instances.length; i++) {
      const inst = instances[i]!;

      scratch.position.lerpVectors(inst.idle, inst.target, t);

      const s = THREE.MathUtils.lerp(inst.idleScale, inst.targetScale, t);
      scratch.scale.setScalar(s);

      // Per-instance spin unwinds as the object forms, so the six nodes settle
      // into clean alignment rather than staying visually noisy.
      scratch.euler.set(
        inst.spin.x * (1 - t),
        inst.spin.y * (1 - t),
        inst.spin.z * (1 - t),
      );
      scratch.quaternion.setFromEuler(scratch.euler);

      scratch.matrix.compose(scratch.position, scratch.quaternion, scratch.scale);
      mesh.setMatrixAt(i, scratch.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    if (!reducedMotion) {
      // Autonomous rotation, easing off as the map forms so the final diagram
      // is readable rather than spinning.
      const spinRate = 0.16 * (1 - t * 0.92);
      group.rotation.y += spinRate * dt;

      if (enableTilt) {
        const p = pointerRef.current;
        const targetX = -p.y * MAX_TILT * (1 - t * 0.7);
        const targetY = p.x * MAX_TILT * (1 - t * 0.7);
        smoothTilt.current.x += (targetX - smoothTilt.current.x) * Math.min(1, dt * 4);
        smoothTilt.current.y += (targetY - smoothTilt.current.y) * Math.min(1, dt * 4);
        group.rotation.x = smoothTilt.current.x;
        group.rotation.z = smoothTilt.current.y * 0.25;
      } else {
        group.rotation.x = 0;
        group.rotation.z = 0;
      }
    } else {
      group.rotation.set(0, 0, 0);
    }

    const offsetX = offsetXIdle * (1 - t);
    group.position.x = offsetX;

    // --- Camera fitting -------------------------------------------------
    // The object is fitted by BOUNDING SPHERE, not bounding box. A sphere is
    // rotation-invariant, so once it fits the frustum no amount of idle spin or
    // cursor tilt at any morph progress can push geometry outside the frame.
    // The horizontal offset is added to the radius so the shifted object is
    // still fully contained.
    const radius = boundingRadius(instances, t) + Math.abs(offsetX);

    const vFov = (camera.fov * Math.PI) / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const limiting = Math.min(vFov, hFov);
    // Verified by scripts/verify-framing.mjs: at 1.10 the worst case across
    // every breakpoint, morph step, tilt extreme and spin angle is |ndc| ~0.93,
    // so ~7% of the frame is still clear at the tightest viewport.
    const margin = 1.1;
    const needed = (radius / Math.sin(limiting / 2)) * margin;

    // Damped so the fit adjusts smoothly instead of snapping on resize.
    cameraDistance.current += (needed - cameraDistance.current) * Math.min(1, dt * 6);
    camera.position.set(0, 0, cameraDistance.current);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    void state;
  });

  const nodesInteractive = !reducedMotion;

  return (
    <>
      {/* Architectural model lighting — a clear key, a soft fill, and an
          emerald rim. No neon, no heavy glass refraction. */}
      <ambientLight intensity={0.55} color={BRAND.paper} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} color={BRAND.paper} />
      <directionalLight position={[-5, -2, -4]} intensity={1.5} color={BRAND.emerald} />
      <directionalLight position={[-3, 4, -5]} intensity={0.7} color={BRAND.emeraldBright} />

      <group ref={groupRef}>
        <instancedMesh
          ref={meshRef}
          args={[undefined, undefined, instances.length]}
          frustumCulled={false}
        >
          <boxGeometry args={[BOX_SIZE, BOX_SIZE, BOX_SIZE]} />
          <meshStandardMaterial
            flatShading
            roughness={0.62}
            metalness={0.12}
            envMapIntensity={0.4}
          />
        </instancedMesh>

        {/* Invisible hit proxies for the six nodes. Enlarged well beyond the
            visible ring so they are comfortable to hit with a finger. */}
        {nodesInteractive &&
          centers.map((center, i) => (
            <mesh
              key={i}
              position={[center.x, center.y, center.z]}
              onPointerOver={(e) => {
                e.stopPropagation();
                if (progressRef.current > 0.55) onNodeHover(i);
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                onNodeHover(null);
              }}
              visible={false}
            >
              <sphereGeometry args={[0.55, 8, 8]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          ))}
      </group>
    </>
  );
}
