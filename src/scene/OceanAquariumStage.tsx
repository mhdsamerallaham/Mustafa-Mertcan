import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { GlassShatter } from './GlassShatter';

const OCEAN_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uBreakout;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;

  // Multi-directional Gerstner-inspired wave displacement for realistic ocean swells
  void gerstnerWave(
    vec2 pos,
    vec2 dir,
    float steepness,
    float wavelength,
    float speed,
    float t,
    inout vec3 offset,
    inout vec3 tangent,
    inout vec3 binormal
  ) {
    float k = 6.2831853 / wavelength;
    float c = sqrt(9.8 / k) * speed;
    vec2 d = normalize(dir);
    float f = k * (dot(d, pos) - c * t);
    float a = steepness / k;

    offset.x += d.x * (a * cos(f));
    offset.y += a * sin(f);
    offset.z += d.y * (a * cos(f));

    tangent += vec3(
      -d.x * d.x * (steepness * sin(f)),
      d.x * (steepness * cos(f)),
      -d.x * d.y * (steepness * sin(f))
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sin(f)),
      d.y * (steepness * cos(f)),
      -d.y * d.y * (steepness * sin(f))
    );
  }

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 xz = worldPosition.xz;

    float distFromCenter = length(xz);
    // Keep water calmer right at the island shore, fuller dramatic swells in the open ocean
    float swellMask = smoothstep(1.5, 6.0, distFromCenter);
    float amp = mix(0.28, 1.0, swellMask);

    vec3 offset = vec3(0.0);
    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);

    gerstnerWave(xz, vec2(0.85, 0.52),  0.14 * amp, 11.5, 0.55, uTime, offset, tangent, binormal);
    gerstnerWave(xz, vec2(-0.62, 0.78), 0.12 * amp,  7.4, 0.68, uTime, offset, tangent, binormal);
    gerstnerWave(xz, vec2(0.32, -0.94), 0.09 * amp,  4.6, 0.82, uTime, offset, tangent, binormal);
    gerstnerWave(xz, vec2(-0.91, -0.41),0.07 * amp,  2.8, 0.95, uTime, offset, tangent, binormal);

    // Subtle physical ripple ring where Mustafa steps into the ocean
    vec2 stepOrigin = vec2(0.0, 2.95);
    float dStep = length(xz - stepOrigin);
    float stepRipple = sin(dStep * 5.8 - uTime * 4.2) * exp(-dStep * 0.52) * 0.045 * uBreakout;
    offset.y += stepRipple;

    worldPosition.xyz += offset;
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(cross(binormal, tangent));
    vCrest = offset.y;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const OCEAN_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uBreakout;
  uniform vec3 uAvatarPos;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;

  // Compact value noise & FBM for fine realistic water ripples and organic sea foam
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbmWater(vec2 p, float t) {
    float v = 0.0;
    float a = 0.58;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 2; i++) {
      vec2 drift = vec2(t * (0.30 + float(i) * 0.16), -t * (0.24 + float(i) * 0.12));
      v += a * noise(p + drift);
      p = rot * p * 2.1;
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec2 xz = vWorldPos.xz;
    float dist = length(xz);

    // Compute high-frequency micro-wave normal perturbation (critical for realistic ocean sparkle!)
    float eps = 0.08;
    float h0 = fbmWater(xz * 1.15, uTime);
    float hx = fbmWater((xz + vec2(eps, 0.0)) * 1.15, uTime);
    float hz = fbmWater((xz + vec2(0.0, eps)) * 1.15, uTime);
    vec3 microNormal = normalize(vec3((h0 - hx) * 2.1, 1.0, (h0 - hz) * 2.1));

    // Blend macro Gerstner normal + fine micro-ripple normal
    vec3 N = normalize(vNormal + vec3(microNormal.x * 0.42, 0.0, microNormal.z * 0.42));
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Physical Schlick Fresnel (shallow angles reflect sky/horizon, steep angles reveal deep water)
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 4.2);

    // Realistic deep ocean water body colors (abyssal navy -> rich teal-blue -> turquoise SSS)
    vec3 deepWater = vec3(0.006, 0.028, 0.062);
    vec3 shallowTeal = vec3(0.015, 0.145, 0.225);
    vec3 sssTurquoise = vec3(0.05, 0.36, 0.44);
    vec3 skyReflect = vec3(0.11, 0.26, 0.46);
    vec3 horizonMist = vec3(0.022, 0.048, 0.088);

    // Depth transition: slightly brighter translucent turquoise near the island & wave crests
    float nearIsland = smoothstep(7.5, 1.8, dist);
    vec3 waterCol = mix(deepWater, shallowTeal, nearIsland * 0.65 + smoothstep(-0.18, 0.25, vCrest) * 0.35);

    // Subsurface scattering glow when light passes through thin wave crests
    vec3 lightDir1 = normalize(vec3(0.25, 0.62, -0.74)); // Overhead tunnel + moonlit back-key
    vec3 lightDir2 = normalize(vec3(-0.45, 0.55, 0.70)); // Foreground soft rim
    float sss = pow(max(dot(V, -lightDir1 + N * 0.45), 0.0), 3.0) * smoothstep(-0.05, 0.26, vCrest);
    waterCol += sssTurquoise * sss * 0.75;

    // Sky & glowing tunnel reflection via Fresnel
    vec3 R = reflect(-V, N);
    float skyGrad = smoothstep(-0.05, 0.65, R.y);
    vec3 envColor = mix(horizonMist, skyReflect, skyGrad);
    // Subtle reflection of the illuminated tunnel core directly overhead
    float tunnelGlow = exp(-dist * 0.16) * 0.35;
    envColor += vec3(0.12, 0.34, 0.62) * tunnelGlow;

    vec3 col = mix(waterCol, envColor, clamp(fresnel * 0.88, 0.0, 0.92));

    // Crisp sun/moonlight specular glints dancing across wave facets
    vec3 H1 = normalize(lightDir1 + V);
    vec3 H2 = normalize(lightDir2 + V);
    float specBroad = pow(max(dot(N, H1), 0.0), 48.0) * 0.35;
    float specSparkle = pow(max(dot(N, H1), 0.0), 320.0) * 1.45;
    float specRim = pow(max(dot(N, H2), 0.0), 140.0) * 0.45;
    col += vec3(0.76, 0.90, 1.0) * (specBroad + specSparkle) + vec3(0.38, 0.72, 1.0) * specRim;

    // Natural lapping surf foam around the Turkey-shaped island (reuses h0 to save fragment GPU cost)
    float foamNoise = clamp(h0 * 1.12, 0.0, 1.0);
    float crestFoam = smoothstep(0.14, 0.30, vCrest + (foamNoise - 0.5) * 0.18) * 0.58;

    float shoreNoise = (foamNoise - 0.5) * 0.42;
    float islandDist = length(vec2(xz.x * 0.52, xz.y * 0.96));
    float shoreDist = islandDist - (1.28 + shoreNoise * 0.5 + sin(uTime * 1.9 + dist * 4.0) * 0.05);
    float shoreBand = smoothstep(0.36, 0.0, abs(shoreDist)) * smoothstep(0.32, 0.72, foamNoise);
    float innerWash = smoothstep(0.16, 0.0, abs(shoreDist - 0.10)) * 0.42;

    // Subtle realistic water ripple rings around Mustafa's feet when standing in the ocean
    float avatarDist = length(xz - uAvatarPos.xz);
    float rippleWave = sin(avatarDist * 8.5 - uTime * 4.0);
    float footRipples = smoothstep(0.55, 0.96, rippleWave) * exp(-avatarDist * 0.85) * 0.36 * uBreakout;

    vec3 foamColor = vec3(0.76, 0.88, 0.96);
    float totalFoam = clamp(crestFoam + shoreBand * 0.78 + innerWash + footRipples, 0.0, 0.88);
    col = mix(col, foamColor, totalFoam);

    // Smooth atmospheric ocean horizon fog blend
    float horizonFade = smoothstep(38.0, 10.0, dist);
    vec3 finalCol = mix(vec3(0.014, 0.024, 0.042), col, horizonFade);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

