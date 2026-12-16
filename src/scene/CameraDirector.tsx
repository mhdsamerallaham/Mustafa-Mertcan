import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../store/usePortfolioStore';

export interface CameraDirectorProps {
  heroProgressRef: React.MutableRefObject<number>;
  avatarWorldPosRef: React.MutableRefObject<THREE.Vector3>;
  cameraShakeRef: React.MutableRefObject<number>;
  slowMoRemainingRef: React.MutableRefObject<number>;
}

/**
 * Progress-driven cinematic camera director for the Hero experience:
 * - 0.00..0.24 : Top-down tunnel descent through the spinning press screens
 * - 0.24..0.45 : Close-up shot on fists + Voronoi cracking aquarium glass
 * - 0.45..0.72 : Wide dramatic shot for glass shatter explosion + climb-out + camera shake
 * - 0.72..0.86 : Heroic low-angle shot with gentle zoom-in for victory pose in the ocean
 * - 0.86..1.00 : Over-the-shoulder / behind-avatar shot looking UP at the tunnel screens
 */
export function CameraDirector({
  heroProgressRef,
  avatarWorldPosRef,
  cameraShakeRef,
  slowMoRemainingRef,
}: CameraDirectorProps) {
  const { camera, size } = useThree();
  const smoothedProgressRef = useRef(0);

  const desiredPos = useMemo(() => new THREE.Vector3(0, 13.6, 0.12), []);
  const desiredLook = useMemo(() => new THREE.Vector3(0, -9.2, 0), []);
  const currentLook = useMemo(() => new THREE.Vector3(0, -9.2, 0), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const slowScale = slowMoRemainingRef.current > 0 ? 0.35 : 1.0;
    const effectiveDt = dt * slowScale;

    const { cursorNDC, reducedMotion } = usePortfolioStore.getState();

    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      THREE.MathUtils.clamp(heroProgressRef.current, 0, 1),
      6.5,
      effectiveDt
    );

    const p = smoothedProgressRef.current;
    const avatarPos = avatarWorldPosRef.current;
    const isPortrait = size.width < size.height;

    // Portrait/mobile framing adjustments so fishbowl, Mustafa, and tunnel rings fit cleanly
    const zScale = isPortrait ? 1.28 : 1.0;
    const fovBoost = isPortrait ? 11 : 0;

    const swayX = reducedMotion || isPortrait ? 0 : cursorNDC.x * 0.36;
    const swayY = reducedMotion || isPortrait ? 0 : cursorNDC.y * 0.16;

    let targetFov = 56 + fovBoost;

    if (p < 0.24) {
      // Shot 1: Overhead descent through the spinning Zoetrope screens
      const localT = p / 0.24;
      const ease = localT * localT * (3 - 2 * localT);
      desiredPos.set(
        THREE.MathUtils.lerp(0, isPortrait ? 0.35 : 0.55, ease) + swayX,
        THREE.MathUtils.lerp(isPortrait ? 14.8 : 13.6, -5.2, ease) + swayY,
        THREE.MathUtils.lerp(0.12, 2.75 * zScale, Math.pow(ease, 1.35))
      );
      desiredLook.set(
        0,
        THREE.MathUtils.lerp(-9.2, -7.85, ease),
        THREE.MathUtils.lerp(0, 0.95, ease)
      );
      targetFov = THREE.MathUtils.lerp(56, 48, ease) + fovBoost;
    } else if (p < 0.45) {
      // Shot 2 (Yumruk anları): Close-up framing fists + round glass fishbowl
      const localT = (p - 0.24) / 0.21;
      const ease = localT * localT * (3 - 2 * localT);
      desiredPos.set(
        THREE.MathUtils.lerp(isPortrait ? 0.35 : 0.55, isPortrait ? 0.48 : 0.72, ease) + swayX * 0.45,
        THREE.MathUtils.lerp(-5.2, isPortrait ? -7.65 : -7.72, ease) + swayY * 0.4,
        THREE.MathUtils.lerp(2.75 * zScale, 2.68 * zScale, ease)
      );
      desiredLook.set(
        0,
        THREE.MathUtils.lerp(-7.85, -7.82, ease),
        THREE.MathUtils.lerp(0.95, 1.02, ease)
      );
      targetFov = THREE.MathUtils.lerp(48, 45, ease) + fovBoost;
    } else if (p < 0.72) {
      // Shot 3 (Kırılma & Çıkış): Wide dramatic shot for shard burst + climb-out
      const localT = (p - 0.45) / 0.27;
      const ease = localT * localT * (3 - 2 * localT);
      desiredPos.set(
        THREE.MathUtils.lerp(isPortrait ? 0.48 : 0.72, isPortrait ? 1.55 : 2.35, ease) + swayX * 0.75,
        THREE.MathUtils.lerp(isPortrait ? -7.65 : -7.72, -7.05, ease) + swayY * 0.6,
        THREE.MathUtils.lerp(2.68 * zScale, 6.85 * zScale, ease)
      );
      desiredLook.set(
        avatarPos.x * 0.2,
        THREE.MathUtils.lerp(-7.82, -7.85, ease),
        THREE.MathUtils.lerp(1.02, avatarPos.z * 0.72, ease)
      );
      targetFov = THREE.MathUtils.lerp(45, 60, ease) + fovBoost;
    } else if (p < 0.86) {
      // Shot 4 (Zafer): Low-angle heroic portrait with subtle zoom-in
      const localT = (p - 0.72) / 0.14;
      const ease = localT * localT * (3 - 2 * localT);
      desiredPos.set(
        THREE.MathUtils.lerp(isPortrait ? 1.55 : 2.35, isPortrait ? 0.75 : 1.05, ease) + swayX * 0.55,
        THREE.MathUtils.lerp(-7.05, isPortrait ? -8.3 : -8.48, ease) + swayY * 0.35,
        THREE.MathUtils.lerp(6.85 * zScale, 5.15 * zScale, ease)
      );
      desiredLook.set(
        avatarPos.x,
        THREE.MathUtils.lerp(-7.85, -7.35, ease),
        THREE.MathUtils.lerp(avatarPos.z * 0.72, avatarPos.z, ease)
      );
      targetFov = THREE.MathUtils.lerp(60, 46, ease) + fovBoost;
    } else {
      // Shot 5 (Son faz): Wide zoom-out behind Mustafa's back so full body + photo tunnel are clearly visible!
      const localT = (p - 0.86) / 0.14;
      const ease = localT * localT * (3 - 2 * localT);
      desiredPos.set(
        THREE.MathUtils.lerp(isPortrait ? 0.75 : 1.05, isPortrait ? 1.1 : 1.65, ease) + swayX * 0.65,
        THREE.MathUtils.lerp(isPortrait ? -8.3 : -8.48, isPortrait ? -6.95 : -7.05, ease) + swayY * 0.45,
        THREE.MathUtils.lerp(5.15 * zScale, avatarPos.z + (isPortrait ? 5.65 : 4.55), ease)
      );
      desiredLook.set(
        0,
        THREE.MathUtils.lerp(-7.35, isPortrait ? -6.45 : -6.75, ease),
        THREE.MathUtils.lerp(avatarPos.z, 0.75, ease)
      );
      targetFov = THREE.MathUtils.lerp(46, 62, ease) + (isPortrait ? 8 : 0);
    }

    // Smooth camera position & look target with damp
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 6.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 6.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 6.2, dt);

    currentLook.x = THREE.MathUtils.damp(currentLook.x, desiredLook.x, 6.8, dt);
    currentLook.y = THREE.MathUtils.damp(currentLook.y, desiredLook.y, 6.8, dt);
    currentLook.z = THREE.MathUtils.damp(currentLook.z, desiredLook.z, 6.8, dt);

    // Apply decaying shatter impact camera shake
    if (cameraShakeRef.current > 0.001) {
      cameraShakeRef.current = THREE.MathUtils.damp(cameraShakeRef.current, 0, 5.5, dt);
      const amp = cameraShakeRef.current * (reducedMotion ? 0.04 : 0.24);
      camera.position.x += Math.sin(t * 48.0) * amp;
      camera.position.y += Math.cos(t * 53.0) * amp * 0.85;
      camera.position.z += Math.sin(t * 39.0) * amp * 0.5;
    }

    camera.lookAt(currentLook);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.damp(camera.fov, targetFov, 5.5, dt);
      if (Math.abs(nextFov - camera.fov) > 0.02) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
