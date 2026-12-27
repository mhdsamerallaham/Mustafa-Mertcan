import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Award, Mic, Play, Radio, X } from 'lucide-react';
import { TUNNEL_CARDS } from '../data/pressScreens';
import { Magnetic, Reveal } from './MotionPrimitives';

/**
 * Editorial Triptych + Interactive Video Lightbox + Split Telemetry Showcase.
 */
export function FeaturedMediaSection() {
  const [cardLeft, cardCenter, cardRight] = TUNNEL_CARDS.slice(0, 3);
  const morePress = TUNNEL_CARDS.slice(3, 6);
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string;
    title: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  return (
    <section className="surface-navy relative overflow-hidden border-t border-white/[0.08] py-14 text-[#ebf3ff] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Top micro-header row echoing editorial reference */}
        <div className="mb-8 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7ca6ff]/70 sm:mb-10 sm:text-[10px] sm:tracking-[0.22em]">
          <span>BASIN &amp; YOUTUBE SEÇKİSİ</span>
          <span>2022–2026 ARŞİV</span>
        </div>

        {/* Centered Two-Tone Editorial Headline */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-medium leading-[1.15] tracking-[-0.025em] sm:text-5xl">
            <span className="block text-[#7c94bd]">Basında ve ekranda.</span>
            <span className="mt-1 block font-semibold text-[#f0f6ff]">
              Öne Çıkan Yayınlar.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#94acd4] sm:text-sm">
            Forbes Türkiye’den CNBC-e’ye, NTV Dijital Beyin’den Dünya Gazetesi köşe yazılarına
            seçilmiş röportaj ve yayınlar.
          </p>
        </Reveal>

        {/* ================================================================= */}
        {/* 3-CARD EDITORIAL TRIPTYCH (Raised Center Hero Glass Poster)       */}
        {/* ================================================================= */}
        <div className="relative mt-14 grid items-center gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
          {/* Subtle architectural horizontal guide lines behind cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent md:block"
          />

          {/* LEFT POSTER CARD (01 / FORBES) */}
          {cardLeft && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <a
                href={cardLeft.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OKU"
                className="group relative flex h-[360px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#60a5fa]/30 bg-[#051233] p-5 shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1.5 hover:border-[#93c5fd]/60 sm:h-[410px] sm:rounded-[26px] sm:p-6"
              >
                {/* Atmospheric Portrait Layer — Borsa İstanbul IPO Gong */}
                <img
                  src="/assets/media/featured-01-bist.jpg"
                  alt={cardLeft.headline}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_18%] brightness-90 contrast-105 transition duration-700 group-hover:scale-105 group-hover:brightness-100"
                />
                {/* Clean Cinema Vignette keeping photo natural & text crisp */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020818]/65 via-transparent to-[#020818]/95" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020818] via-[#020818]/35 to-transparent" />

                {/* Top Floating Mini Sparkline HUD (matching reference Card 1) */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="rounded-xl border border-white/15 bg-[#040e28]/65 px-3 py-2 backdrop-blur-md">
                    <svg viewBox="0 0 74 22" className="h-5 w-16 overflow-visible">
                      <path
                        d="M 2 18 Q 16 14 26 15 T 50 7 T 72 3"
                        fill="none"
                        stroke="#e0f2fe"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <circle cx="72" cy="3" r="2.2" fill="#93c5fd" />
                    </svg>
                    <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-[#bae6fd]">
                      DOFRB · 45 TL
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-[#040e28]/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#dbeafe] backdrop-blur-md">
                    {cardLeft.date}
                  </span>
                </div>

                {/* Centered Focal Stat Overlay */}
                <div className="relative z-10 my-auto text-center">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#bae6fd]/85">
                    {cardLeft.publication}
                  </p>
                  <p className="mt-1.5 text-xl font-medium tracking-[-0.01em] text-white drop-shadow-[0_4px_18px_rgba(2,8,24,0.85)]">
                    2,025 Mr TL
                  </p>
                </div>

                {/* Bottom Editorial Copy */}
                <div className="relative z-10">
                  <h3 className="text-base font-semibold leading-snug text-white group-hover:text-[#e0f2fe]">
                    {cardLeft.headline}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#b4c8e8]">
                    {cardLeft.subline}
                  </p>
                </div>
              </a>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7ca6ff]/70">
                <span>01 / BASIN</span>
                <span>FORBES TR</span>
              </div>
            </motion.div>
          )}

          {/* CENTER TALL HERO POSTER CARD (02 / YOUTUBE SPOTLIGHT — Opens In-Page Lightbox) */}
          {cardCenter && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col md:-my-4"
            >
              <button
                type="button"
                data-cursor="İZLE"
                onClick={() => {
                  if (cardCenter.youtubeId) {
                    setActiveVideo({
                      youtubeId: cardCenter.youtubeId,
                      title: cardCenter.headline,
                      url: cardCenter.url,
                    });
                  } else {
                    window.open(cardCenter.url, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="group relative flex h-[415px] w-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#93c5fd]/45 bg-[#061845] p-5 text-left shadow-[0_32px_80px_rgba(1,6,22,0.92),0_0_42px_rgba(37,99,235,0.28)] transition duration-500 hover:-translate-y-2 hover:border-[#dbeafe]/75 sm:h-[465px] sm:rounded-[30px] sm:p-7"
              >
                {/* Atmospheric Center Portrait — Broadcast Studio Interview */}
                <img
                  src="/assets/media/featured-02-studio.jpg"
                  alt={cardCenter.headline}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_20%] brightness-90 contrast-105 transition duration-700 group-hover:scale-105 group-hover:brightness-100"
                />
                {/* Luminous Ice-Cobalt Glass Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040e28]/75 via-[#040e28]/20 to-[#020818]/95" />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(147,197,253,0.28)]" />

                {/* Top Editorial Title (matching reference "Rate that rises with you") */}
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#93c5fd]/40 bg-[#040d24]/70 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#e0f2fe] backdrop-blur-md">
                    <Play className="h-2.5 w-2.5 fill-current text-[#60a5fa]" />
                    {cardCenter.publication}
                  </span>
                  <h3 className="mt-3 text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-[1.65rem]">
                    Üreticiden Deneyim Ekonomisine
                  </h3>
                </div>

                {/* Mid-card 3-Line Frosted Telemetry List (matching reference Center Card) */}
                <div className="relative z-10 mt-auto mb-5 space-y-2 rounded-2xl border border-white/[0.12] bg-[#040e28]/65 p-3.5 text-[11px] backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-1.5">
                    <span className="font-mono text-[9px] text-[#7ca6ff]">01</span>
                    <span className="flex-1 truncate text-[#ebf3ff]">
                      Neo Planet &amp; NeoCappadocia vizyonu
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-1.5">
                    <span className="font-mono text-[9px] text-[#7ca6ff]">02</span>
                    <span className="flex-1 truncate text-[#c7d9f7]">
                      “People are now buying experiences.”
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] text-[#7ca6ff]">03</span>
                    <span className="flex-1 truncate text-[#a8bddf]">
                      Özel Röportaj · {cardCenter.date}
                    </span>
                  </div>
                </div>

                {/* Bottom Row + Circular Frosted Arrow Button */}
                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">Yayını İzle</p>
                    <p className="mt-0.5 text-[11px] text-[#9eb6dc]">
                      YouTube · {cardCenter.duration ?? '42:18'}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#ebf3ff] group-hover:text-[#040d24]">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </div>
              </button>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#93c5fd]">
                <span>02 / ÖNE ÇIKAN</span>
                <span>YOUTUBE</span>
              </div>
            </motion.div>
          )}

          {/* RIGHT POSTER CARD (03 / CNBC-e) */}
          {cardRight && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <a
                href={cardRight.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OKU"
                className="group relative flex h-[360px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#60a5fa]/30 bg-[#051233] p-5 shadow-[0_24px_60px_rgba(1,5,18,0.85)] transition duration-500 hover:-translate-y-1.5 hover:border-[#93c5fd]/60 sm:h-[410px] sm:rounded-[26px] sm:p-6"
              >
                {/* Atmospheric Portrait Layer — DOF Humanoid Robot Factory */}
                <img
                  src="/assets/media/featured-03-humanoid.jpg"
                  alt={cardRight.headline}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_26%] brightness-90 contrast-105 transition duration-700 group-hover:scale-105 group-hover:brightness-100"
                />
                {/* Clean Cinema Vignette keeping humanoid robot & portrait crisp */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020818]/70 via-transparent to-[#020818]/95" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020818] via-[#020818]/35 to-transparent" />

                {/* Top Editorial Headline (matching reference Card 3) */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#bae6fd]">
                      {cardRight.publication}
                    </p>
                    <p className="mt-1 text-xl font-medium leading-tight text-white">
                      İnsansı Robotlar
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-[#040e28]/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#dbeafe] backdrop-blur-md">
                    {cardRight.date}
                  </span>
                </div>

                {/* Mid-card Precision Callout Dots (matching reference Card 3) */}
                <div className="relative z-10 my-auto flex items-center justify-between px-2 font-mono text-[9px] tracking-[0.16em] text-[#bae6fd]/85">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#60a5fa]" />
                    SERİ ÜRETİM
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]" />
                    DOF TECH
                  </span>
                </div>

                {/* Bottom Editorial Copy */}
                <div className="relative z-10">
                  <h3 className="text-base font-semibold leading-snug text-white group-hover:text-[#e0f2fe]">
                    {cardRight.headline}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#b4c8e8]">
                    {cardRight.subline}
                  </p>
                </div>
              </a>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7ca6ff]/70">
                <span>03 / VİZYON</span>
                <span>CNBC-E</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Secondary 3 Press Links Strip (keeps all 6 featured publications accessible) */}
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {morePress.map((card) => (
            <a
              key={card.id}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#040e28]/80 px-4 py-3.5 transition hover:border-[#60a5fa]/45 hover:bg-[#081a47]"
            >
              <div className="min-w-0">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7ca6ff]">
                  {card.publication} · {card.date}
                </p>
                <p className="mt-1 truncate text-xs font-medium text-[#ebf3ff] group-hover:text-white">
                  {card.headline}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7ca6ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          ))}
        </div>

        {/* ================================================================= */}
        {/* BOTTOM SPLIT PANEL: Konuşmalar & Sahneler + Glass Telemetry Gauge */}
        {/* Echoes the split backlit portrait + semicircular dial card below  */}
        {/* ================================================================= */}
        <Reveal delay={0.1} className="mt-12">
          <div className="grid overflow-hidden rounded-[30px] border border-[#60a5fa]/25 bg-[#030a1e] shadow-[0_28px_72px_rgba(1,5,18,0.9)] lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left Half: Halo-Lit Stage Portrait & Conference List */}
            <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden p-5 sm:min-h-[320px] sm:p-10">
              {/* Backlit stage image + cobalt radial halo rings */}
              <img
                src="/assets/images/mustafa-05.webp"
                alt="Mustafa Mertcan sahne konuşması"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-45 brightness-75 contrast-125 saturate-[0.65]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border-[18px] border-[#60a5fa]/20 blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020818] via-[#040f2c]/85 to-[#061847]/55"
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#93c5fd]">
                  <Mic className="h-3.5 w-3.5 text-[#60a5fa]" />
                  KONUŞMALAR &amp; SAHNELER
                </span>
                <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-3xl">
                  <span className="block text-[#9eb6dc]">Sahnede ve canlı yayında.</span>
                  <span className="mt-0.5 block font-semibold text-white">
                    Geleceği anlatan konuşmalar.
                  </span>
                </h3>
              </div>

              <p className="relative z-10 mt-6 max-w-lg text-xs leading-relaxed text-[#b4c8e8] sm:text-sm">
                Dr. Soner Gökten YouTube · Swipeline Live · Bloomberg HT Varlık Yönetimi ·
                Ekotürk Gün Ortası · NTV Pasaport · IEEE IZU · Halkbank Gençiz (Volkswagen Arena) ·
                BTÜ Konuşmaları
              </p>
            </div>

            {/* Right Half: Frosted Cobalt Glass Semicircular Media Gauge Card */}
            <div className="relative flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_0%,#0e286b_0%,#05102b_65%,#020716_100%)] p-5 sm:p-10">
              <div className="w-full max-w-[320px] rounded-[22px] border border-[#93c5fd]/25 bg-[#08163a]/75 p-5 shadow-[0_20px_50px_rgba(1,5,18,0.75),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl sm:rounded-[24px] sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#93c5fd]">
                    <Radio className="h-3 w-3 text-[#60a5fa]" />
                    NTV DİJİTAL BEYİN
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#dbeafe]">
                    PERŞEMBE 16.30
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <p className="text-3xl font-semibold tabular-nums tracking-[-0.03em] text-white">
                      118 B<span className="text-base font-normal text-[#7ca6ff]">+</span>
                    </p>
                    <p className="text-[11px] text-[#94acd4]">Instagram &amp; medya erişimi</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs font-semibold text-[#bae6fd]">16 Köşe</p>
                    <p className="text-[10px] text-[#8ba2c7]">Dünya Gazetesi</p>
                  </div>
                </div>

                {/* Semicircular Precision Arc Gauge (echoing reference dial) */}
                <div className="relative mt-5 flex flex-col items-center">
                  <svg viewBox="0 0 220 118" className="h-[108px] w-full overflow-visible">
                    <defs>
                      <linearGradient id="gaugeArc" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="65%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#e0f2fe" />
                      </linearGradient>
                    </defs>
                    {/* Track */}
                    <path
                      d="M 22 104 A 88 88 0 0 1 198 104"
                      fill="none"
                      stroke="rgba(147,197,253,0.16)"
                      strokeWidth="3"
                      strokeDasharray="3 6"
                      strokeLinecap="round"
                    />
                    {/* Active Illuminated Progress Arc */}
                    <path
                      d="M 22 104 A 88 88 0 0 1 174 44"
                      fill="none"
                      stroke="url(#gaugeArc)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {/* Glowing Indicator Dot */}
                    <circle
                      cx="174"
                      cy="44"
                      r="5"
                      fill="#e0f2fe"
                      stroke="#2563eb"
                      strokeWidth="2.5"
                    />
                    <text
                      x="110"
                      y="82"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="20"
                      fontWeight="600"
                      fontFamily="sans-serif"
                    >
                      24+
                    </text>
                    <text
                      x="110"
                      y="98"
                      textAnchor="middle"
                      fill="#8fb0e3"
                      fontSize="9.5"
                      fontFamily="monospace"
                      letterSpacing="0.16em"
                    >
                      SEÇKİN YAYIN
                    </text>
                  </svg>
                </div>

                {/* Two Tactile Magnetic Action Pills */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <Magnetic strength={0.2} className="w-full">
                    <Link
                      to="/medya"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ebf3ff] px-3 py-2 text-[11px] font-semibold text-[#040d24] transition hover:bg-white active:scale-95"
                    >
                      Tüm Arşiv
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </Magnetic>
                  <Magnetic strength={0.2} className="w-full">
                    <Link
                      to="/iletisim"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#60a5fa]/40 bg-[#0b2159]/80 px-3 py-2 text-[11px] font-semibold text-[#dbeafe] transition hover:bg-[#1945b8] hover:text-white active:scale-95"
                    >
                      <Award className="h-3.5 w-3.5 text-[#7ca6ff]" />
                      İletişim
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* =================================================================== */}
      {/* IN-PAGE CINEMA YOUTUBE LIGHTBOX MODAL                               */}
      {/* =================================================================== */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#010512]/85 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-[26px] border border-[#60a5fa]/35 bg-[#040d24] shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
                <p className="truncate text-xs font-medium text-[#ebf3ff] sm:text-sm">
                  {activeVideo.title}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#93c5fd] transition hover:border-[#60a5fa] hover:text-white"
                  >
                    YouTube <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Kapat"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-[#dbeafe] transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
