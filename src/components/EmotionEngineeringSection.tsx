import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface ManifestoCapsule {
  id: string;
  label: string;
  sublabel: string;
  image: string;
  quote: string;
  source: string;
  date: string;
}

const MANIFESTO_CAPSULES: readonly ManifestoCapsule[] = [
  {
    id: 'ocean',
    label: 'OKYANUS',
    sublabel: 'Küresel Vizyon',
    image: '/assets/images/mustafa-01.webp',
    quote:
      'Dünya bir okyanus ve Türkiye, okyanusun içindeki bir akvaryum; eğer büyük balık olmak istiyorsak bu akvaryumdan çıkmak zorundayız.',
    source: 'Herkes ihracat yapabilir mi? · Dünya Gazetesi',
    date: '14 Aralık 2022',
  },
  {
    id: 'robotics',
    label: 'ÜRETİM',
    sublabel: 'Yerli Teknoloji',
    image: '/assets/images/mustafa-04.webp',
    quote: 'Çin’den almak yerine biz üretelim, teknoloji bize ait olsun istiyoruz.',
    source: 'EKONOMİ Gazetesi Paneli · Ekonomim',
    date: '6 Ekim 2026',
  },
  {
    id: 'ai',
    label: 'YAPAY ZEKÂ',
    sublabel: 'Gelecekle Uyum',
    image: '/assets/images/mustafa-06.webp',
    quote:
      'Biz onlarla uyum içinde yaşayıp kendimizi yeni mesleklere ve alanlara yönlendirebilecek miyiz? Yoksa vah vah başımıza gelenler diye ağlayacak mıyız?',
    source: 'Robotlar işimizi elimizden alabilir mi? · Dünya Gazetesi',
    date: '9 Aralık 2022',
  },
  {
    id: 'ipo',
    label: 'VİZYON',
    sublabel: 'Kurumsallaşma',
    image: '/assets/images/capsule-vizyon.jpg',
    quote:
      'Ben halka arzımı yaparım sonra da kurumsallaşırım denilecek bir alan değil maalesef burası.',
    source: 'Halka arzda başarıya giden yol · Dünya Gazetesi',
    date: '26 Haziran 2024',
  },
];

const CORE_METRICS = [
  { label: 'Borsa İstanbul', value: 'DOFRB · 45 TL', sub: '3–5 Eylül 2025 · 2,025 Mr TL' },
  { label: 'Halka Açıklık', value: '%29,03', sub: 'KAP Pay: %56,77 · Oy: %59,43' },
  { label: 'IAAPA Brass Ring', value: '2016 & 2022', sub: 'Hurricane 360 & Mission Space' },
  { label: 'DEİK Başkanlık', value: '2025–2027', sub: 'Türkiye–Portekiz İş Konseyi' },
] as const;

/**
 * Redesigned "Duyguların Mühendisliği" Section:
 * 1. Human Hand x Glowing Cobalt Robotic Hand centerpiece with mixed-weight editorial display typography
 * 2. Syndicate-inspired vertical stadium/pill monochrome-cobalt portrait capsules for interactive quotes
 * 3. Verified 4-metric executive strip
 */
