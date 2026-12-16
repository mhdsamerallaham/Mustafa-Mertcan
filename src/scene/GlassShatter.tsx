import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CuboidCollider, Physics, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { usePortfolioStore } from '../store/usePortfolioStore';

const BOWL_BELLY_RADIUS = 1.62;
const BOWL_CENTER_Y = 1.32;
const BOWL_TOP_Y = 2.36;
const BOWL_TOP_RADIUS = 0.99;
const SHATTER_PROGRESS = 0.45;
const SHARD_LIFETIME_SEC = 3.0;
const SHARD_FADE_START_SEC = 2.15;
const SLOW_MO_DURATION_SEC = 0.4;

/**
 * Generates a classic round glass fishbowl (fanus) LatheGeometry matching the reference:
 * flat circular base -> round spherical belly -> curved-inward open circular top rim.
 */
function createFishbowlGeometry(radialSegments: number): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const profileSteps = 28;
  const phiStart = 0.58; // flat resting base radius ~0.89
  const phiEnd = 2.48;   // open top rim radius ~0.99

  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const phi = THREE.MathUtils.lerp(phiStart, phiEnd, t);
    const r = Math.sin(phi) * BOWL_BELLY_RADIUS;
    const y = BOWL_CENTER_Y - Math.cos(phi) * 1.32;
    pts.push(new THREE.Vector2(r, Math.max(0.02, y)));
  }

  // Slight outward rolled glass lip at the top opening
  pts.push(new THREE.Vector2(BOWL_TOP_RADIUS + 0.03, BOWL_TOP_Y + 0.03));

  const geo = new THREE.LatheGeometry(pts, radialSegments);
  geo.computeVertexNormals();
  return geo;
}

const VORONOI_GLASS_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const VORONOI_GLASS_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uCrack;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;

  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }

  // Returns vec2(minDist, edgeDist) for crisp Voronoi fracture lines
  vec2 voronoiEdge(vec2 x) {
    vec2 n = floor(x);
    vec2 f = fract(x);

    vec2 mg = vec2(0.0);
    vec2 mr = vec2(0.0);
    float md = 8.0;

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < md) {
          md = d;
          mr = r;
          mg = g;
        }
      }
    }

    float edge = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = mg + vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        vec2 r = g + o - f;
        if (dot(mr - r, mr - r) > 0.00001) {
          edge = min(edge, dot(0.5 * (mr + r), normalize(r - mr)));
        }
      }
    }
    return vec2(sqrt(md), edge);
  }

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.1);

    // Subtle animated waterline inside aquarium
    float waterLine = 0.78;
    float wave = sin(vUv.x * 20.0 + uTime * 2.1) * 0.015;
    float inWater = smoothstep(waterLine + wave + 0.03, waterLine + wave - 0.02, vUv.y);
    float meniscus = smoothstep(0.022, 0.0, abs(vUv.y - (waterLine + wave)));

    // Voronoi crack network expanding from the front impact point (u = 0.5, v = 0.52)
    vec2 impactUv = vec2(0.5, 0.52);
    float distFromImpact = length((vUv - impactUv) * vec2(2.6, 1.35));
    float crackRadius = uCrack * 1.35;
    float crackMask = smoothstep(crackRadius + 0.08, max(0.0, crackRadius - 0.25), distFromImpact) * step(0.01, uCrack);

    vec2 v1 = voronoiEdge(vUv * vec2(16.0, 9.0));
    vec2 v2 = voronoiEdge(vUv * vec2(32.0, 18.0) + 3.7);

    float lineWidth = mix(0.018, 0.055, uCrack);
    float primaryCrack = 1.0 - smoothstep(0.0, lineWidth, v1.y);
    float microCrack = (1.0 - smoothstep(0.0, lineWidth * 0.65, v2.y)) * smoothstep(0.35, 0.9, uCrack);
    float crackGlow = (primaryCrack + microCrack * 0.65) * crackMask;

    // Bright impact epicenter glow
    float epicenter = exp(-distFromImpact * 5.5) * uCrack * 0.75;

    // Glossy studio glass specular reflections (fishbowl sheen)
    vec3 viewDir = normalize(vViewDir);
    vec3 norm = normalize(vNormal);
    vec3 lightDir1 = normalize(vec3(0.55, 0.75, 0.65));
    vec3 lightDir2 = normalize(vec3(-0.65, 0.45, 0.5));
    float spec1 = pow(max(dot(reflect(-lightDir1, norm), viewDir), 0.0), 36.0) * 0.75;
    float spec2 = pow(max(dot(reflect(-lightDir2, norm), viewDir), 0.0), 22.0) * 0.4;

    vec3 glassTint = vec3(0.45, 0.78, 0.98);
    vec3 rimColor = vec3(0.84, 0.95, 1.0);
    vec3 crackColor = vec3(0.92, 0.98, 1.0);

    vec3 col = mix(glassTint * 0.48, rimColor, fresnel)
      + rimColor * (meniscus * 0.75 + spec1 + spec2)
      + crackColor * (crackGlow * 1.35 + epicenter);

    float alpha = 0.12 + fresnel * 0.48 + inWater * 0.12 + meniscus * 0.42
      + (spec1 + spec2) * 0.55 + crackGlow * 0.68 + epicenter * 0.35;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

