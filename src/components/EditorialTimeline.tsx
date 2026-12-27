import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

interface TimelineNode {
  id: string;
  year: string;
  arcLabel: string;
  title: string;
  desc: string;
  image: string;
  side: 'left' | 'right';
}

const TIMELINE_NODES: readonly TimelineNode[] = [
  {
    id: 'origin',
    year: '1981',
    arcLabel: '• PINARBAŞI & BEÜ •',
    title: 'Pınarbaşı’ndan Meslek Lisesine',
    desc: 'Kastamonu Pınarbaşı’nda sekiz kardeşin en küçüğü olarak doğdu; meslek lisesi, Ülker stajı (1997–98) ve Zonguldak Karaelmas / BEÜ Teknik Eğitim Fakültesi (2001–2006).',
    image: '/assets/timeline/timeline-01.jpg?v=2',
    side: 'right',
  },
  {
    id: 'simulator',
    year: '2006–2009',
    arcLabel: '• DOF ROBOTICS •',
    title: 'Girişim & İlk Hareketli Simülatör',
    desc: '2006’da Simulator Entertainment ile girişim yolculuğu başladı; 2009’da ilk simülatör piyasaya çıktı ve DOF Robotics vizyonu şekillendi.',
    image: '/assets/timeline/timeline-02.jpg?v=2',
    side: 'left',
  },
  {
    id: 'iaapa',
    year: '2016–2022',
    arcLabel: '• IAAPA BRASS RING •',
    title: 'IAAPA Brass Ring & Ar-Ge Merkezi',
    desc: '2016’da Hurricane 360 (En İyi Yeni Ürün) ve 2022’de Digital Park: Mission Space ile IAAPA Brass Ring ödülleri; 2018’de Ar-Ge merkezi statüsü.',
    image: '/assets/timeline/timeline-03.jpg?v=2',
    side: 'right',
  },
  {
    id: 'media',
    year: '2022–2024',
    arcLabel: '• NTV DİJİTAL BEYİN •',
    title: 'Dünya Köşeleri & NTV Dijital Beyin',
    desc: 'Dünya Gazetesi’nde 16 “Gelecekten Haber” köşe yazısı ve 9 Eylül 2024’ten bu yana her Perşembe 16.30’da NTV Dijital Beyin ekranlarında yapay zekâ anlatıcılığı.',
    image: '/assets/timeline/timeline-04.jpg?v=2',
    side: 'left',
  },
  {
    id: 'ipo',
    year: '2025',
    arcLabel: '• BORSA İSTANBUL •',
    title: 'DOFRB Yıldız Pazar Halka Arzı',
    desc: '3–5 Eylül 2025’te pay başı 45 TL sabit fiyatla 2,025 milyar TL büyüklükte ve %29,03 halka açıklık oranıyla Borsa İstanbul Yıldız Pazar’a açıldı.',
    image: '/assets/timeline/timeline-05.jpg?v=2',
    side: 'right',
  },
  {
    id: 'future',
    year: '2026',
    arcLabel: '• DEİK & DOF TECH •',
    title: 'DEİK, NeoCappadocia & DOF TECH',
    desc: 'DEİK Türkiye–Portekiz İş Konseyi Başkanlığı (2025–2027), kendi deneyim mekânları (Neo Planet / NeoCappadocia) ve insansı robot fabrikası DOF TECH.',
    image: 'svg:deik',
    side: 'left',
  },
];

