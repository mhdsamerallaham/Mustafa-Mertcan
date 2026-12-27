import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

const EDITORIAL_PILLARS = [
  {
    index: 'I',
    title: 'Misyonumuz',
    desc: 'Beklentileri aşan ve sürükleyici misafir deneyimlerinde yeni standartlar belirleyen, yüksek kaliteli, teknoloji odaklı eğlence atraksiyonları tasarlamak ve hayata geçirmek.',
  },
  {
    index: 'II',
    title: 'Vizyonumuz',
    desc: 'Eğlence atraksiyonları sektöründe inovasyon ve mükemmelliğin küresel ölçütü olarak tanınmak; iş ortaklarının güvendiği, misafirlerin aradığı ve yatırımcıların değer verdiği bir marka olmak.',
  },
  {
    index: 'III',
    title: 'Güvenlik ve Kalite',
    desc: 'Her simülatör ve dark ride, dünyanın en sıkı uluslararası güvenlik ve kalite standartlarını karşılayacak şekilde tasarlanır; güven ve operasyonel mükemmellik temelimizdir.',
  },
  {
    index: 'IV',
    title: 'Uzman Ekip',
    desc: 'Mühendisler, yaratıcılar ve teknik uzmanlardan oluşan çok disiplinli ekibimizle farklı pazarlarda ölçeklenebilir, geleceğe hazır eğlence projeleri teslim ediyoruz.',
  },
] as const;

/**
 * Cinema-Poster Editorial "Biz Kimiz" Showcase for /dof-robotics.
 * Zero rounded AI-template cards or glowing pills: uses feathered full-bleed
 * photography, symmetrical margin credits, Bodoni display typography, and
 * whisper-thin architectural hairlines.
 */
