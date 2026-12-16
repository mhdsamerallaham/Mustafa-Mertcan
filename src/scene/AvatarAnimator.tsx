import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../store/usePortfolioStore';

export const AVATAR_URL = '/assets/mustafa-avatar.glb?v=4';
useGLTF.preload(AVATAR_URL);

export const REQUIRED_AVATAR_CLIPS = [
  'hit_glass',
  'climb_out',
  'victory',
  'look_up',
] as const;

export type AvatarClipName = (typeof REQUIRED_AVATAR_CLIPS)[number];

const FORBIDDEN_CLIP = 'AvatarRootAction';
const CROSSFADE_WINDOW = 0.04;

interface PhaseWindow {
  clip: AvatarClipName;
  start: number;
  end: number;
}

const PHASES: readonly PhaseWindow[] = [
  { clip: 'hit_glass', start: 0.0, end: 0.45 },
  { clip: 'climb_out', start: 0.45, end: 0.72 },
  { clip: 'victory', start: 0.72, end: 0.86 },
  { clip: 'look_up', start: 0.86, end: 1.0 },
];

/**
 * Strips Mixamo "mixamorig" / "mixamorig:" prefixes from track names
 * and removes any Hips.position track so root motion stays purely In-Place
 * while CatmullRomCurve3 drives world position.
 */
function sanitizeMixamoClip(source: THREE.AnimationClip): THREE.AnimationClip {
  const cleanedTracks: THREE.KeyframeTrack[] = [];

  for (const track of source.tracks) {
    const cleanedName = track.name.replace(/mixamorig[:_]?/gi, '');

    // Remove Hips.position (root translation) so In-Place motion never fights the spline
    if (/(^|[./])Hips\.position$/i.test(cleanedName)) {
      continue;
    }

    const clonedTrack = track.clone();
    clonedTrack.name = cleanedName;
    cleanedTracks.push(clonedTrack);
  }

  return new THREE.AnimationClip(source.name, source.duration, cleanedTracks);
}

/**
 * Computes normalized blend weight for a phase with a 0.04 progress crossfade window
 * at every boundary between adjacent clips.
 */
function computePhaseWeight(p: number, start: number, end: number, isFirst: boolean, isLast: boolean): number {
  const half = CROSSFADE_WINDOW * 0.5;
  const fadeIn = isFirst ? 1 : THREE.MathUtils.smoothstep(p, start - half, start + half);
  const fadeOut = isLast ? 1 : 1 - THREE.MathUtils.smoothstep(p, end - half, end + half);
  return fadeIn * fadeOut;
}

export interface AvatarAnimatorProps {
  heroProgressRef: React.MutableRefObject<number>;
  avatarWorldPosRef: React.MutableRefObject<THREE.Vector3>;
  slowMoRemainingRef: React.MutableRefObject<number>;
}

/**
 * Professional scroll-scrubbed GLB AnimationMixer controller for Mustafa's 3D avatar:
 * - Zero manual bone rotations anywhere.
 * - Never plays the static "AvatarRootAction" clip.
 * - Scrubs Mixamo In-Place clips (hit_glass, climb_out, victory, look_up) via smoothed progress.
 * - Crossfades smoothly across 0.04 progress windows.
 * - Drives world translation along a CatmullRomCurve3 (tunnel -> aquarium -> ocean).
 */
