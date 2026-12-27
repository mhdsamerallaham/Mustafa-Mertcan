import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface SculptureConfig {
  src: string;
  alt: string;
  glowClass: string;
}

const SCULPTURES: Record<string, SculptureConfig> = {
  '01': {
    src: '/assets/pillar-01-robot-arm.png',
    alt: 'DOF Robotics 6-DOF endüstriyel robot kolu',
    glowClass: 'bg-[#2563eb]/22',
  },
  '02': {
    src: '/assets/pillar-02-ocean-globe.png',
    alt: 'Türkiye’den 60+ ülkeye uzanan küresel ihracat ağı',
    glowClass: 'bg-[#38bdf8]/20',
  },
  '03': {
    src: '/assets/pillar-03-neo-planet.png',
    alt: 'Neo Planet & NeoCappadocia deneyim ekonomisi küresi',
    glowClass: 'bg-[#38bdf8]/20',
  },
  '04': {
    src: '/assets/pillar-04-digital-brain.png',
    alt: 'Yapay Zekâ ile Yan Yana — NTV Dijital Beyin heykeli',
    glowClass: 'bg-[#60a5fa]/22',
  },
  '05': {
    src: '/assets/pillar-05-diplomacy.png',
    alt: 'Kurumsallaşma ve Diplomasi — DOFRB ve DEİK anıtı',
    glowClass: 'bg-[#2563eb]/22',
  },
};

/**
 * Strictly-aligned, zero-overlap studio sculpture stage.
 * Every pillar shares identical bounds, centered balance, soft cobalt backlight,
 * and subtle mouse-reactive 3D tilt so all 5 rows align with architectural precision.
 */
export function PillarArtwork({ num }: { num: string }) {
  const config = SCULPTURES[num] ?? SCULPTURES['01'];
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(180);
  const mouseY = useMotionValue(155);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 310], [4, -4]);
  const rotateY = useTransform(smoothX, [0, 360], [-5, 5]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(180);
    mouseY.set(155);
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="relative flex h-[240px] w-full max-w-[340px] items-center justify-center sm:h-[280px] md:h-[300px] md:max-w-[360px]"
    >
      {/* Whisper-soft centered studio backlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[68px] transition duration-700 group-hover:scale-110 sm:h-56 sm:w-56 ${config.glowClass}`}
      />

      {/* Subtle grounded floor light hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#7ca6ff]/40 to-transparent"
      />

      {/* Strictly contained transparent sculpture with lightweight 3D mouse tilt */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative z-10 flex h-full w-full items-center justify-center p-2"
      >
        <img
          src={config.src}
          alt={config.alt}
          loading="lazy"
          className="max-h-full max-w-full object-contain drop-shadow-[0_22px_36px_rgba(1,4,14,0.9)] transition duration-500 ease-out group-hover:scale-[1.04]"
        />
      </motion.div>
    </div>
  );
}
