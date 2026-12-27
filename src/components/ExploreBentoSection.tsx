import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const PLATFORM_REACH = [
  { name: 'Instagram', stat: '118 B', detail: '273 gönderi · Girişimcilik & Dijital Beyin Reels' },
  { name: 'LinkedIn', stat: '10,8 B', detail: '500+ bağlantı · İş, yatırımcı ve ihracat ağı' },
  { name: 'NTV Dijital Beyin', stat: 'Perşembe 16.30', detail: '9 Eylül 2024’ten bu yana ulusal TV yayını' },
  { name: 'Dünya Gazetesi', stat: '16 Köşe', detail: '“Gelecekten Haber” · 2022–2024 arşivi' },
] as const;

/** Four-point subtle star sparkle used across the bento cards */
function Sparkle({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <path
        d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Neon outline cursor icon echoing the bento reference */
function NeonCursor({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <path
        d="M4 3.5 L19.5 11.2 L12.4 13.4 L10.2 20.5 L4 3.5 Z"
        fill="#081b4b"
        stroke="#93c5fd"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Asymmetric 2x2 Dark Neon Bento Grid ("Keşfedin")
 * Harmonized with the Hero midnight-navy & electric cobalt palette.
 */
export function ExploreBentoSection() {
  return (
    <section className="surface-cobalt relative overflow-hidden border-t border-white/[0.07] py-14 text-[#ebf3ff] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Header */}
        <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
              Roller &amp; Platformlar
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-5xl">
              Keşfedin
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#a8bddf]">
            DOF Robotics’ten NTV Dijital Beyin’e, DEİK ekonomi diplomasisinden ziyaretçi defterine
            tüm alanlar tek çatı altında.
          </p>
        </Reveal>

        {/* Asymmetric 12-Col Bento Grid (5+7 top row, 6+6 bottom row) */}
        <div className="grid gap-5 md:grid-cols-12">
          {/* =============================================================== */}
          {/* CARD 1 (Top-Left · 5 cols): İletişim & Ziyaretçi Defteri        */}
          {/* Glowing Neon Pill Button + Orbiting Neon Cursors                */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <Link
              to="/iletisim"
              data-cursor="MESAJ"
              className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-[radial-gradient(ellipse_at_55%_18%,rgba(37,99,235,0.28)_0%,#040c22_58%,#020614_100%)] p-7 shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1 hover:border-[#60a5fa]/45"
            >
              {/* Subtle ambient starlight dots */}
              <Sparkle className="right-8 top-6 h-2.5 w-2.5 text-[#93c5fd]/55" />
              <Sparkle className="left-10 top-12 h-2 w-2 text-[#60a5fa]/40" />

              {/* Visual Stage: Glowing Neon CTA Pill + Floating Neon Cursors */}
              <div className="relative flex h-[140px] w-full items-center justify-center">
                {/* Soft intense cobalt aura behind pill */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-48 rounded-full bg-[#2563eb]/45 blur-[32px] transition duration-500 group-hover:scale-110 group-hover:bg-[#3b82f6]/60"
                />

                {/* Glowing Glass Pill Button */}
                <div className="relative z-10 inline-flex items-center gap-2 rounded-2xl border border-[#93c5fd]/60 bg-gradient-to-b from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] px-6 py-3 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_0_32px_rgba(59,130,246,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)] transition duration-300 group-hover:scale-[1.03]">
                  <span>+ Mesaj Bırak</span>
                </div>

                {/* 4 Orbiting Neon Cursors */}
                <motion.div
                  animate={{ x: [0, -4, 0], y: [0, -4, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute bottom-5 right-[20%] z-20"
                >
                  <NeonCursor className="relative h-7 w-7 drop-shadow-[0_0_10px_rgba(96,165,250,0.9)]" />
                </motion.div>
                <motion.div
                  animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="pointer-events-none absolute bottom-10 right-[11%] z-10 opacity-85"
                >
                  <NeonCursor className="relative h-4 w-4 drop-shadow-[0_0_8px_rgba(96,165,250,0.75)]" />
                </motion.div>
                <motion.div
                  animate={{ x: [0, -3, 0], y: [0, 4, 0] }}
                  transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                  className="pointer-events-none absolute bottom-1 right-[15%] z-10 opacity-75"
                >
                  <NeonCursor className="relative h-4 w-4 drop-shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
                </motion.div>
                <motion.div
                  animate={{ x: [0, 4, 0], y: [0, 3, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                  className="pointer-events-none absolute bottom-2 right-[5%] z-10 opacity-90"
                >
                  <NeonCursor className="relative h-5 w-5 drop-shadow-[0_0_10px_rgba(147,197,253,0.85)]" />
                </motion.div>
              </div>

              {/* Card Text */}
              <div className="relative z-10 mt-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="bg-gradient-to-r from-white via-[#e0f2fe] to-[#7c99c9] bg-clip-text text-xl font-semibold tracking-[-0.01em] text-transparent sm:text-2xl">
                    İletişim &amp; Defter
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-[#7ca6ff] opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white group-hover:opacity-100" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#94acd4] sm:text-[13px]">
                  Yeşilköy İstanbul İhtisas Serbest Bölgesi merkez bilgileri, resmî kanallar ve
                  canlı ziyaretçi defteri.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* =============================================================== */}
          {/* CARD 2 (Top-Right · 7 cols): DOF Robotics & Neo Planet          */}
          {/* Large Gradient Title + Glowing Cobalt Planet & Orbital Rings    */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <Link
              to="/dof-robotics"
              data-cursor="KEŞFET"
              className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-[radial-gradient(circle_at_85%_88%,rgba(37,99,235,0.42)_0%,#040c22_52%,#020614_100%)] p-6 shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1 hover:border-[#60a5fa]/45 sm:min-h-[300px] sm:p-9"
            >
              {/* Starlight sparkles */}
              <Sparkle className="left-[46%] top-9 h-2.5 w-2.5 text-[#93c5fd]/65" />
              <Sparkle className="left-[16%] bottom-12 h-2 w-2 text-[#60a5fa]/55" />
              <Sparkle className="right-[34%] top-14 h-3 w-3 text-[#e0f2fe]/70" />

              {/* Glowing Cobalt Planet + Orbital Rings rising from bottom-right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-20 h-[230px] w-[245px] opacity-80 transition duration-700 group-hover:scale-105 sm:-bottom-24 sm:-right-16 sm:h-[320px] sm:w-[340px] sm:opacity-100"
              >
                {/* Outer atmospheric bloom */}
                <div className="absolute inset-8 rounded-full bg-[#2563eb]/45 blur-[48px]" />

                {/* Illuminated Neon Sphere */}
                <div
                  className="absolute bottom-2 right-2 h-[245px] w-[245px] rounded-full shadow-[inset_22px_22px_52px_rgba(224,242,254,0.82),inset_-28px_-28px_60px_rgba(2,8,24,0.95),0_0_64px_rgba(59,130,246,0.65)]"
                  style={{
                    background:
                      'radial-gradient(circle at 28% 26%, #e0f2fe 0%, #60a5fa 26%, #1d4ed8 58%, #040d24 100%)',
                  }}
                />

                {/* Sweeping Orbital Rings SVG */}
                <svg
                  viewBox="0 0 340 320"
                  className="absolute inset-0 h-full w-full overflow-visible"
                >
                  <ellipse
                    cx="188"
                    cy="192"
                    rx="154"
                    ry="46"
                    transform="rotate(-24 188 192)"
                    fill="none"
                    stroke="rgba(186,230,253,0.42)"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="196"
                    cy="184"
                    rx="132"
                    ry="58"
                    transform="rotate(14 196 184)"
                    fill="none"
                    stroke="rgba(96,165,250,0.38)"
                    strokeWidth="1.1"
                  />
                  {/* Orbiting satellite node */}
                  <circle cx="88" cy="112" r="3" fill="#e0f2fe" />
                  <circle cx="52" cy="184" r="2.2" fill="#93c5fd" />
                </svg>
              </div>

              {/* Left Editorial Copy */}
              <div className="relative z-10 max-w-md">
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                  DOF Robotics · DOFRB · Neo Planet
                </span>
                <h3 className="mt-3 bg-gradient-to-r from-white via-[#dbeafe] to-[#6886b8] bg-clip-text text-3xl font-semibold tracking-[-0.02em] text-transparent sm:text-4xl">
                  DOF Robotics
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                  Simülatörden insansı robota. Kurucu &amp; Yönetim Kurulu Başkanı (CEO: Bakıt
                  Baydaliev), DOFRB halka arzı (45 TL · %29,03) ve IAAPA Brass Ring (2016 &amp;
                  2022).
                </p>
              </div>

              <div className="relative z-10 mt-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#93c5fd] group-hover:text-white">
                <span>Bölümü İncele</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          </motion.div>

          {/* =============================================================== */}
          {/* CARD 3 (Bottom-Left · 6 cols): Medya, Dijital Beyin & Köşeler   */}
          {/* Concentric Radar Rings + Frosted Broadcast Card + Sparkles      */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <Link
              to="/medya"
              data-cursor="MEDYA"
              className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-[26px] border border-white/[0.1] bg-[radial-gradient(ellipse_at_72%_25%,rgba(37,99,235,0.22)_0%,#040c22_58%,#020614_100%)] p-7 shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1 hover:border-[#60a5fa]/45 sm:p-8"
            >
              {/* Concentric subtle cobalt radar rings in upper-right */}
              <svg
                viewBox="0 0 360 220"
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-6 h-[220px] w-[360px] opacity-70"
              >
                {[38, 66, 94, 122, 150].map((r) => (
                  <circle
                    key={r}
                    cx="215"
                    cy="88"
                    r={r}
                    fill="none"
                    stroke="rgba(96,165,250,0.16)"
                    strokeWidth="1"
                  />
                ))}
              </svg>

              {/* Floating Frosted Glass Broadcast/Archive Skeleton Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-5 flex items-center gap-2.5 transition duration-500 group-hover:-translate-y-1 sm:right-8 sm:top-7 sm:gap-3"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#60a5fa]/35 bg-[#081a47]/80 text-[9px] font-bold text-[#93c5fd] shadow-[0_0_16px_rgba(59,130,246,0.4)] sm:h-8 sm:w-8 sm:text-[10px]">
                  TV
                </div>
                <div className="relative w-40 rounded-xl border border-white/[0.1] bg-[#071538]/75 p-2.5 backdrop-blur-md sm:w-56 sm:p-3">
                  <Sparkle className="-right-2 -top-2 h-3.5 w-3.5 text-[#93c5fd]" />
                  <Sparkle className="bottom-1 left-7 h-3 w-3 text-[#60a5fa]/80" />
                  <div className="h-2 w-28 rounded-full bg-gradient-to-r from-[#93c5fd]/55 to-[#2563eb]/20" />
                  <div className="mt-2 h-1.5 w-36 rounded-full bg-white/15" />
                  <div className="mt-2 flex items-center justify-between font-mono text-[8.5px] tracking-[0.14em] text-[#7ca6ff]/80">
                    <span>NTV · 16.30</span>
                    <span>16 KÖŞE</span>
                  </div>
                </div>
              </div>

              {/* Card Text */}
              <div className="relative z-10 mt-28 max-w-md sm:mt-24">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="bg-gradient-to-r from-white via-[#e0f2fe] to-[#7c99c9] bg-clip-text text-2xl font-semibold tracking-[-0.01em] text-transparent sm:text-[1.7rem]">
                    Medya &amp; Dijital Beyin
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-[#7ca6ff] opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white group-hover:opacity-100" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#94acd4] sm:text-[13.5px]">
                  9 Eylül 2024’ten bu yana Zehra Küçük ile NTV Dijital Beyin, 16 Dünya Gazetesi
                  “Gelecekten Haber” köşesi ve @mertcanmustafa yayınları.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* =============================================================== */}
          {/* CARD 4 (Bottom-Right · 6 cols): Ekonomi Diplomasisi & Hikâye    */}
          {/* Centered Gradient Headline over Subtle Architectural Grid       */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6"
          >
            <Link
              to="/hikaye"
              data-cursor="HİKÂYE"
              className="group relative flex h-full min-h-[270px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-white/[0.1] bg-[radial-gradient(ellipse_at_50%_100%,rgba(37,99,235,0.28)_0%,#040c22_58%,#020614_100%)] p-8 text-center shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1 hover:border-[#60a5fa]/45"
            >
              {/* Faint blueprint grid fading out radially */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(124,166,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(124,166,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                  maskImage: 'radial-gradient(ellipse 68% 68% at 50% 48%, black 15%, transparent 82%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 68% 68% at 50% 48%, black 15%, transparent 82%)',
                }}
              />

              {/* Subtle sparkles */}
              <Sparkle className="left-10 top-8 h-2.5 w-2.5 text-[#93c5fd]/60" />
              <Sparkle className="bottom-10 right-12 h-2.5 w-2.5 text-[#60a5fa]/65" />

              {/* Centered Editorial Content */}
              <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7ca6ff]">
                DEİK 2025–2027 · TEPEA · PINARBAŞI
              </span>
              <h3 className="relative z-10 mt-3 bg-gradient-to-r from-white via-[#e0f2fe] to-[#7493c4] bg-clip-text text-3xl font-semibold tracking-[-0.02em] text-transparent sm:text-4xl">
                Diplomasi &amp; Hikâye
              </h3>
              <p className="relative z-10 mt-3 max-w-md text-xs leading-relaxed text-[#94acd4] sm:text-[13.5px]">
                DEİK Türkiye–Portekiz İş Konseyi Başkanlığı, TEPEA kurucu liderliği ve 1981
                Kastamonu Pınarbaşı’ndan altı kıtaya uzanan yolculuk.
              </p>

              <span className="relative z-10 mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/30 bg-[#081a47]/65 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b4ccff] transition group-hover:border-[#93c5fd]/60 group-hover:bg-[#1945b8]/70 group-hover:text-white">
                Hikâyeyi Oku
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom 4 Verified Public Reach Micro-Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
          {PLATFORM_REACH.map((p) => (
            <div
              key={p.name}
              className="rounded-2xl border border-white/[0.08] bg-[#030a1e]/85 px-3.5 py-3.5 backdrop-blur-md transition hover:border-[#60a5fa]/35 sm:px-5 sm:py-4"
            >
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#7ca6ff] sm:text-[11px] sm:tracking-[0.18em]">
                {p.name}
              </p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[#ebf3ff] sm:text-2xl">
                {p.stat}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#9cb2d6] sm:text-xs">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
