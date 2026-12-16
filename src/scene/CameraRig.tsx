import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../store/usePortfolioStore';

const TMP_POS = new THREE.Vector3();
const TMP_LOOK = new THREE.Vector3();

/**
 * Scroll-driven camera choreography:
 * 0.00 -> 0.66 : Descent through the 3 narrowing, accelerating rings of curved screens
 * 0.66 -> 0.84 : Bottom arrival at Prussian blue light pool (Avatar + Zoetrope screen)
 * 0.84 -> 1.00 : Final vertical pull-up — the well becomes a luminous ring of light
 */
export function CameraRig() {
  const { camera } = useThree();
  const currentLook = useRef(new THREE.Vector3(0, 3, -3));
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { scrollProgress, cursorNDC, activeScreenId } = usePortfolioStore.getState();

    const swayX = reducedMotion || activeScreenId !== null ? 0 : cursorNDC.x * 0.45;
    const swayY = reducedMotion || activeScreenId !== null ? 0 : cursorNDC.y * 0.25;

    if (scrollProgress < 0.66) {
      // Phase 1: Descent inside the dark well
      const t = scrollProgress / 0.66;
      const y = THREE.MathUtils.lerp(6.8, -5.8, t);
      const z = THREE.MathUtils.lerp(1.6, 1.1, t);
      TMP_POS.set(swayX * 0.8, y + swayY * 0.3, z);
      TMP_LOOK.set(swayX * 0.4, y - 1.4, -3.5);
    } else if (scrollProgress < 0.84) {
      // Phase 2: Bottom Prussian blue light pool — Avatar & Zoetrope screen
      const t = (scrollProgress - 0.66) / 0.18;
      const ease = t * t * (3 - 2 * t);
      TMP_POS.set(
        THREE.MathUtils.lerp(swayX * 0.8, swayX * 0.6, ease),
        THREE.MathUtils.lerp(-5.8, -9.65, ease) + swayY * 0.2,
        THREE.MathUtils.lerp(1.1, 4.15, ease)
      );
      TMP_LOOK.set(
        swayX * 0.25,
        THREE.MathUtils.lerp(-7.2, -10.1, ease),
        THREE.MathUtils.lerp(-3.5, -0.6, ease)
      );
    } else {
      // Phase 3: Final pull-up — camera rises high above the well looking down
      const t = (scrollProgress - 0.84) / 0.16;
      const ease = t * t * (3 - 2 * t);
      TMP_POS.set(
        THREE.MathUtils.lerp(swayX * 0.6, 0, ease),
        THREE.MathUtils.lerp(-9.65, 22.0, ease),
        THREE.MathUtils.lerp(4.15, 0.05, ease)
      );
      TMP_LOOK.set(0, THREE.MathUtils.lerp(-10.1, -11.5, ease), THREE.MathUtils.lerp(-0.6, 0, ease));
    }

    const smooth = Math.min(1, dt * (reducedMotion ? 8 : 4.5));
    camera.position.lerp(TMP_POS, smooth);
    currentLook.current.lerp(TMP_LOOK, smooth);
    camera.lookAt(currentLook.current);

    // Gentle FOV breathing with velocity
    if (camera instanceof THREE.PerspectiveCamera) {
      const vel = Math.min(Math.abs(usePortfolioStore.getState().scrollVelocity), 1.5);
      const targetFov = reducedMotion ? 48 : 48 + vel * 6.5;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 4);
        camera.updateProjectionMatrix();
      }
    }

    // Keep state reference live
    void state;
  });

  return null;
}
