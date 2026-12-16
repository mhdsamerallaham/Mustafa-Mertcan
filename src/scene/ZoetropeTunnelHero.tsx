import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { TUNNEL_CARDS } from '../data/pressScreens';
import { PressTexturePool } from './PressTexturePool';
import { OceanAquariumStage } from './OceanAquariumStage';
import { AvatarAnimator } from './AvatarAnimator';
import { CameraDirector } from './CameraDirector';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { recordScreenOpen } from '../lib/api';

interface RingSpec {
  y: number;
  radius: number;
  count: number;
  height: number;
  speed: number;
}

// Tight, dense alternating Right (+) / Left (-) concentric layers (6 rings x 12 = 72 crisp draw calls)
const DESKTOP_RINGS: RingSpec[] = [
  { y: 6.2, radius: 7.2, count: 12, height: 2.45, speed: 0.095 },  // Katman 1 -> SAĞ
  { y: 3.6, radius: 6.3, count: 12, height: 2.25, speed: -0.115 }, // Katman 2 -> SOL
  { y: 1.15, radius: 5.45, count: 12, height: 2.08, speed: 0.135 }, // Katman 3 -> SAĞ
  { y: -1.15, radius: 4.65, count: 12, height: 1.9, speed: -0.16 }, // Katman 4 -> SOL
  { y: -3.3, radius: 3.85, count: 12, height: 1.72, speed: 0.19 },  // Katman 5 -> SAĞ
  { y: -5.3, radius: 3.1, count: 12, height: 1.55, speed: -0.23 },  // Katman 6 -> SOL
];

const MOBILE_RINGS: RingSpec[] = [
  { y: 4.4, radius: 6.8, count: 10, height: 2.4, speed: 0.105 },   // Katman 1 -> SAĞ
  { y: 1.8, radius: 5.8, count: 10, height: 2.15, speed: -0.13 },  // Katman 2 -> SOL
  { y: -0.65, radius: 4.85, count: 10, height: 1.95, speed: 0.16 }, // Katman 3 -> SAĞ
  { y: -2.95, radius: 3.95, count: 10, height: 1.75, speed: -0.19 }, // Katman 4 -> SOL
  { y: -5.05, radius: 3.1, count: 10, height: 1.58, speed: 0.23 },  // Katman 5 -> SAĞ
];

/**
 * Builds a thin two-sided curved screen BufferGeometry in a single mesh so both
 * the inner tunnel face and the outer ocean-facing side render un-mirrored UVs!
 */
function createCurvedArcGeometry(radius: number, arcWidth: number, height: number): THREE.BufferGeometry {
  const segX = 10;
  const front = new THREE.PlaneGeometry(arcWidth, height, segX, 1);
  const back = new THREE.PlaneGeometry(arcWidth, height, segX, 1);

  const curvePlane = (geo: THREE.PlaneGeometry, rOffset: number, flipBack: boolean) => {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const theta = x / radius;
      const r = radius + rOffset;
      const cx = Math.sin(theta) * r;
      const cz = (1 - Math.cos(theta)) * r + rOffset;
      pos.setXYZ(i, cx, y, cz);
      if (flipBack) {
        uv.setX(i, 1 - uv.getX(i));
      }
    }
    if (flipBack && geo.index) {
      const arr = geo.index.array as Uint16Array | Uint32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const tmp = arr[i + 1];
        arr[i + 1] = arr[i + 2];
        arr[i + 2] = tmp;
      }
    }
    geo.computeVertexNormals();
  };

  curvePlane(front, 0, false);
  curvePlane(back, -0.025, true);

  // Merge front and back into a single BufferGeometry (zero extra draw calls)
  const merged = new THREE.BufferGeometry();
  const fPos = front.attributes.position.array as Float32Array;
  const bPos = back.attributes.position.array as Float32Array;
  const posArr = new Float32Array(fPos.length + bPos.length);
  posArr.set(fPos, 0);
  posArr.set(bPos, fPos.length);

  const fUv = front.attributes.uv.array as Float32Array;
  const bUv = back.attributes.uv.array as Float32Array;
  const uvArr = new Float32Array(fUv.length + bUv.length);
  uvArr.set(fUv, 0);
  uvArr.set(bUv, fUv.length);

  const fIdx = front.index!.array;
  const bIdx = back.index!.array;
  const vertexOffset = front.attributes.position.count;
  const idxArr = new Uint16Array(fIdx.length + bIdx.length);
  idxArr.set(fIdx, 0);
  for (let i = 0; i < bIdx.length; i++) {
    idxArr[fIdx.length + i] = bIdx[i] + vertexOffset;
  }

  merged.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  merged.setIndex(new THREE.BufferAttribute(idxArr, 1));
  merged.computeVertexNormals();

  front.dispose();
  back.dispose();
  return merged;
}