export function AvatarAnimator({
  heroProgressRef,
  avatarWorldPosRef,
  slowMoRemainingRef,
}: AvatarAnimatorProps) {
  const gltf = useGLTF(AVATAR_URL);
  const avatarGroupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const smoothedProgressRef = useRef(0);

  // World-space trajectory: inside tunnel/aquarium -> island edge -> open ocean
  const pathCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, -9.055, 0.35), // Inside aquarium facing glass
          new THREE.Vector3(0, -9.055, 0.72), // At glass plane on shatter
          new THREE.Vector3(0, -9.01, 1.38),  // Climbing / stepping over island rim
          new THREE.Vector3(0, -9.2, 2.15),   // Entering shallow ocean water
          new THREE.Vector3(0, -9.26, 2.95),  // Standing poised in the open ocean
        ],
        false,
        'catmullrom',
        0.5
      ),
    []
  );

  const curvePoint = useMemo(() => new THREE.Vector3(), []);

  // Build mixer and sanitized actions strictly for the 4 Mixamo clips (never AvatarRootAction)
  const { mixer, actions } = useMemo(() => {
    const animMixer = new THREE.AnimationMixer(gltf.scene);
    const map: Partial<Record<AvatarClipName, THREE.AnimationAction>> = {};

    for (const rawClip of gltf.animations) {
      if (rawClip.name === FORBIDDEN_CLIP) {
        continue;
      }

      const normalizedName = rawClip.name.trim().toLowerCase();
      const matchedKey = REQUIRED_AVATAR_CLIPS.find((req) => normalizedName === req);
      if (!matchedKey) {
        continue;
      }

      const cleanClip = sanitizeMixamoClip(rawClip);
      const action = animMixer.clipAction(cleanClip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.clampWhenFinished = true;
      action.enabled = true;
      action.setEffectiveWeight(0);
      action.setEffectiveTimeScale(1);
      action.play();
      map[matchedKey] = action;
    }

    return { mixer: animMixer, actions: map };
  }, [gltf.scene, gltf.animations]);

  useEffect(() => {
    // Ground avatar feet at local (0, 0, 0)
    gltf.scene.position.set(0, 0, 0);
    gltf.scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const center = box.getCenter(new THREE.Vector3());
    gltf.scene.position.set(-center.x, -box.min.y, -center.z);

    gltf.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
    };
  }, [gltf.scene, mixer]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const slowScale = slowMoRemainingRef.current > 0 ? 0.3 : 1.0;
    const effectiveDt = dt * slowScale;
    const { reducedMotion, cursorNDC } = usePortfolioStore.getState();

    // Smooth scroll progress with THREE.MathUtils.damp
    const targetProgress = THREE.MathUtils.clamp(heroProgressRef.current, 0, 1);
    const dampLambda = reducedMotion ? 12 : 6.5;
    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      targetProgress,
      dampLambda,
      effectiveDt
    );

    const p = smoothedProgressRef.current;

    // 1. Scrub all available Mixamo/baked clips with 0.04 crossfade windows
    let weightTotal = 0;
    const rawWeights: number[] = [];

    for (let i = 0; i < PHASES.length; i++) {
      const phase = PHASES[i];
      const w = computePhaseWeight(p, phase.start, phase.end, i === 0, i === PHASES.length - 1);
      rawWeights.push(w);
      if (actions[phase.clip]) {
        weightTotal += w;
      }
    }

    for (let i = 0; i < PHASES.length; i++) {
      const phase = PHASES[i];
      const action = actions[phase.clip];
      if (!action) continue;

      const normalizedWeight = weightTotal > 0 ? rawWeights[i] / weightTotal : 0;
      action.setEffectiveWeight(normalizedWeight);

      const duration = Math.max(0.001, action.getClip().duration);
      const localP = THREE.MathUtils.clamp(
        (p - phase.start) / Math.max(0.001, phase.end - phase.start),
        0,
        1
      );

      if (phase.clip === 'climb_out') {
        // Strictly scrubbed to match CatmullRomCurve3 world travel
        action.time = Math.min(duration - 0.001, localP * duration);
      } else if (phase.clip === 'hit_glass') {
        // Scrubbed with scroll + live punch rhythm so he keeps fighting the glass even while viewing
        const liveOffset = reducedMotion ? 0 : t * 0.85;
        action.time = ((localP * 3 * duration) + liveOffset) % duration;
      } else {
        // victory & look_up: scrubbed + subtle continuous life so he never freezes when scroll stops
        const liveOffset = reducedMotion ? 0 : t * 0.45;
        action.time = ((localP * duration) + liveOffset) % duration;
      }
    }

    // Evaluate scrubbed pose immediately
    mixer.update(0);

    // 2. Drive world position strictly along CatmullRomCurve3 (aquarium -> ocean)
    const curveT = THREE.MathUtils.smoothstep(p, 0.44, 0.74);
    pathCurve.getPointAt(THREE.MathUtils.clamp(curveT, 0, 1), curvePoint);

    avatarWorldPosRef.current.copy(curvePoint);

    if (avatarGroupRef.current) {
      avatarGroupRef.current.position.copy(curvePoint);

      // Smooth root yaw:
      // - Hit & Climb: faces outward (+Z, yaw = 0) through the glass
      // - Victory: slight charismatic 3/4 turn (0.22 rad) raising both hands
      // - Final phase (look_up): turns his back to the ocean (PI) and looks UP into the tunnel!
      const victoryBlend = THREE.MathUtils.smoothstep(p, 0.70, 0.76);
      const lookUpBlend = THREE.MathUtils.smoothstep(p, 0.84, 0.90);
      const sway = reducedMotion ? 0 : cursorNDC.x * 0.22;

      const yawAfterVictory = THREE.MathUtils.lerp(0, 0.22, victoryBlend);
      const targetYaw = THREE.MathUtils.lerp(yawAfterVictory, Math.PI + sway, lookUpBlend);

      avatarGroupRef.current.rotation.y = THREE.MathUtils.damp(
        avatarGroupRef.current.rotation.y,
        targetYaw,
        5.5,
        effectiveDt
      );
    }

    if (shadowRef.current) {
      shadowRef.current.position.set(curvePoint.x, curvePoint.y + 0.015, curvePoint.z);
    }
  });

  return (
    <group>
      {/* Dynamic contact shadow tracking avatar along the CatmullRomCurve3 */}
      <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -9.04, 0.35]}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#020814" transparent opacity={0.58} depthWrite={false} />
      </mesh>

      {/* Dedicated 3-point hero lighting for Mustafa across aquarium & ocean */}
      <pointLight position={[0, -5.6, 1.4]} intensity={14} color="#9ad4ff" distance={14} />
      <pointLight position={[2.4, -6.8, 4.4]} intensity={9} color="#f5efe6" distance={12} />
      <pointLight position={[-2.2, -7.1, 3.2]} intensity={7} color="#2c84e0" distance={12} />

      {/* Mustafa Mertcan 3D Avatar */}
      <group ref={avatarGroupRef} position={[0, -9.055, 0.35]} scale={1.16}>
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
}