function CurvedArcBadge({
  node,
  index,
}: {
  node: TimelineNode;
  index: number;
}) {
  const pathId = `arc-text-${node.id}`;
  const isRight = node.side === 'right';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.86 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: 0.05 * (index % 2), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.04 }}
      className="relative flex h-36 w-36 shrink-0 items-center justify-center sm:h-52 sm:w-52 md:h-56 md:w-56"
    >
      {/* Unified Cobalt-Blue Neon Brand/Institution Emblem */}
      {node.image === 'svg:deik' ? (
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#040d24] shadow-[0_0_32px_rgba(37,99,235,0.45)] ring-1 ring-[#3b6ce8]/45 sm:h-48 sm:w-48 md:h-52 md:w-52">
          <svg viewBox="0 0 200 200" className="h-28 w-28 sm:h-44 sm:w-44 md:h-48 md:w-48" aria-label="DEİK & DOF TECH Neon Amblem">
            <defs>
              <filter id="deikNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur1" />
                <feGaussianBlur stdDeviation="8" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Double neon outer ring */}
            <circle cx="100" cy="100" r="82" fill="none" stroke="#2563eb" strokeWidth="2.6" filter="url(#deikNeonGlow)" />
            <circle cx="100" cy="100" r="74" fill="none" stroke="#7ca6ff" strokeWidth="1.2" opacity="0.85" />
            {/* Global diplomacy meridians */}
            <ellipse cx="100" cy="82" rx="34" ry="34" fill="none" stroke="#60a5fa" strokeWidth="1.8" filter="url(#deikNeonGlow)" />
            <ellipse cx="100" cy="82" rx="16" ry="34" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
            <line x1="66" y1="82" x2="134" y2="82" stroke="#93c5fd" strokeWidth="1.4" />
            <path d="M 73 65 Q 100 74 127 65" fill="none" stroke="#60a5fa" strokeWidth="1.2" />
            <path d="M 73 99 Q 100 90 127 99" fill="none" stroke="#60a5fa" strokeWidth="1.2" />
            {/* Crisp DEİK & DOF TECH neon typography */}
            <text
              x="100"
              y="142"
              textAnchor="middle"
              fill="#ebf3ff"
              fontSize="24"
              fontWeight="700"
              letterSpacing="4"
              fontFamily="Inter, system-ui, sans-serif"
              filter="url(#deikNeonGlow)"
            >
              DEİK
            </text>
            <text
              x="100"
              y="160"
              textAnchor="middle"
              fill="#8fb4ff"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="2.8"
              fontFamily="Inter, system-ui, sans-serif"
            >
              DOF TECH
            </text>
          </svg>
        </div>
      ) : (
        <img
          src={node.image}
          alt={`${node.year} — ${node.title}`}
          loading="lazy"
          className="h-32 w-32 rounded-full object-cover shadow-[0_0_32px_rgba(37,99,235,0.42)] ring-1 ring-[#3b6ce8]/45 sm:h-48 sm:w-48 md:h-52 md:w-52"
        />
      )}

      {/* Curved Circular Arc Text hugging the badge (inspired by the French editorial timeline reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id={pathId}
            d={
              isRight
                ? 'M 28,120 A 92,92 0 0,0 212,120'
                : 'M 212,120 A 92,92 0 0,1 28,120'
            }
          />
        </defs>
        <text
          fill="#8fb4ff"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="3.2"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {node.arcLabel}
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}

/**
 * Editorial Winding S-Curve Timeline with scroll-drawn electric cobalt ribbon
 * and Nano Banana mixed-media collage emblems.
 */
export function EditorialTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 75%'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      ref={sectionRef}
      className="surface-cobalt relative overflow-hidden border-t border-white/[0.07] py-14 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-16 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
              Zaman Çizelgesi · 1981 – 2026
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-5xl">
              Pınarbaşı’ndan{' '}
              <span className="text-[#7ca6ff] underline decoration-[#2557d6] decoration-[3px] underline-offset-8">
                Dünyaya
              </span>
            </h2>
          </div>
          <Magnetic strength={0.22}>
            <Link
              to="/hikaye"
              data-cursor="HİKÂYE"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white active:scale-95"
            >
              Tam Hikâyeyi Oku
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Magnetic>
        </div>

        {/* Winding S-Curve Ribbon Container */}
        <div className="relative">
          {/* Desktop Winding Cobalt S-Curve SVG Spine */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 1800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-[380px] -translate-x-1/2 md:block"
          >
            {/* Faint guide track */}
            <path
              d="M 300 40 C 120 170, 120 270, 300 360 C 480 450, 480 570, 300 670 C 120 770, 120 890, 300 990 C 480 1090, 480 1210, 300 1310 C 120 1410, 120 1530, 300 1630 C 440 1700, 360 1750, 300 1785"
              fill="none"
              stroke="rgba(59, 108, 232, 0.16)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Animated scroll-drawn glowing electric cobalt ribbon */}
            <motion.path
              d="M 300 40 C 120 170, 120 270, 300 360 C 480 450, 480 570, 300 670 C 120 770, 120 890, 300 990 C 480 1090, 480 1210, 300 1310 C 120 1410, 120 1530, 300 1630 C 440 1700, 360 1750, 300 1785"
              fill="none"
              stroke="#295ff2"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{
                pathLength,
                filter: 'drop-shadow(0 0 10px rgba(41, 95, 242, 0.7))',
              }}
            />
          </svg>

          {/* Mobile Vertical Winding Accent Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-3 top-6 w-[2px] bg-gradient-to-b from-[#295ff2]/20 via-[#295ff2] to-[#295ff2]/20 md:hidden"
          />

          {/* Alternating Editorial Milestone Rows */}
          <div className="relative z-10 space-y-6 sm:space-y-10 md:space-y-20">
            {TIMELINE_NODES.map((node, idx) => {
              const textOnRight = node.side === 'right';
              return (
                <div
                  key={node.id}
                  className={`relative flex flex-col items-start gap-4 pl-8 md:flex-row md:items-center md:gap-12 md:pl-0 ${
                    textOnRight ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Mobile timeline node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-7 h-3 w-3 rounded-full border-2 border-[#7ca6ff] bg-[#040d24] shadow-[0_0_10px_#60a5fa] md:hidden"
                  />

                  {/* Mobile card container wraps emblem + copy cleanly; transparent on desktop */}
                  <div
                    className={`flex w-full flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#040e28]/75 p-4 md:contents md:border-0 md:bg-transparent md:p-0`}
                  >
                    {/* Emblem Column */}
                    <div
                      className={`flex w-full justify-start md:w-1/2 ${
                        textOnRight ? 'md:justify-end md:pr-8' : 'md:justify-start md:pl-8'
                      }`}
                    >
                      <CurvedArcBadge node={node} index={idx} />
                    </div>

                    {/* Year + Editorial Copy Column */}
                    <motion.div
                      initial={{ opacity: 0, x: textOnRight ? 24 : -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-full text-left md:w-1/2 ${
                        textOnRight ? 'md:pl-8 md:text-left' : 'md:pr-8 md:text-right'
                      }`}
                    >
                      <p className="font-poster text-3xl tracking-[0.04em] text-[#ebf3ff] sm:text-5xl">
                        {node.year}
                      </p>
                      <h3 className="mt-1.5 text-base font-semibold text-[#8fb4ff] sm:mt-2 sm:text-xl">
                        {node.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#a8bddf] sm:mt-2.5 sm:text-[15px]">
                        {node.desc}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

