import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { RigidBody, type RapierRigidBody } from '@react-three/rapier';
import type { ScreenItem } from '../data/screens';
import { ScreenTextureController } from './ScreenTextureCanvas';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { recordScreenOpen } from '../lib/api';

interface CurvedScreenProps {
  screen: ScreenItem;
  radius: number;
  angle: number;
  width: number;
  height: number;
}

/**
 * Curved cylinder-segment screen that:
 * 1. Displays a live top-to-bottom scrolling editorial recording.
 * 2. Detaches briefly with Rapier physics sag/sway on click (physics runs ONLY on interaction).
 * 3. Smoothly unrolls from curved -> flat panel toward the camera.
 */
export function CurvedScreen({ screen, radius, angle, width, height }: CurvedScreenProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<RapierRigidBody>(null);
  const unrollRef = useRef(0);
  const hoverBoostRef = useRef(0);

  const isMobile = usePortfolioStore((s) => s.isMobile);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const activeScreenId = usePortfolioStore((s) => s.activeScreenId);
  const hoveredScreenId = usePortfolioStore((s) => s.hoveredScreenId);
  const openScreen = usePortfolioStore((s) => s.openScreen);
  const setHoveredScreenId = usePortfolioStore((s) => s.setHoveredScreenId);
  const setPhysicsActive = usePortfolioStore((s) => s.setPhysicsActive);
  const incrementScreenCount = usePortfolioStore((s) => s.incrementScreenCount);

  const isActive = activeScreenId === screen.id;
  const isHovered = hoveredScreenId === screen.id;

  const controller = useMemo(
    () => new ScreenTextureController(screen, isMobile),
    [screen, isMobile]
  );

  useEffect(() => {
    return () => controller.dispose();
  }, [controller]);

  // Build morphable curved/flat BufferGeometry
  const segX = isMobile ? 14 : 24;
  const segY = 2;

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const curvedPositions = new Float32Array(pos.array.length);
    const flatPositions = new Float32Array(pos.array.length);

    for (let i = 0; i < pos.count; i++) {
      const fx = pos.getX(i);
      const fy = pos.getY(i);
      flatPositions[i * 3] = fx;
      flatPositions[i * 3 + 1] = fy;
      flatPositions[i * 3 + 2] = 0;

      // Bend inward along cylinder arc of `radius`
      const theta = fx / radius;
      const cx = Math.sin(theta) * radius;
      const cz = (1 - Math.cos(theta)) * radius;
      curvedPositions[i * 3] = cx;
      curvedPositions[i * 3 + 1] = fy;
      curvedPositions[i * 3 + 2] = cz;

      pos.setXYZ(i, cx, fy, cz);
    }

    geo.userData.curvedPositions = curvedPositions;
    geo.userData.flatPositions = flatPositions;
    geo.computeVertexNormals();
    return geo;
  }, [width, height, radius, segX, segY]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  // Trigger brief Rapier physics impulse on detachment, then pause physics to save CPU
  useEffect(() => {
    if (!isActive || reducedMotion) return;
    if (bodyRef.current) {
      bodyRef.current.setLinvel({ x: 0, y: -0.65, z: 0.45 }, true);
      bodyRef.current.setAngvel({ x: 0.25, y: 0.12, z: -0.18 }, true);
    }
    const timer = window.setTimeout(() => {
      setPhysicsActive(false);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [isActive, reducedMotion, setPhysicsActive]);

  useFrame((_, delta) => {
    const vel = usePortfolioStore.getState().scrollVelocity;
    controller.render(delta, vel, reducedMotion);

    const targetUnroll = isActive ? 1 : 0;
    const prevUnroll = unrollRef.current;
    unrollRef.current = THREE.MathUtils.lerp(unrollRef.current, targetUnroll, Math.min(1, delta * 5.5));

    // Only update vertices while morphing
    if (Math.abs(unrollRef.current - prevUnroll) > 0.0005) {
      const pos = geometry.attributes.position as THREE.BufferAttribute;
      const curved = geometry.userData.curvedPositions as Float32Array;
      const flat = geometry.userData.flatPositions as Float32Array;
      const u = unrollRef.current;
      for (let i = 0; i < pos.count; i++) {
        const ix = i * 3;
        pos.setXYZ(
          i,
          THREE.MathUtils.lerp(curved[ix], flat[ix], u),
          THREE.MathUtils.lerp(curved[ix + 1], flat[ix + 1], u),
          THREE.MathUtils.lerp(curved[ix + 2], flat[ix + 2], u)
        );
      }
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
    }

    // Subtle pull inward toward well center when hovered or active
    hoverBoostRef.current = THREE.MathUtils.lerp(
      hoverBoostRef.current,
      isActive ? 1.45 : isHovered ? 0.35 : 0,
      Math.min(1, delta * 7)
    );
    if (meshRef.current) {
      meshRef.current.position.z = hoverBoostRef.current;
      const s = 1 + (isActive ? 0.14 : isHovered ? 0.04 : 0);
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, s, Math.min(1, delta * 7)));
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    openScreen(screen.id);
    recordScreenOpen(screen.id).then((count) => {
      incrementScreenCount(screen.id, count);
    });
  };

  const posX = Math.sin(angle) * radius;
  const posZ = Math.cos(angle) * radius;
  // Face inward toward the center of the well
  const rotY = angle + Math.PI;

  return (
    <group position={[posX, 0, posZ]} rotation={[0, rotY, 0]}>
      <RigidBody
        ref={bodyRef}
        type={isActive && !reducedMotion ? 'dynamic' : 'kinematicPosition'}
        colliders="cuboid"
        linearDamping={4.2}
        angularDamping={4.5}
        gravityScale={0.22}
      >
        <mesh
          ref={meshRef}
          geometry={geometry}
          onClick={handleClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredScreenId(screen.id);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredScreenId(null);
            document.body.style.cursor = 'auto';
          }}
        >
          <meshStandardMaterial
            map={controller.texture}
            emissive="#123a68"
            emissiveMap={controller.texture}
            emissiveIntensity={isActive ? 1.05 : isHovered ? 0.85 : 0.58}
            roughness={0.32}
            metalness={0.18}
            side={THREE.DoubleSide}
          />
        </mesh>
      </RigidBody>
    </group>
  );
}