export function DofAboutHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#020818] text-[#ebf3ff]">
      {/* =================================================================== */}
      {/* CINEMA POSTER STAGE (Feathered Team Photo + Symmetrical Credits)    */}
      {/* =================================================================== */}
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        {/* Centered Feathered Photography Backdrop melting seamlessly into #020818 */}
        <div className="relative mx-auto max-w-4xl">
          <div
            className="relative mx-auto aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 76% 74% at 50% 42%, black 28%, rgba(0,0,0,0.65) 56%, transparent 94%)',
              maskImage:
                'radial-gradient(ellipse 76% 74% at 50% 42%, black 28%, rgba(0,0,0,0.65) 56%, transparent 94%)',
            }}
          >
            <img
              src="/assets/dof-products/about-hero-team.jpg"
              alt="DOF Robotics Ekibi — Biz Kimiz"
              loading="lazy"
              className="h-full w-full object-cover object-center brightness-90 contrast-110 saturate-[0.88]"
            />
            {/* Deep midnight bottom dissolve so centered serif title pops effortlessly */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020818] via-[#020818]/30 to-[#020818]/40" />
          </div>

          {/* Left Margin Poster Credits (Desktop) */}
          <div className="pointer-events-none absolute left-0 top-[22%] hidden space-y-12 text-left lg:block">
            <div>
              <p className="font-display text-xs italic tracking-[0.06em] text-[#8ba2c7]">
                Yolculuk
              </p>
              <p className="mt-1 font-display text-lg font-semibold tracking-[0.08em] text-[#ebf3ff]">
                2006 — 2026
              </p>
            </div>
            <div>
              <p className="font-display text-xs italic tracking-[0.06em] text-[#8ba2c7]">
                Kurucu &amp; Başkan
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-tight tracking-[0.08em] text-[#ebf3ff]">
                MUSTAFA
                <br />
                MERTCAN
              </p>
            </div>
          </div>

          {/* Right Margin Poster Credits (Desktop) */}
          <div className="pointer-events-none absolute right-0 top-[22%] hidden space-y-12 text-right lg:block">
            <div>
              <p className="font-display text-xs italic tracking-[0.06em] text-[#8ba2c7]">
                Küresel Ölçek
              </p>
              <p className="mt-1 font-display text-lg font-semibold tracking-[0.08em] text-[#ebf3ff]">
                60+ ÜLKE
              </p>
            </div>
            <div>
              <p className="font-display text-xs italic tracking-[0.06em] text-[#8ba2c7]">
                Başarı &amp; Ödül
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-tight tracking-[0.08em] text-[#ebf3ff]">
                50+ ÖDÜL
                <br />
                IAAPA
              </p>
            </div>
          </div>
        </div>

        {/* Lower Framed Poster Typography & Hairline Architectural Border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mt-10 border-x border-b border-white/[0.12] px-4 pb-8 pt-2 text-center sm:-mt-24 sm:px-12 sm:pb-12"
        >
          {/* Monumental Centered Serif Poster Title */}
          <h2 className="font-display text-3xl font-normal uppercase leading-[0.98] tracking-[0.06em] text-white drop-shadow-[0_10px_32px_rgba(2,8,24,0.95)] sm:text-6xl lg:text-[4.6rem]">
            BİZ KİMİZ
            <span className="mt-1 block text-xl font-normal tracking-[0.2em] text-[#93c5fd] sm:text-3xl sm:tracking-[0.22em]">
              DOF ROBOTICS
            </span>
          </h2>

          {/* Editorial Synopsis */}
          <p className="mx-auto mt-6 max-w-xl text-xs leading-relaxed text-[#9cb2d6] sm:text-sm">
            CES Las Vegas’tan IAAPA Brass Ring’e; alışılmışın dışına çıkan mühendisliğimiz,
            uluslararası güvenlik standartlarımız ve çok disiplinli ekibimizle hayal gücünü
            etkileşimli gerçekliğe dönüştürüyoruz.
          </p>

          {/* Mobile Compact Credits Row (visible below lg) */}
          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-4 text-center lg:hidden">
            <div>
              <p className="font-display text-[11px] italic text-[#8ba2c7]">Kurucu &amp; Başkan</p>
              <p className="mt-0.5 font-display text-sm font-semibold tracking-[0.06em] text-white">
                MUSTAFA MERTCAN
              </p>
            </div>
            <div>
              <p className="font-display text-[11px] italic text-[#8ba2c7]">Küresel Ölçek</p>
              <p className="mt-0.5 font-display text-sm font-semibold tracking-[0.06em] text-white">
                60+ ÜLKE · 50+ ÖDÜL
              </p>
            </div>
          </div>

          {/* Bottom 3-Zone Cinema Footer Row inside Hairline Frame */}
          <div className="mt-10 flex flex-col items-center justify-between gap-6 sm:flex-row">
            {/* Left Credit */}
            <div className="text-center sm:text-left">
              <p className="font-display text-[11px] italic text-[#7e95bd]">Borsa İstanbul</p>
              <p className="mt-0.5 font-display text-xs font-semibold tracking-[0.14em] text-[#ebf3ff]">
                DOFRB · YILDIZ PAZAR
              </p>
            </div>

            {/* Center Minimalist Cinema Actions (Ornamental rule CTA + Play dot) */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Magnetic strength={0.2}>
                <a
                  href="https://www.dofrobotics.com/tr/about-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="KEŞFET"
                  className="group relative inline-flex items-center gap-1.5 px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:text-[#93c5fd] active:scale-95"
                >
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent transition group-hover:via-[#7ca6ff]" />
                  <span>DOF HAKKIMIZDA</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7ca6ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent transition group-hover:via-[#7ca6ff]" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href="https://www.youtube.com/channel/UCnNTz_sgYHzSObQjReEo4cQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="İZLE"
                  className="group inline-flex items-center gap-2.5 text-left text-[11px] uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:text-white active:scale-95"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#7ca6ff]/60 text-[#7ca6ff] transition group-hover:border-white group-hover:bg-white group-hover:text-[#020818]">
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-semibold">TANITIM FİLMİ</span>
                    <span className="block text-[9.5px] tracking-[0.18em] text-[#8ba2c7]">
                      2 DK · İZLE
                    </span>
                  </span>
                </a>
              </Magnetic>
            </div>

            {/* Right Credit */}
            <div className="text-center sm:text-right">
              <p className="font-display text-[11px] italic text-[#7e95bd]">Uluslararası Ödül</p>
              <p className="mt-0.5 font-display text-xs font-semibold tracking-[0.14em] text-[#ebf3ff]">
                IAAPA BRASS RING
              </p>
            </div>
          </div>
        </motion.div>

        {/* ================================================================= */}
        {/* PURE TYPOGRAPHIC 4-COLUMN EDITORIAL MANIFESTO (No generic boxes!) */}
        {/* ================================================================= */}
        <div className="mt-16 grid divide-y divide-white/[0.08] border-y border-white/[0.08] md:grid-cols-4 md:divide-x md:divide-y-0">
          {EDITORIAL_PILLARS.map((item) => (
            <div key={item.title} className="py-7 md:px-6 md:py-8 first:md:pl-0 last:md:pr-0">
              <span className="font-display text-xs italic tracking-[0.18em] text-[#7ca6ff]">
                {item.index}
              </span>
              <h3 className="mt-2 font-display text-xl font-normal text-white">{item.title}</h3>
              <p className="mt-3 text-xs leading-relaxed text-[#94acd4]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
