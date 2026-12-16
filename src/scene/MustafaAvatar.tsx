import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { SCREENS_DATA } from '../data/screens';

useGLTF.preload('/assets/mustafa-avatar.glb');
useGLTF.preload('/assets/well-floor.glb');

/**
 * Mustafa Mertcan 3D avatar standing alone at the bottom of the well
 * inside a Prussian blue light pool.
 * Drives real Head, Neck, and Spine2 bones with smooth lerp toward the
 * hovered screen or pointer direction.
 */
export function MustafaAvatar() {
  const avatarGltf = useGLTF('/assets/mustafa-avatar.glb');
  const floorGltf = useGLTF('/assets/well-floor.glb');
  const rootRef = useRef<THREE.Group>(null);
  const bonesRef = useRef<{
    head: THREE.Bone | null;
    neck: THREE.Bone | null;
    spine: THREE.Bone | null;
  }>({ head: null, neck: null, spine: null });

  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const clonedAvatar = useMemo(() => avatarGltf.scene.clone(true), [avatarGltf.scene]);

  useEffect(() => {
    let head: THREE.Bone | null = null;
    let neck: THREE.Bone | null = null;
    let spine: THREE.Bone | null = null;

    clonedAvatar.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
      if ((obj as THREE.Bone).isBone) {
        const n = obj.name.toLowerCase();
        if (n === 'head') head = obj as THREE.Bone;
        else if (n === 'neck') neck = obj as THREE.Bone;
        else if (n === 'spine2' || n === 'spine1') spine = spine ?? (obj as THREE.Bone);
      }
    });

    bonesRef.current = { head, neck, spine };
  }, [clonedAvatar]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { cursorNDC, hoveredScreenId } = usePortfolioStore.getState();

    // Compute target yaw/pitch from hovered screen or cursor
    let targetYaw = cursorNDC.x * 0.55;
    let targetPitch = -cursorNDC.y * 0.24;

    if (hoveredScreenId !== null) {
      const scr = SCREENS_DATA.find((s) => s.id === hoveredScreenId);
      if (scr) {
        const angle = (scr.indexInRing / 3) * Math.PI * 2 + scr.ring * 0.65;
        targetYaw = Math.sin(angle) * 0.65;
        targetPitch = -0.18 + (2 - scr.ring) * 0.08;
      }
    }

    if (reducedMotion) {
      targetYaw *= 0.3;
      targetPitch *= 0.3;
    }

    const { head, neck, spine } = bonesRef.current;
    const lerpSpeed = Math.min(1, dt * 4.5);

    if (head) {
      head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetYaw * 0.65, lerpSpeed);
      head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetPitch * 0.7, lerpSpeed);
    }
    if (neck) {
      neck.rotation.y = THREE.MathUtils.lerp(neck.rotation.y, targetYaw * 0.25, lerpSpeed);
      neck.rotation.x = THREE.MathUtils.lerp(neck.rotation.x, targetPitch * 0.25, lerpSpeed);
    }
    if (spine) {
      spine.rotation.y = THREE.MathUtils.lerp(spine.rotation.y, targetYaw * 0.14, lerpSpeed);
      if (!reducedMotion) {
        // Gentle breathing idle
        spine.rotation.x = THREE.MathUtils.lerp(
          spine.rotation.x,
          Math.sin(t * 1.45) * 0.025,
          lerpSpeed
        );
      }
    } else if (rootRef.current) {
      // Fallback whole-body subtle turn if bone lookup fails
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetYaw * 0.35, lerpSpeed);
    }
  });

  return (
    <group position={[0, -11.5, 0]}>
      {/* Blender-exported architectural well floor + Prussian blue glow rings */}
      <primitive object={floorGltf.scene} position={[0, 0, 0]} />

      {/* Volumetric Prussian blue light pool cone */}
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.95, 2.3, 5.2, 36, 1, true]} />
        <meshBasicMaterial
          color="#134b8a"
          transparent
          opacity={0.11}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Prussian blue overhead pool spotlight + natural warm key for face fidelity */}
      <spotLight
        position={[0, 5.4, 1.5]}
        angle={0.48}
        penumbra={0.85}
        intensity={18}
        color="#246eb9"
        distance={14}
      />
      <pointLight position={[1.4, 2.2, 2.2]} intensity={4.2} color="#f2ede4" distance={8} />
      <pointLight position={[-1.8, 1.8, -1.2]} intensity={5.5} color="#0f4c8a" distance={9} />

      {/* Mustafa Mertcan 3D Avatar */}
      <group ref={rootRef} position={[0, 0.02, 0.35]} scale={1.12}>
        <primitive object={clonedAvatar} />
      </group>
    </group>
  );
}