interface ShardSpec {
  id: number;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  impulse: [number, number, number];
  torque: [number, number, number];
}

function buildShardSpecs(count: number): ShardSpec[] {
  const specs: ShardSpec[] = [];
  const rows = count <= 24 ? 4 : 6;
  const cols = Math.ceil(count / rows);

  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;

    // Distribute shards along the spherical fishbowl surface
    const angle = ((c + 0.5) / cols) * Math.PI * 2 - Math.PI;
    const phi = THREE.MathUtils.lerp(0.75, 2.35, (r + 0.5) / rows);
    const ringRadius = Math.sin(phi) * BOWL_BELLY_RADIUS;
    const y = BOWL_CENTER_Y - Math.cos(phi) * 1.32;
    const x = Math.sin(angle) * ringRadius;
    const z = Math.cos(angle) * ringRadius;

    // Front-facing shards blast harder forward (+Z) when punched
    const frontBias = Math.max(0.25, Math.cos(angle) * 0.5 + 0.5);
    const radialSpeed = (2.8 + (i % 5) * 0.65) * (0.75 + frontBias * 0.95);
    const upSpeed = 0.8 + ((i * 7) % 10) * 0.22;

    specs.push({
      id: i,
      position: [x, y, z],
      rotation: [phi - Math.PI * 0.5, angle, ((i * 3) % 5) * 0.28],
      scale: [
        0.16 + (i % 4) * 0.06,
        0.18 + ((i * 3) % 4) * 0.07,
        0.035 + (i % 2) * 0.015,
      ],
      impulse: [
        Math.sin(angle) * radialSpeed,
        upSpeed,
        Math.cos(angle) * radialSpeed + frontBias * 1.4,
      ],
      torque: [
        ((i % 3) - 1) * 1.4,
        (((i * 2) % 3) - 1) * 1.8,
        (((i * 5) % 3) - 1) * 1.3,
      ],
    });
  }
  return specs;
}

interface ShardBodyProps {
  spec: ShardSpec;
  geometry: THREE.BufferGeometry;
  material: THREE.MeshPhysicalMaterial;
}

function ShardBody({ spec, geometry, material }: ShardBodyProps) {
  const bodyRef = useRef<RapierRigidBody>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    body.applyImpulse(
      { x: spec.impulse[0], y: spec.impulse[1], z: spec.impulse[2] },
      true
    );
    body.applyTorqueImpulse(
      { x: spec.torque[0], y: spec.torque[1], z: spec.torque[2] },
      true
    );
  }, [spec]);

  return (
    <RigidBody
      ref={bodyRef}
      position={spec.position}
      rotation={spec.rotation}
      restitution={0.28}
      friction={0.45}
      linearDamping={0.45}
      angularDamping={0.35}
    >
      <mesh geometry={geometry} material={material} scale={spec.scale} />
    </RigidBody>
  );
}

export interface GlassShatterProps {
  heroProgressRef: React.MutableRefObject<number>;
  cameraShakeRef: React.MutableRefObject<number>;
  slowMoRemainingRef: React.MutableRefObject<number>;
}

type ShatterState = 'intact' | 'shattered' | 'disposed';

/**
 * Aquarium Glass & Shatter System:
 * - 0.00..0.45: Intact Voronoi-cracked glass; uCrack rises from 0 -> 1 with each punch.
 * - 0.45: Swaps to pre-fractured shared-geometry shards (24 mobile / 60 desktop) blasted outward via Rapier,
 *         triggers camera shake + bubble particle burst + 0.4s slow-motion.
 * - After 3s: Shards fade out and unmount/dispose cleanly.
 */