export function EmotionEngineeringSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const handsWrapRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: handsWrapRef,
    offset: ['start end', 'end start'],
  });
  const handsScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.0, 1.03]);

  const current = MANIFESTO_CAPSULES[activeIndex];

  return (
    <section
      id="hakkimda"
      className="surface-navy relative overflow-hidden border-t border-white/[0.08] py-14 text-[#ebf3ff] sm:py-28"
    >
      {/* Subtle Blueprint Grid behind top manifesto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #7ca6ff 1px, transparent 1px), linear-gradient(to bottom, #7ca6ff 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          WebkitMaskImage:
            'radial-gradient(ellipse 60% 70% at 50% 45%, black 35%, transparent 80%)',
          maskImage:
            'radial-gradient(ellipse 60% 70% at 50% 45%, black 35%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        {/* Part 1: Mixed-Weight Editorial Manifesto Headline (Reference 1 style) */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#7ca6ff]">
            Engineering of Emotions
          </p>
          <h2 className="mt-4 text-3xl font-light leading-[1.14] tracking-[-0.02em] text-[#dbe8ff] sm:text-5xl md:text-6xl">
            Duyguların
            <br />
            <strong className="font-semibold text-white">mühendislikle</strong> buluştuğu{' '}
            <strong className="font-semibold text-[#7ca6ff]">yer.</strong>
          </h2>
        </Reveal>

        {/* Full-Width Feathered Human x Robotic Hands Visual */}
        <div ref={handsWrapRef} className="relative mx-auto mt-8 max-w-5xl sm:mt-10">
          <motion.div
            style={{
              scale: handsScale,
              WebkitMaskImage:
                'radial-gradient(ellipse 84% 78% at 50% 50%, black 52%, transparent 96%)',
              maskImage:
                'radial-gradient(ellipse 84% 78% at 50% 50%, black 52%, transparent 96%)',
            }}
            className="relative overflow-hidden rounded-3xl"
          >
            <img
              src="/assets/human-robot-hands.jpg"
              alt="İnsan eli ve robot elin buluşması — Duyguların Mühendisliği"
              className="w-full object-cover"
            />
            {/* Soft cobalt-blue fingertip spark glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[44%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b82f6]/30 blur-2xl"
            />
          </motion.div>

          {/* Subtle 3-point editorial strip (echoing Syndicate hero footer bar) */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-y border-white/[0.1] py-3 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[#9cb2d6] sm:mt-6 sm:grid sm:grid-cols-3 sm:py-3.5 sm:text-[11px] sm:tracking-[0.2em]">
            <span>İnsan Odaklı Teknoloji</span>
            <span className="text-[#ebf3ff] sm:border-x sm:border-white/[0.1]">DOF Robotics · DOFRB</span>
            <span>WHAT&apos;S NEXT?</span>
          </div>
        </div>

        {/* Part 2: Syndicate-Style Vertical Pill Portrait Capsules (Interactive Manifesto) */}
        <div className="mt-12 sm:mt-20">
          <div className="mb-6 flex items-center justify-between sm:mb-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#7ca6ff] sm:text-[11px] sm:tracking-[0.26em]">
              Dört Temel Bakış · Seç ve Keşfet
            </p>
            <span className="font-mono text-[11px] text-[#8ba2c7]">
              0{activeIndex + 1} / 0{MANIFESTO_CAPSULES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {MANIFESTO_CAPSULES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  data-cursor="SEÇ"
                  onClick={() => setActiveIndex(idx)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className={`group relative aspect-[3/4.1] w-full overflow-hidden rounded-full border text-left transition-all duration-300 sm:aspect-[3/4.3] ${
                    isActive
                      ? 'border-[#60a5fa] shadow-[0_0_32px_rgba(37,99,235,0.42)]'
                      : 'border-white/15 opacity-80 hover:border-[#60a5fa]/50 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={`${item.sublabel} — Mustafa Mertcan`}
                    loading="lazy"
                    className={`h-full w-full object-cover object-top transition duration-500 ${
                      isActive
                        ? 'scale-105 grayscale-[15%] brightness-95'
                        : 'grayscale brightness-75 group-hover:scale-105 group-hover:grayscale-[35%]'
                    }`}
                  />

                  {/* Deep cobalt gradient scrim for crisp centered label */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#020818]/90 via-[#0a2463]/35 to-[#020818]/45'
                        : 'bg-gradient-to-t from-[#020818]/92 via-[#020818]/50 to-[#020818]/50'
                    }`}
                  />

                  {/* Centered Tracked Capsule Title (Syndicate style) */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.26em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-sm">
                      {item.label}
                    </span>
                    <span className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-[#9ec2ff]">
                      {item.sublabel}
                    </span>
                  </div>

                  {/* Active neon bottom dot */}
                  {isActive && (
                    <motion.span
                      layoutId="activeCapsuleDot"
                      className="absolute bottom-5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#7ca6ff] shadow-[0_0_12px_#7ca6ff]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Active Quote Display Bar */}
          <div className="mt-6 rounded-2xl border border-[#3b6ce8]/30 bg-[#061538]/85 p-5 shadow-[0_20px_56px_rgba(2,8,24,0.55)] backdrop-blur-md sm:mt-8 sm:rounded-3xl sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-lg font-normal leading-snug text-[#ebf3ff] sm:text-3xl">
                  “{current.quote}”
                </blockquote>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7ca6ff] sm:mt-4 sm:text-xs sm:tracking-[0.18em]">
                  {current.source} · {current.date}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Part 3: Verified 4 Core Metrics Strip */}
        <StaggerGrid className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
          {CORE_METRICS.map((stat) => (
            <StaggerItem key={stat.label}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="h-full rounded-2xl border border-[#3b6ce8]/20 bg-[#061538]/80 p-3.5 shadow-[0_12px_32px_rgba(2,8,24,0.4)] transition-colors hover:border-[#5f8cff]/45 sm:p-5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7ca6ff] sm:text-[11px] sm:tracking-[0.16em]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-lg font-bold tabular-nums tracking-tight text-[#ebf3ff] sm:mt-2 sm:text-2xl md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#9cb2d6] sm:mt-1.5 sm:text-xs">
                  {stat.sub}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
