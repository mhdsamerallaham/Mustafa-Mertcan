import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

interface DofProductCard {
  id: string;
  name: string;
  tag: string;
  image: string;
}

const DOF_PRODUCTS: readonly DofProductCard[] = [
  {
    id: 'defender',
    name: 'Defender',
    tag: '6-DOF VR Platform',
    image: '/assets/dof-products/01-defender.webp',
  },
  {
    id: 'riot-360',
    name: 'RIOT 360',
    tag: '360° Motion Ride',
    image: '/assets/dof-products/02-riot-360.webp',
  },
  {
    id: 'spherefly',
    name: 'SphereFly',
    tag: 'Compact Flying Theater',
    image: '/assets/dof-products/03-spherefly.webp',
  },
  {
    id: 'hurricane',
    name: 'Hurricane 360',
    tag: 'IAAPA Brass Ring · 2016',
    image: '/assets/dof-products/04-hurricane.webp',
  },
  {
    id: 'flying-theater',
    name: 'Flying Theater',
    tag: 'Major Attraction Dome',
    image: '/assets/dof-products/05-flying-theater.webp',
  },
  {
    id: 'mission-space',
    name: 'Mission Space',
    tag: 'IAAPA Brass Ring · 2022',
    image: '/assets/dof-products/06-mission-space.webp?v=2',
  },
  {
    id: 'monster-jam',
    name: 'Monster Jam',
    tag: 'Global IP · 6-DOF',
    image: '/assets/dof-products/07-monster-jam.webp',
  },
];

/**
 * True concave cinema-wall bow-tie geometry using CSS clip-path trapezoids
 * so outer edges sweep dramatically taller while inner edges taper smoothly
 * toward the central laser beam — identical to the reference's optical curve.
 */
const BOW_TIE_SLOTS = [
  {
    clip: 'polygon(0% 0%, 100% 10%, 100% 90%, 0% 100%)',
    sizeClass: 'hidden md:block w-[15.5%] h-[300px] lg:h-[345px]',
  },
  {
    clip: 'polygon(0% 5%, 100% 13%, 100% 87%, 0% 95%)',
    sizeClass: 'hidden md:block w-[14.2%] h-[275px] lg:h-[315px]',
  },
  {
    clip: 'polygon(0% 8%, 100% 13%, 100% 87%, 0% 92%)',
    sizeClass: 'w-[33%] md:w-[13.2%] h-[220px] sm:h-[250px] lg:h-[275px]',
  },
  {
    clip: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    sizeClass: 'w-[33%] md:w-[12.6%] h-[196px] sm:h-[222px] lg:h-[244px]', // Center laser-split card
  },
  {
    clip: 'polygon(0% 13%, 100% 8%, 100% 92%, 0% 87%)',
    sizeClass: 'w-[33%] md:w-[13.2%] h-[220px] sm:h-[250px] lg:h-[275px]',
  },
  {
    clip: 'polygon(0% 13%, 100% 5%, 100% 95%, 0% 87%)',
    sizeClass: 'hidden md:block w-[14.2%] h-[275px] lg:h-[315px]',
  },
  {
    clip: 'polygon(0% 10%, 100% 0%, 100% 100%, 0% 90%)',
    sizeClass: 'hidden md:block w-[15.5%] h-[300px] lg:h-[345px]',
  },
] as const;

const SPARKS = [
  { left: '47%', top: '16%', size: 2.5, delay: 0.1 },
  { left: '53%', top: '22%', size: 2, delay: 0.8 },
  { left: '48.5%', top: '36%', size: 3, delay: 0.4 },
  { left: '51.5%', top: '44%', size: 2, delay: 1.3 },
  { left: '45.5%', top: '54%', size: 2.5, delay: 0.6 },
  { left: '54.5%', top: '60%', size: 2, delay: 1.1 },
  { left: '49%', top: '72%', size: 3, delay: 0.2 },
  { left: '52.5%', top: '80%', size: 2.5, delay: 1.5 },
  { left: '44%', top: '84%', size: 2, delay: 0.9 },
  { left: '55.5%', top: '30%', size: 2, delay: 0.5 },
];