function TunnelRings({
  slowMoRemainingRef,
}: {
  slowMoRemainingRef: React.MutableRefObject<number>;
}) {
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const openScreen = usePortfolioStore((s) => s.openScreen);
  const incrementScreenCount = usePortfolioStore((s) => s.incrementScreenCount);
  const setHoveredScreenId = usePortfolioStore((s) => s.setHoveredScreenId);

  const rings = isMobile ? MOBILE_RINGS : DESKTOP_RINGS;
  const ringRefs = useRef<Array<THREE.Group | null>>([]);
  const pool = useMemo(() => new PressTexturePool(isMobile), [isMobile]);

  // Precompute starting slot offset for each ring so every screen has a unique 0..71 slot index
  const ringSlotOffsets = useMemo(() => {
    const offsets: number[] = [];
    let acc = 0;
    for (const r of rings) {
      offsets.push(acc);
      acc += r.count;
    }
    return offsets;
  }, [rings]);

  const ringGeometries = useMemo(
    () =>
      rings.map((r) => {
        const circumference = 2 * Math.PI * r.radius;
        const arcWidth = (circumference / r.count) * 0.94;
        return createCurvedArcGeometry(r.radius, arcWidth, r.height);
      }),
    [rings]
  );

  useEffect(() => {
    return () => {
      pool.dispose();
      ringGeometries.forEach((g) => g.dispose());
    };
  }, [pool, ringGeometries]);

  useFrame((_, delta) => {
    const slowScale = slowMoRemainingRef.current > 0 ? 0.3 : 1.0;
    const dt = Math.min(delta, 0.05) * slowScale;
    const vel = usePortfolioStore.getState().scrollVelocity;

    pool.update(dt, vel, reducedMotion);

    rings.forEach((r, idx) => {
      const grp = ringRefs.current[idx];
      if (!grp) return;
      const base = reducedMotion ? r.speed * 0.12 : r.speed;
      const boost = reducedMotion ? 0 : vel * (0.28 + idx * 0.12) * Math.sign(r.speed);
      grp.rotation.y += (base + boost) * dt;
    });
  });

  const handleCardClick = (e: ThreeEvent<MouseEvent>, cardId: number, screenRefId: number) => {
    e.stopPropagation();
    openScreen(screenRefId, cardId);
    recordScreenOpen(screenRefId).then((count) => incrementScreenCount(screenRefId, count));
  };

  return (
    <group>
      {rings.map((ring, rIdx) => (
        <group
          key={rIdx}
          ref={(el) => {
            ringRefs.current[rIdx] = el;
          }}
          position={[0, ring.y, 0]}
        >
          {Array.from({ length: ring.count }, (_, sIdx) => {
            const angle = (sIdx / ring.count) * Math.PI * 2 + rIdx * 0.26;
            const slotIndex = ringSlotOffsets[rIdx] + sIdx;
            const card = TUNNEL_CARDS[slotIndex % TUNNEL_CARDS.length];
            const posX = Math.sin(angle) * ring.radius;
            const posZ = Math.cos(angle) * ring.radius;
            const rotY = angle + Math.PI;

            return (
              <mesh
                key={sIdx}
                geometry={ringGeometries[rIdx]}
                position={[posX, 0, posZ]}
                rotation={[0, rotY, 0]}
                onClick={(e) => handleCardClick(e, card.id, card.screenRefId)}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredScreenId(card.screenRefId);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredScreenId(null);
                  document.body.style.cursor = 'auto';
                }}
              >
                <meshBasicMaterial
                  map={pool.getTextureForRingSlot(rIdx, sIdx, ringSlotOffsets[rIdx])}
                  side={THREE.FrontSide}
                  toneMapped={false}
                />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
}

export function ZoetropeTunnelHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroProgressRef = useRef(0);
  const avatarWorldPosRef = useRef(new THREE.Vector3(0, -9.055, 0.35));
  const cameraShakeRef = useRef(0);
  const slowMoRemainingRef = useRef(0);

  const titleOverlayRef = useRef<HTMLDivElement>(null);
  const quoteOverlayRef = useRef<HTMLDivElement>(null);

  const [isFinalPhase, setIsFinalPhase] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const setCursorNDC = usePortfolioStore((s) => s.setCursorNDC);

  // Pause the entire 3D WebGL render loop when user scrolls past the Hero section (0% offscreen GPU!)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setHeroInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let lastFinal = false;

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = scrolled / total;
      heroProgressRef.current = p;

      if (titleOverlayRef.current) {
        const titleOpacity = 1 - THREE.MathUtils.smoothstep(p, 0.05, 0.22);
        const titleLift = THREE.MathUtils.smoothstep(p, 0.05, 0.22) * -28;
        titleOverlayRef.current.style.opacity = String(titleOpacity);
        titleOverlayRef.current.style.transform = `translate3d(0, ${titleLift}px, 0)`;
      }

      if (quoteOverlayRef.current) {
        const fadeIn = THREE.MathUtils.smoothstep(p, 0.5, 0.66);
        const fadeOut = 1 - THREE.MathUtils.smoothstep(p, 0.96, 1.0);
        const quoteOpacity = fadeIn * fadeOut;
        const quoteRise = (1 - fadeIn) * 20;
        quoteOverlayRef.current.style.opacity = String(quoteOpacity);
        quoteOverlayRef.current.style.transform = `translate3d(0, ${quoteRise}px, 0)`;
      }

      const nextFinal = p >= 0.86;
      if (nextFinal !== lastFinal) {
        lastFinal = nextFinal;
        setIsFinalPhase(nextFinal);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Mustafa Mertcan 3D Zoetrope Tüneli ve Okyanus Sahnesi"
      className="relative h-[420vh] w-full bg-[#050404]"
    >
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        onPointerMove={(e) => {
          const x = (e.clientX / window.innerWidth) * 2 - 1;
          const y = -((e.clientY / window.innerHeight) * 2 - 1);
          setCursorNDC(x, y);
        }}
      >
        <Canvas
          frameloop={heroInView ? 'always' : 'never'}
          dpr={isMobile ? 1 : [1, 1.5]}
          camera={{ position: [0, 13.6, 0.12], fov: 56, near: 0.1, far: 95 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#050608']} />
          <fog attach="fog" args={['#050608', 24, 56]} />
          <ambientLight intensity={0.55} />

          <CameraDirector
            heroProgressRef={heroProgressRef}
            avatarWorldPosRef={avatarWorldPosRef}
            cameraShakeRef={cameraShakeRef}
            slowMoRemainingRef={slowMoRemainingRef}
          />

          <TunnelRings slowMoRemainingRef={slowMoRemainingRef} />

          <OceanAquariumStage
            heroProgressRef={heroProgressRef}
            avatarWorldPosRef={avatarWorldPosRef}
            cameraShakeRef={cameraShakeRef}
            slowMoRemainingRef={slowMoRemainingRef}
          />

          <Suspense fallback={null}>
            <AvatarAnimator
              heroProgressRef={heroProgressRef}
              avatarWorldPosRef={avatarWorldPosRef}
              slowMoRemainingRef={slowMoRemainingRef}
            />
          </Suspense>
        </Canvas>

        {/* Opening Editorial Center Title Overlay — high-contrast dark glass & crisp geometric type */}
        <div
          ref={titleOverlayRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(2,6,14,0.72)_0%,rgba(2,6,14,0.32)_42%,transparent_72%)] px-5 text-center will-change-transform"
        >
          <div className="rounded-2xl border border-white/[0.14] bg-[#040914]/72 px-7 py-5 shadow-[0_20px_70px_rgba(0,0,0,0.88)] backdrop-blur-md sm:px-12 sm:py-7">
            <h1 className="font-display text-4xl font-medium tracking-[-0.01em] text-[#f2ede4] drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl">
              Mustafa Mertcan
            </h1>
            <div className="mx-auto my-3 h-px w-20 bg-gradient-to-r from-transparent via-[#67d4ff]/80 to-transparent sm:my-4 sm:w-28" />
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#cce6ff] sm:text-xs sm:tracking-[0.34em]">
              Duyguların Mühendisliği · WHAT&apos;S NEXT?
            </p>
          </div>
        </div>

        {/* Iconic Ocean & Aquarium Quote Overlay (compact & unobstructed on mobile) */}
        <div
          ref={quoteOverlayRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 top-16 flex justify-center px-4 sm:top-24 sm:justify-start sm:px-10 will-change-transform"
        >
          <div className="max-w-sm rounded-xl border border-white/[0.12] bg-[#040912]/72 px-4 py-3.5 backdrop-blur-md sm:max-w-lg sm:rounded-2xl sm:px-6 sm:py-5">
            <p className="text-[9px] font-medium uppercase tracking-[0.26em] text-[#7bb4ea] sm:text-[10px] sm:tracking-[0.28em]">
              Akvaryumdan Okyanusa
            </p>
            <blockquote className="font-display mt-1.5 text-[15px] leading-snug text-[#f2ede4] sm:mt-2.5 sm:text-2xl">
              “Dünya bir okyanus ve Türkiye o okyanusun içindeki akvaryum; eğer büyük balık olmak
              istiyorsak akvaryumdan çıkmak zorundayız.”
            </blockquote>
            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#f2ede4]/55 sm:mt-3 sm:text-[11px]">
              — Mustafa Mertcan
            </p>
          </div>
        </div>

        {/* Bottom-right: Scroll Prompt */}
        <div className="pointer-events-none absolute bottom-4 right-4 text-right sm:bottom-6 sm:right-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#f2ede4]/75 sm:text-[11px] sm:tracking-[0.24em]">
            {isFinalPhase ? 'Devam Et ↓' : 'Kaydır ↓'}
          </p>
        </div>
      </div>
    </section>
  );
}
