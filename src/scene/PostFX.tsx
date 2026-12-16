import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { SpeedStreakEffect } from './SpeedStreakEffect';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function PostFX() {
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const speedEffect = useMemo(() => new SpeedStreakEffect(), []);

  useFrame((state) => {
    const vel = reducedMotion ? 0 : Math.min(Math.abs(usePortfolioStore.getState().scrollVelocity) * 0.9, 1);
    speedEffect.setVelocity(vel, state.clock.elapsedTime);
  });

  if (reducedMotion) return null;

  return (
    <EffectComposer multisampling={isMobile ? 0 : 4}>
      <Bloom
        intensity={isMobile ? 0.35 : 0.65}
        luminanceThreshold={0.42}
        luminanceSmoothing={0.85}
        mipmapBlur={!isMobile}
      />
      <Noise opacity={isMobile ? 0.025 : 0.045} blendFunction={BlendFunction.SOFT_LIGHT} />
      <Vignette offset={0.28} darkness={0.72} />
      <primitive object={speedEffect} />
    </EffectComposer>
  );
}