/** Pixel-accent glyph span matching the reference's hybrid display typography */
function Px({ children }: { children: string }) {
  return (
    <span
      style={{ fontFamily: "'Silkscreen', monospace" }}
      className="inline-block translate-y-[-0.03em] text-[0.86em] font-normal tracking-normal text-[#e0f2fe]"
    >
      {children}
    </span>
  );
}

export function DofProductsHero() {
  const [activeProduct, setActiveProduct] = useState<DofProductCard>(DOF_PRODUCTS[3]);

  return (
    <section className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#020612] pb-10 pt-20 sm:min-h-[100svh] sm:pb-10 sm:pt-24">
      {/* Unified Single-Frame Volumetric Spotlight centered behind the laser scanner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_44%_at_50%_54%,rgba(37,99,235,0.34)_0%,rgba(8,24,68,0.22)_42%,#020612_78%)]"
      />

      {/* =================================================================== */}
      {/* 1. COMPACT TOP HEADLINE & GLOWING PILL CTA                          */}
      {/* =================================================================== */}
      <div className="relative z-20 mx-auto max-w-3xl px-4 pt-3 text-center sm:px-8 sm:pt-4">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]"
        >
          Simülatö<Px>r</Px>de<Px>n</Px>
          <br />
          İnsans<Px>ı</Px> Robo<Px>t</Px>a
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#8fa6cc] sm:text-[13.5px]"
        >
          Hareketli simülatörler, Flying Theater ve robotik atraksiyonlarla İstanbul’dan 60+ ülkeye
          yüksek teknoloji ihracatı.
        </motion.p>

        {/* Sleek Dark-Glass Pill CTA with Glowing Top Edge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="mt-5 flex justify-center"
        >
          <Magnetic strength={0.22}>
            <a
              href="https://www.dofrobotics.com/tr/products"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="KEŞFET"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/15 bg-[#050c1f]/90 px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#ebf3ff] shadow-[0_0_28px_rgba(56,189,248,0.22)] transition duration-300 hover:border-[#60a5fa]/65 hover:bg-[#0a1d4a] hover:text-white active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_14px_#38bdf8]"
              />
              <span>Ürünleri Keşfet</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#7ca6ff] transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* =================================================================== */}
      {/* 2. FULL-BLEED TRAPEZOIDAL BOW-TIE SCANNER WALL                      */}
      {/* =================================================================== */}
      <div className="relative my-auto w-full overflow-hidden py-5 sm:py-6">
        {/* Intense Central Energy Core Bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[270px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/32 blur-[64px] sm:h-[320px] sm:w-[320px]"
        />

        {/* Floating Glowing Micro-Sparks around the Laser Beam */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
          {SPARKS.map((s, i) => (
            <motion.span
              key={i}
              style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
              animate={{ opacity: [0.15, 0.95, 0.15], y: [0, -8, 0] }}
              transition={{ duration: 2.6 + (i % 3) * 0.6, repeat: Infinity, delay: s.delay }}
              className="absolute rounded-full bg-[#e0f2fe] shadow-[0_0_8px_#38bdf8]"
            />
          ))}
        </div>

        {/* Full-Bleed Edge-to-Edge Bow-Tie Track (overflows viewport left & right cleanly) */}
        <div className="relative z-10 flex w-[110vw] -ml-[5vw] items-center justify-center gap-1.5 sm:w-[112vw] sm:-ml-[6vw] sm:gap-2.5 md:w-[114vw] md:-ml-[7vw] lg:gap-3">
          {DOF_PRODUCTS.map((product, idx) => {
            const slot = BOW_TIE_SLOTS[idx];
            const isLeft = idx < 3;
            const isCenter = idx === 3;

            return (
              <motion.a
                key={product.id}
                href="https://www.dofrobotics.com/tr/products"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="ÜRÜN"
                onMouseEnter={() => setActiveProduct(product)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.04 * Math.abs(idx - 3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ clipPath: slot.clip }}
                className={`group relative shrink-0 overflow-hidden rounded-xl transition-transform duration-500 hover:scale-[1.03] ${slot.sizeClass} ${
                  isCenter ? 'z-20' : ''
                }`}
              >
                {/* LEFT CARDS (0,1,2): Bright High-Contrast Monochrome Halftone Engineering */}
                {isLeft && (
                  <>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover grayscale contrast-[1.55] brightness-[1.18] transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-105 group-hover:brightness-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-70 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(2, 6, 18, 0.95) 1.2px, transparent 1.2px)',
                        backgroundSize: '4.5px 4.5px',
                      }}
                    />
                  </>
                )}

                {/* CENTER CARD (3): Split 50% Halftone / 50% Full-Color */}
                {isCenter && (
                  <>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover saturate-[1.35] contrast-[1.1] brightness-[1.08] transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ clipPath: 'inset(0 50% 0 0)' }}
                    >
                      <img
                        src={product.image}
                        alt=""
                        className="h-full w-full object-cover grayscale contrast-[1.55] brightness-[1.18]"
                      />
                      <div
                        className="absolute inset-0 opacity-70 mix-blend-multiply"
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(2, 6, 18, 0.95) 1.2px, transparent 1.2px)',
                          backgroundSize: '4.5px 4.5px',
                        }}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#38bdf8]/55 to-transparent"
                    />
                  </>
                )}

                {/* RIGHT CARDS (4,5,6): Vivid Full-Color Production Renders */}
                {!isLeft && !isCenter && (
                  <>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover saturate-[1.3] contrast-[1.1] brightness-[1.06] transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#020612]/35 via-transparent to-[#38bdf8]/15" />
                  </>
                )}
              </motion.a>
            );
          })}
        </div>

        {/* BLAZING VERTICAL NEON SCANNER LASER BEAM extending cleanly above & below center card */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.88, 1, 0.88] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-[250px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-[#ffffff] to-transparent shadow-[0_0_16px_#ffffff,0_0_32px_#38bdf8,0_0_64px_#2563eb] sm:h-[285px] lg:h-[315px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-[240px] w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-[#38bdf8]/80 to-transparent blur-[12px] sm:h-[275px] lg:h-[300px]"
        />
      </div>

      {/* =================================================================== */}
      {/* 3. INTEGRATED BOTTOM 3-COLUMN FEATURE STRIP (same single viewport!) */}
      {/* =================================================================== */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 sm:px-8">
        {/* Subtle active product micro-tag */}
        <div className="mb-5 flex justify-center">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
            <span className="text-[#ebf3ff]">{activeProduct.name}</span>
            <span className="text-white/25">/</span>
            <span>{activeProduct.tag}</span>
          </span>
        </div>

        <div className="grid gap-4 text-center sm:grid-cols-3 sm:gap-8">
          <div>
            <h2 className="text-sm font-medium tracking-[-0.01em] text-[#ebf3ff] sm:text-base">
              2006 · 2009 · 2014
            </h2>
            <p className="mx-auto mt-1.5 max-w-[260px] text-[11.5px] leading-relaxed text-[#7e95bd]">
              2006’da girişim, 2009’da ilk simülatör ve 2018’de Ar-Ge merkeziyle yerli robotik
              mühendisliği.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-[-0.01em] text-[#ebf3ff] sm:text-base">
              IAAPA Brass Ring
            </h2>
            <p className="mx-auto mt-1.5 max-w-[260px] text-[11.5px] leading-relaxed text-[#7e95bd]">
              Hurricane 360 (2016) ve Mission Space (2022) ile dünya eğlence sektörünün zirve
              ödülleri.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-medium tracking-[-0.01em] text-[#ebf3ff] sm:text-base">
              DOFRB · 60+ Ülke
            </h2>
            <p className="mx-auto mt-1.5 max-w-[260px] text-[11.5px] leading-relaxed text-[#7e95bd]">
              Borsa İstanbul Yıldız Pazar halka arzı, ABD başta olmak üzere 60+ ülkeye ihracat ve
              DOF TECH.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
