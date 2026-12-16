import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCREENS_DATA } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';

const SLIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SLIT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uPhase;
  uniform float uSlitCount;
  uniform float uTime;
  uniform float uSpeed;
  varying vec2 vUv;

  void main() {
    // Zoetrope vertical slit shutter moving horizontally
    float slitCoord = vUv.x * uSlitCount + uTime * (1.2 + uSpeed * 3.5);
    float slitCell = fract(slitCoord);

    // Reveal next frame slit by slit across uPhase (0..1)
    float revealMask = smoothstep(uPhase - 0.08, uPhase + 0.08, vUv.x);
    vec4 colA = texture2D(uTexA, vUv);
    vec4 colB = texture2D(uTexB, vUv);
    vec4 base = mix(colB, colA, revealMask);

    // Physical zoetrope slit aperture shadow + Prussian blue edge refraction
    float aperture = smoothstep(0.06, 0.16, slitCell) * (1.0 - smoothstep(0.84, 0.94, slitCell));
    float slitEdge = smoothstep(0.04, 0.12, slitCell) - smoothstep(0.12, 0.2, slitCell);
    vec3 prussian = vec3(0.11, 0.38, 0.72);

    vec3 finalCol = base.rgb * (0.35 + 0.65 * aperture) + prussian * slitEdge * 0.35;
    // Subtle scanline
    finalCol *= 0.95 + 0.05 * sin(vUv.y * 280.0);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

/**
 * Large center zoetrope screen positioned across from the avatar at the bottom of the well.
 * Cycles through all 9 screens slit-by-slit using a custom GLSL slit-mask shader whose
 * cadence is synchronized to audio-analysis.json (zoetropeSlitsPerSecond).
 */
export function ZoetropeScreen() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const cycleRef = useRef(0);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  // Preload 9 WebP images as textures
  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return SCREENS_DATA.map((s) => {
      const tex = loader.load(s.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });
  }, []);

  useEffect(() => {
    return () => textures.forEach((t) => t.dispose());
  }, [textures]);

  const uniforms = useMemo(
    () => ({
      uTexA: { value: textures[0] },
      uTexB: { value: textures[1] },
      uPhase: { value: 0 },
      uSlitCount: { value: 18.0 },
      uTime: { value: 0 },
      uSpeed: { value: 0 },
    }),
    [textures]
  );

  useFrame((_, delta) => {
    if (!materialRef.current) return;
    const dt = Math.min(delta, 0.05);
    const { scrollVelocity, audioAnalysis } = usePortfolioStore.getState();

    // Tie zoetrope cadence to build-time librosa/STFT audio analysis JSON
    const slitsPerSec = audioAnalysis?.ratchet.zoetropeSlitsPerSecond ?? 5.1;
    const baseRate = reducedMotion ? 0.14 : slitsPerSec * 0.075;
    const velBoost = reducedMotion ? 0 : Math.min(Math.abs(scrollVelocity) * 1.4, 2.2);

    cycleRef.current = (cycleRef.current + (baseRate + velBoost) * dt) % textures.length;
    const idxA = Math.floor(cycleRef.current);
    const idxB = (idxA + 1) % textures.length;
    const phase = cycleRef.current - idxA;

    const u = materialRef.current.uniforms;
    u.uTexA.value = textures[idxA];
    u.uTexB.value = textures[idxB];
    u.uPhase.value = phase;
    u.uTime.value += dt * (reducedMotion ? 0.2 : 1.0);
    u.uSpeed.value = Math.min(Math.abs(scrollVelocity), 1.5);
  });

  return (
    <group position={[0, -9.85, -3.1]}>
      {/* Outer architectural dark frame */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[4.55, 2.65, 0.12]} />
        <meshStandardMaterial color="#090c12" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Prussian blue rim border */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[4.42, 2.52, 0.04]} />
        <meshBasicMaterial color="#185496" />
      </mesh>

      {/* Slit-mask Zoetrope Shader Display */}
      <mesh>
        <planeGeometry args={[4.32, 2.42]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={SLIT_VERTEX_SHADER}
          fragmentShader={SLIT_FRAGMENT_SHADER}
          uniforms={uniforms}
        />
      </mesh>
    </group>
  );
}
