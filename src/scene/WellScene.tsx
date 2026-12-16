import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Physics, CuboidCollider } from '@react-three/rapier';
import { SCREENS_DATA } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { CurvedScreen } from './CurvedScreen';
import { MustafaAvatar } from './MustafaAvatar';
import { ZoetropeScreen } from './ZoetropeScreen';
import { CameraRig } from './CameraRig';
import { PostFX } from './PostFX';

interface RingConfig {
  ringIndex: number;
  y: number;
  radius: number;
  baseSpeed: number;
  screenWidth: number;
  screenHeight: number;
}

const RINGS: RingConfig[] = [
  { ringIndex: 0, y: 4.3, radius: 5.3, baseSpeed: 0.075, screenWidth: 3.3, screenHeight: 2.85 },
  { ringIndex: 1, y: -0.1, radius: 4.35, baseSpeed: 0.135, screenWidth: 2.9, screenHeight: 2.55 },
  { ringIndex: 2, y: -4.4, radius: 3.45, baseSpeed: 0.215, screenWidth: 2.5, screenHeight: 2.25 },
];

function WellArchitecture() {
  const ringGlowRef = useRef<THREE.MeshBasicMaterial>(null);
  const isMobile = usePortfolioStore((s) => s.isMobile);

  // Architectural ribs descending along the well walls (fewer on mobile)
  const ribHeights = useMemo(() => {
    const count = isMobile ? 7 : 12;
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      return {
        y: THREE.MathUtils.lerp(7.5, -10.5, t),
        radius: THREE.MathUtils.lerp(6.4, 3.2, t),
      };
    });
  }, [isMobile]);

  useFrame((_, delta) => {
    if (!ringGlowRef.current) return;
    const p = usePortfolioStore.getState().scrollProgress;
    // In final pull-up (p > 0.84), intensify the luminous ring of light
    const finalBoost = THREE.MathUtils.smoothstep(p, 0.82, 0.96);
    const targetOpacity = THREE.MathUtils.lerp(0.24, 0.95, finalBoost);
    ringGlowRef.current.opacity = THREE.MathUtils.lerp(
      ringGlowRef.current.opacity,
      targetOpacity,
      Math.min(1, delta * 4)
    );
  });

  return (
    <group>
      {/* Dark tapered well cylinder */}
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[6.9, 3.8, 22, isMobile ? 28 : 48, 1, true]} />
        <meshStandardMaterial
          color="#050608"
          roughness={0.92}
          metalness={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Concentric structural rings that become a radiant ring of light at the finale */}
      {ribHeights.map((rib, idx) => (
        <mesh key={idx} position={[0, rib.y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[rib.radius, 0.025, 8, isMobile ? 36 : 64]} />
          <meshBasicMaterial
            ref={idx === 0 ? ringGlowRef : undefined}
            color={idx === 0 ? '#7bb8f5' : '#164e87'}
            transparent
            opacity={idx === 0 ? 0.55 : 0.28}
          />
        </mesh>
      ))}

      {/* Crown light ring at top of well for the Final pull-up silhouette */}
      <mesh position={[0, 7.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6.4, 0.07, 12, isMobile ? 48 : 80]} />
        <meshBasicMaterial color="#4b93db" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

function ScreenRing({ config }: { config: RingConfig }) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const activeScreenId = usePortfolioStore((s) => s.activeScreenId);

  const ringScreens = useMemo(
    () => SCREENS_DATA.filter((s) => s.ring === config.ringIndex),
    [config.ringIndex]
  );

  const hasActiveScreen = ringScreens.some((s) => s.id === activeScreenId);

  useFrame((_, delta) => {
    if (!groupRef.current || hasActiveScreen) return;
    const dt = Math.min(delta, 0.05);
    const vel = usePortfolioStore.getState().scrollVelocity;

    // Velocity-driven rotation: narrows & accelerates as you go deeper
    const dir = config.ringIndex % 2 === 0 ? 1 : -1;
    const base = reducedMotion ? config.baseSpeed * 0.12 : config.baseSpeed;
    const velDrive = reducedMotion ? 0 : vel * (0.45 + config.ringIndex * 0.35);
    groupRef.current.rotation.y += (base * dir + velDrive * dir) * dt;
  });

  return (
    <group ref={groupRef} position={[0, config.y, 0]}>
      {ringScreens.map((screen) => {
        const angle = (screen.indexInRing / 3) * Math.PI * 2 + config.ringIndex * 0.72;
        return (
          <CurvedScreen
            key={screen.id}
            screen={screen}
            radius={config.radius}
            angle={angle}
            width={config.screenWidth}
            height={config.screenHeight}
          />
        );
      })}
    </group>
  );
}

export function WellScene() {
  const physicsActive = usePortfolioStore((s) => s.physicsActive);

  return (
    <>
      <color attach="background" args={['#050404']} />
      <fog attach="fog" args={['#050404', 9, 34]} />

      <ambientLight intensity={0.28} color="#9ec2e6" />
      <directionalLight position={[4, 12, 6]} intensity={0.85} color="#dbe8f7" />
      <pointLight position={[0, 3, 0]} intensity={3.2} color="#1a5896" distance={16} />
      <pointLight position={[0, -4, 0]} intensity={4.0} color="#12477d" distance={14} />

      <CameraRig />
      <WellArchitecture />

      {/* Rapier Physics: paused by default, enabled ONLY during screen click detachment */}
      <Physics paused={!physicsActive} gravity={[0, -5.5, 0]}>
        {RINGS.map((ring) => (
          <ScreenRing key={ring.ringIndex} config={ring} />
        ))}
        {/* Floor collider at bottom of the well */}
        <CuboidCollider args={[8, 0.25, 8]} position={[0, -11.75, 0]} />
      </Physics>

      <Suspense fallback={null}>
        <MustafaAvatar />
        <ZoetropeScreen />
      </Suspense>

      <PostFX />
    </>
  );
}