export function GlassShatter({
  heroProgressRef,
  cameraShakeRef,
  slowMoRemainingRef,
}: GlassShatterProps) {
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const [shatterState, setShatterState] = useState<ShatterState>('intact');
  const [slowMoActive, setSlowMoActive] = useState(false);

  const shatterElapsedRef = useRef(0);
  const smoothedProgressRef = useRef(0);
  const bubblesRef = useRef<THREE.Points>(null);

  const shardCount = isMobile ? 24 : 60;
  const shardSpecs = useMemo(() => buildShardSpecs(shardCount), [shardCount]);

  // Single shared faceted shard geometry reused across all 24/60 shards
  const sharedShardGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.5, -0.42);
    shape.lineTo(0.46, -0.28);
    shape.lineTo(0.55, 0.36);
    shape.lineTo(-0.12, 0.54);
    shape.lineTo(-0.56, 0.14);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: false,
    });
    geo.center();
    return geo;
  }, []);

  // Single shared glass shard material reused across all shards (opacity fades out after 2.15s..3.0s)
  const sharedShardMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#8bd8ff',
        emissive: '#1e6bb8',
        emissiveIntensity: 0.55,
        roughness: 0.12,
        metalness: 0.1,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
      }),
    []
  );

  // Intact round glass fishbowl (fanus) geometry + Voronoi shader uniforms
  const intactGlassGeometry = useMemo(
    () => createFishbowlGeometry(isMobile ? 40 : 72),
    [isMobile]
  );

  const voronoiUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCrack: { value: 0 },
    }),
    []
  );

  // Rising aquarium bubbles that explode outward into spray on shatter
  const bubbleData = useMemo(() => {
    const count = isMobile ? 70 : 160;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.25 + Math.random() * 0.92;
      const height = 0.18 + Math.random() * 2.25;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      const burst = 1.6 + Math.random() * 3.4;
      velocities[i * 3] = Math.cos(angle) * burst;
      velocities[i * 3 + 1] = 0.6 + Math.random() * 2.2;
      velocities[i * 3 + 2] = Math.sin(angle) * burst + 1.2;

      seeds[i * 4] = angle;
      seeds[i * 4 + 1] = radius;
      seeds[i * 4 + 2] = 0.28 + Math.random() * 0.45;
      seeds[i * 4 + 3] = Math.random() * Math.PI * 2;
    }

    return { count, positions, velocities, seeds };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      sharedShardGeometry.dispose();
      sharedShardMaterial.dispose();
      intactGlassGeometry.dispose();
    };
  }, [sharedShardGeometry, sharedShardMaterial, intactGlassGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? state.clock.elapsedTime * 0.25 : state.clock.elapsedTime;

    // Tick 0.4s slow-motion timer
    if (slowMoRemainingRef.current > 0) {
      slowMoRemainingRef.current = Math.max(0, slowMoRemainingRef.current - dt);
      if (slowMoRemainingRef.current === 0 && slowMoActive) {
        setSlowMoActive(false);
      }
    }

    const slowScale = slowMoRemainingRef.current > 0 ? 0.3 : 1.0;
    const effectiveDt = dt * slowScale;

    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      THREE.MathUtils.clamp(heroProgressRef.current, 0, 1),
      6.5,
      effectiveDt
    );
    const p = smoothedProgressRef.current;

    // Update Voronoi crack shader during 0.00 -> 0.45
    // Progressive 3-punch buildup: each punch deepens cracks until uCrack reaches 1.0 at 0.45
    const rawCrack = THREE.MathUtils.clamp(p / SHATTER_PROGRESS, 0, 1);
    const punchSteps =
      THREE.MathUtils.smoothstep(rawCrack, 0.14, 0.22) * 0.3 +
      THREE.MathUtils.smoothstep(rawCrack, 0.45, 0.56) * 0.34 +
      THREE.MathUtils.smoothstep(rawCrack, 0.76, 0.98) * 0.36;

    voronoiUniforms.uTime.value = t;
    voronoiUniforms.uCrack.value = THREE.MathUtils.damp(
      voronoiUniforms.uCrack.value,
      punchSteps,
      9,
      dt
    );

    // Trigger shatter at progress >= 0.45
    if (p >= SHATTER_PROGRESS && shatterState === 'intact') {
      shatterElapsedRef.current = 0;
      sharedShardMaterial.opacity = 0.88;
      cameraShakeRef.current = reducedMotion ? 0.2 : 1.0;
      slowMoRemainingRef.current = reducedMotion ? 0 : SLOW_MO_DURATION_SEC;
      if (!reducedMotion) {
        setSlowMoActive(true);
      }
      setShatterState('shattered');
    }

    // Reset cleanly if user scrolls back up above 0.38
    if (p < 0.38 && shatterState !== 'intact') {
      shatterElapsedRef.current = 0;
      sharedShardMaterial.opacity = 0.88;
      slowMoRemainingRef.current = 0;
      setSlowMoActive(false);
      setShatterState('intact');
    }

    // Track 3-second shard lifetime -> fade out -> dispose/unmount
    if (shatterState === 'shattered') {
      shatterElapsedRef.current += dt;
      const elapsed = shatterElapsedRef.current;

      if (elapsed >= SHARD_FADE_START_SEC) {
        const fadeT = THREE.MathUtils.clamp(
          (elapsed - SHARD_FADE_START_SEC) / (SHARD_LIFETIME_SEC - SHARD_FADE_START_SEC),
          0,
          1
        );
        sharedShardMaterial.opacity = THREE.MathUtils.lerp(0.88, 0, fadeT);
      }

      if (elapsed >= SHARD_LIFETIME_SEC) {
        setShatterState('disposed');
      }
    }

    // Animate aquarium bubbles: rising calmly inside while intact -> bursting outward on shatter
    if (bubblesRef.current) {
      const posAttr = bubblesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const { count, velocities, seeds } = bubbleData;

      for (let i = 0; i < count; i++) {
        if (shatterState === 'intact') {
          const angle = seeds[i * 4];
          const r = seeds[i * 4 + 1];
          const speed = seeds[i * 4 + 2];
          const phase = seeds[i * 4 + 3];

          let y = posAttr.getY(i) + speed * dt * (reducedMotion ? 0.2 : 1.0);
          if (y > 2.6) y = 0.16;
          const wobble = Math.sin(t * 1.8 + phase) * 0.04;
          posAttr.setXYZ(i, Math.cos(angle + wobble) * r, y, Math.sin(angle + wobble) * r);
        } else {
          // Outward water-spray burst with gravity
          const bx = posAttr.getX(i) + velocities[i * 3] * effectiveDt;
          const by = Math.max(
            -0.08,
            posAttr.getY(i) + (velocities[i * 3 + 1] - shatterElapsedRef.current * 2.2) * effectiveDt
          );
          const bz = posAttr.getZ(i) + velocities[i * 3 + 2] * effectiveDt;
          posAttr.setXYZ(i, bx, by, bz);
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  const bubbleOpacity =
    shatterState === 'intact'
      ? 0.72
      : shatterState === 'shattered'
        ? Math.max(0, 0.85 * (1 - shatterElapsedRef.current / SHARD_LIFETIME_SEC))
        : 0;

  return (
    <group>
      {/* Intact Round Glass Fishbowl (Fanus) with Voronoi Cracks (0.00 -> 0.45) */}
      {shatterState === 'intact' && (
        <group position={[0, 0.14, 0]}>
          <mesh
            geometry={intactGlassGeometry}
            position={[0, 0, 0]}
            rotation={[0, -Math.PI * 0.5, 0]}
          >
            <shaderMaterial
              vertexShader={VORONOI_GLASS_VERTEX}
              fragmentShader={VORONOI_GLASS_FRAGMENT}
              uniforms={voronoiUniforms}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Classic thickened circular glass top rim of the fishbowl */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, BOWL_TOP_Y + 0.02, 0]}>
            <torusGeometry args={[BOWL_TOP_RADIUS + 0.015, 0.032, 16, 72]} />
            <meshPhysicalMaterial
              color="#dff4ff"
              emissive="#4da6e8"
              emissiveIntensity={0.45}
              roughness={0.08}
              metalness={0.12}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Subtle rounded glass base ring resting on the island plinth */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
            <torusGeometry args={[0.92, 0.028, 12, 64]} />
            <meshPhysicalMaterial
              color="#cbeaff"
              emissive="#3b93d6"
              emissiveIntensity={0.35}
              roughness={0.1}
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>
      )}

      {/* Rapier Physics Shard Explosion (0.45 -> +3s fade-out & unmount) */}
      {shatterState === 'shattered' && (
        <Physics
          gravity={[0, -7.8, 0]}
          timeStep={slowMoActive ? 1 / 220 : 1 / 60}
        >
          {shardSpecs.map((spec) => (
            <ShardBody
              key={spec.id}
              spec={spec}
              geometry={sharedShardGeometry}
              material={sharedShardMaterial}
            />
          ))}
          {/* Ocean surface / island floor collider so shards bounce & splash */}
          <CuboidCollider args={[12, 0.25, 12]} position={[0, -0.35, 0]} />
        </Physics>
      )}

      {/* Bubble & Water-Spray Particles */}
      {bubbleOpacity > 0.01 && (
        <points ref={bubblesRef} position={[0, 0.14, 0]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={bubbleData.count}
              array={bubbleData.positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#a2e2ff"
            size={shatterState === 'shattered' ? 0.068 : 0.048}
            transparent
            opacity={bubbleOpacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}
    </group>
  );
}