/**
 * Builds an extruded 3D Map of Turkey (Anatolia + Thrace) from geographic lon/lat coordinates
 * normalized to sit cleanly under the round glass fishbowl in the ocean.
 * Map orientation: +X = East, -X = West, -Z = North (Black Sea), +Z = South (Mediterranean).
 */
function createTurkeyMapGeometries(): {
  anatoliaGeo: THREE.ExtrudeGeometry;
  thraceGeo: THREE.ExtrudeGeometry;
  anatoliaOutline: THREE.BufferGeometry;
  thraceOutline: THREE.BufferGeometry;
} {
  // Helper: convert (lon, lat) -> 2D shape coordinates (x = East, y = North)
  // Centered around Ankara/Central Anatolia (~35.0E, 39.0N)
  const scaleX = 0.255;
  const scaleY = 0.32;
  const toXY = (lon: number, lat: number): [number, number] => [
    (lon - 35.1) * scaleX,
    (lat - 39.0) * scaleY,
  ];

  // Anatolia (Anadolu) geographic coastline polygon
  const anatoliaLonLat: Array<[number, number]> = [
    [26.2, 39.95], // Çanakkale / Troya
    [27.2, 40.35], // Marmara Güney
    [28.9, 40.45], // Yalova / İzmit
    [29.1, 41.22], // İstanbul Boğazı (Anadolu)
    [30.5, 41.15], // Sakarya
    [31.8, 41.45], // Zonguldak
    [32.4, 41.75], // Bartın / Amasra
    [33.7, 42.02], // İnebolu
    [35.15, 42.05], // Sinop Burnu
    [36.3, 41.32], // Samsun
    [37.9, 41.02], // Ordu / Giresun
    [39.7, 41.01], // Trabzon
    [41.5, 41.52], // Hopa / Artvin
    [42.8, 41.55], // Ardahan
    [43.6, 41.05], // Kars
    [44.75, 39.7], // Iğdır / Ağrı Doğu
    [44.3, 38.4],  // Van Doğu
    [44.6, 37.25], // Hakkari
    [42.4, 37.15], // Şırnak / Cizre
    [40.6, 37.05], // Mardin
    [38.8, 36.85], // Şanlıurfa
    [36.6, 36.82], // Kilis / Gaziantep
    [36.15, 35.85], // Hatay Güney
    [35.8, 36.35], // İskenderun Körfezi
    [35.4, 36.65], // Adana / Karataş
    [34.6, 36.75], // Mersin
    [33.8, 36.15], // Silifke / Taşucu
    [32.85, 36.05], // Anamur Burnu
    [31.95, 36.55], // Alanya
    [30.7, 36.88], // Antalya Körfezi
    [30.4, 36.22], // Finike / Kaş
    [29.1, 36.62], // Fethiye
    [27.4, 36.72], // Datça / Marmaris
    [27.25, 37.05], // Bodrum
    [27.2, 37.85], // Kuşadası
    [26.35, 38.32], // Çeşme Yarımadası
    [26.95, 38.65], // İzmir Körfezi
    [26.65, 39.32], // Ayvalık / Edremit
    [26.1, 39.48], // Babakale
  ];

  // Thrace (Trakya) geographic polygon
  const thraceLonLat: Array<[number, number]> = [
    [26.15, 40.6], // Enez / Saros
    [26.6, 41.7],  // Edirne
    [27.25, 41.98], // Kırklareli
    [28.05, 41.95], // İğneada
    [28.95, 41.25], // İstanbul Boğazı (Avrupa)
    [28.75, 40.98], // İstanbul Güney
    [27.55, 40.96], // Tekirdağ
    [26.68, 40.42], // Gelibolu Yarımadası
    [26.2, 40.08], // Gelibolu Ucu
  ];

  const makeShape = (pts: Array<[number, number]>) => {
    const shape = new THREE.Shape();
    pts.forEach(([lon, lat], i) => {
      const [x, y] = toXY(lon, lat);
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    shape.closePath();
    return shape;
  };

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 3,
  };

  const anatoliaShape = makeShape(anatoliaLonLat);
  const thraceShape = makeShape(thraceLonLat);

  const anatoliaGeo = new THREE.ExtrudeGeometry(anatoliaShape, extrudeSettings);
  const thraceGeo = new THREE.ExtrudeGeometry(thraceShape, extrudeSettings);

  // Rotate from XY plane into horizontal XZ ocean plane (North -> -Z, East -> +X, Extrude Up -> +Y)
  anatoliaGeo.rotateX(-Math.PI / 2);
  thraceGeo.rotateX(-Math.PI / 2);
  anatoliaGeo.computeVertexNormals();
  thraceGeo.computeVertexNormals();

  // Build glowing coastline outline curves slightly above the island surface
  const makeOutline = (pts: Array<[number, number]>) => {
    const verts: number[] = [];
    for (let i = 0; i <= pts.length; i++) {
      const [lon, lat] = pts[i % pts.length];
      const [x, y] = toXY(lon, lat);
      // After rotateX(-PI/2): (x, y, 0) -> (x, 0, -y)
      verts.push(x, 0.49, -y);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  };

  return {
    anatoliaGeo,
    thraceGeo,
    anatoliaOutline: makeOutline(anatoliaLonLat),
    thraceOutline: makeOutline(thraceLonLat),
  };
}

export interface OceanAquariumStageProps {
  heroProgressRef: React.MutableRefObject<number>;
  avatarWorldPosRef: React.MutableRefObject<THREE.Vector3>;
  cameraShakeRef: React.MutableRefObject<number>;
  slowMoRemainingRef: React.MutableRefObject<number>;
}

/**
 * Endless Animated Deep Ocean + 3D Map of Turkey Basalt Island + Aquarium Plinth + GlassShatter System.
 * Positioned at the base of the Zoetrope Tunnel (y = -9.2).
 */
export function OceanAquariumStage({
  heroProgressRef,
  avatarWorldPosRef,
  cameraShakeRef,
  slowMoRemainingRef,
}: OceanAquariumStageProps) {
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  const turkeyMap = useMemo(() => createTurkeyMapGeometries(), []);

  const oceanUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBreakout: { value: 0 },
      uAvatarPos: { value: new THREE.Vector3(0, -9.05, 0.35) },
    }),
    []
  );

  useEffect(() => {
    return () => {
      turkeyMap.anatoliaGeo.dispose();
      turkeyMap.thraceGeo.dispose();
      turkeyMap.anatoliaOutline.dispose();
      turkeyMap.thraceOutline.dispose();
    };
  }, [turkeyMap]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? state.clock.elapsedTime * 0.25 : state.clock.elapsedTime;
    const p = heroProgressRef.current;

    const breakoutRaw = THREE.MathUtils.clamp((p - 0.56) / 0.18, 0, 1);
    const breakoutEase = breakoutRaw * breakoutRaw * (3 - 2 * breakoutRaw);

    oceanUniforms.uTime.value = t;
    oceanUniforms.uBreakout.value = THREE.MathUtils.damp(
      oceanUniforms.uBreakout.value,
      breakoutEase,
      5,
      dt
    );
    oceanUniforms.uAvatarPos.value.copy(avatarWorldPosRef.current);
  });

  return (
    <group position={[0, -9.2, 0]}>
      {/* Endless Animated Realistic Gerstner-Wave Deep Ocean Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]}>
        <planeGeometry args={[92, 92, isMobile ? 48 : 72, isMobile ? 48 : 72]} />
        <shaderMaterial
          vertexShader={OCEAN_VERTEX_SHADER}
          fragmentShader={OCEAN_FRAGMENT_SHADER}
          uniforms={oceanUniforms}
        />
      </mesh>

      {/* 3D Sculpted Map of Turkey Island (Anatolia + Thrace) rising out of the ocean */}
      <group position={[0, -0.34, 0]}>
        <mesh geometry={turkeyMap.anatoliaGeo} receiveShadow castShadow>
          <meshStandardMaterial color="#0c1726" roughness={0.72} metalness={0.22} />
        </mesh>
        <mesh geometry={turkeyMap.thraceGeo} receiveShadow castShadow>
          <meshStandardMaterial color="#0c1726" roughness={0.72} metalness={0.22} />
        </mesh>

        {/* Crisp luminous turquoise-cyan coastline outline so the Turkey silhouette pops clearly */}
        <lineLoop geometry={turkeyMap.anatoliaOutline}>
          <lineBasicMaterial color="#67d4ff" transparent opacity={0.85} />
        </lineLoop>
        <lineLoop geometry={turkeyMap.thraceOutline}>
          <lineBasicMaterial color="#67d4ff" transparent opacity={0.85} />
        </lineLoop>
      </group>

      {/* Low circular glass-bowl resting ring embedded in Central Anatolia */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.148, 0]}>
        <ringGeometry args={[0.92, 1.02, 64]} />
        <meshBasicMaterial color="#58c4ff" transparent opacity={0.78} toneMapped={false} />
      </mesh>

      {/* Subtle Glowing Water-Floor Disc Inside the Fishbowl */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.145, 0]}>
        <circleGeometry args={[0.92, 48]} />
        <meshBasicMaterial color="#0a3668" transparent opacity={0.7} />
      </mesh>

      {/* Voronoi-Cracking & Rapier-Shattering Glass Aquarium */}
      <GlassShatter
        heroProgressRef={heroProgressRef}
        cameraShakeRef={cameraShakeRef}
        slowMoRemainingRef={slowMoRemainingRef}
      />

      {/* Atmospheric Lighting for the Island, Aquarium, and Ocean Horizon */}
      <pointLight position={[0, 2.4, 0]} intensity={10} color="#3fa9f5" distance={10} />
      <pointLight position={[0, 3.8, 3.2]} intensity={14} color="#7bc6ff" distance={14} />
      <pointLight position={[-4.5, 2.5, 4.5]} intensity={6} color="#1a63ad" distance={16} />
      <pointLight position={[4.5, 2.5, -3.5]} intensity={5} color="#0f4c8a" distance={16} />
    </group>
  );
}
