import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

const PARTNER_AVATARS = [
  '/assets/dof-products/04-hurricane.webp',
  '/assets/dof-products/05-flying-theater.webp',
  '/assets/dof-products/06-mission-space.webp?v=2',
  '/assets/dof-products/07-monster-jam.webp',
] as const;

/**
 * Split-Contrast Editorial Founder Showcase ("Yerli Mühendislikten Küresel Markaya")
 * Left: Luminous electric-cobalt studio panel with giant "ÜRET" display typography & CTA
 * Center: Transparent neon rim-lit Mustafa Mertcan cutout straddling the split seam
 * Right: Crisp cool-ice editorial bio sheet & bottom-right verified quote card
 */
export function DofFounderShowcase() {
  return (
    <section className="surface-navy relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Giant Subtle Watermark Header behind top of frame (echoing reference "PORTFOLIO") */}
        <div
          aria-hidden="true"
          className="pointer-events-none -mb-5 select-none text-center sm:-mb-8 lg:-mb-11"
        >
          <span className="font-poster text-[15vw] uppercase leading-none tracking-[0.06em] text-[#7ca6ff]/[0.08] sm:text-[11vw] lg:text-[9.5rem]">
            KURUCU VİZYON
          </span>
        </div>

        {/* ================================================================= */}
        {/* MAIN SPLIT EDITORIAL FRAME                                        */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#60a5fa]/30 bg-[#061847] shadow-[0_32px_90px_rgba(1,5,18,0.92)] lg:min-h-[580px]"
        >
          <div className="grid lg:grid-cols-2">
            {/* ============================================================= */}
            {/* LEFT HALF: LUMINOUS ELECTRIC-COBALT STUDIO PANEL              */}
            {/* ============================================================= */}
            <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_78%_48%,#3b82f6_0%,#1644b8_42%,#061847_82%,#030c24_100%)] p-5 text-white sm:min-h-[450px] sm:p-10 lg:min-h-[580px] lg:p-12">
              {/* Subtle organic light sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#38bdf8]/35 blur-[70px]"
              />

              {/* Top-left monogram */}
              <div className="relative z-10 flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#dbeafe] sm:text-xs">
                <span className="inline-block h-2 w-2 rounded-full bg-[#e0f2fe] shadow-[0_0_10px_#38bdf8]" />
                <span>DOF · MERTCAN</span>
              </div>

              {/* Giant Condensed "ÜRET" Display Word + Subtitle + Pill CTA */}
              <div className="relative z-10 my-6 max-w-[58%] sm:my-8 sm:max-w-[300px]">
                <h2 className="font-poster text-[3.8rem] uppercase leading-[0.86] tracking-[0.02em] text-white drop-shadow-[0_12px_28px_rgba(2,8,24,0.45)] sm:text-[7.2rem] lg:text-[8rem]">
                  ÜRET
                </h2>
                <p className="mt-3 text-[11.5px] leading-relaxed text-[#dbeafe]/90 sm:mt-4 sm:text-sm">
                  Yerli mühendislikten küresel markaya.
                  <br />
                  Teknolojiyi satın alan değil, üreten vizyon.
                </p>

                <div className="mt-5 sm:mt-6">
                  <Magnetic strength={0.22}>
                    <a
                      href="https://www.dofrobotics.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="KEŞFET"
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#040e28] shadow-[0_12px_30px_rgba(2,8,24,0.45)] transition hover:scale-[1.03] hover:bg-[#e0f2fe] active:scale-95 sm:px-5 sm:py-2.5 sm:text-[11px]"
                    >
                      <span>DOF Robotics</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#1d4ed8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                </div>
              </div>

              {/* Bottom Overlapping Product/Partner Circles + Trust Line */}
              <div className="relative z-10 max-w-[60%] sm:max-w-none">
                <div className="flex items-center">
                  <div className="flex -space-x-2.5">
                    {PARTNER_AVATARS.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`DOF Robotics ürün ${i + 1}`}
                        loading="lazy"
                        className="h-8 w-8 rounded-full border-2 border-[#1644b8] object-cover shadow-md sm:h-9 sm:w-9"
                      />
                    ))}
                  </div>
                  <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1644b8] bg-[#040e28] font-mono text-[9.5px] font-semibold text-[#93c5fd] sm:h-9 sm:w-9 sm:text-[10px]">
                    60+
                  </span>
                </div>
                <p className="mt-2 max-w-[210px] text-[10.5px] leading-snug text-[#c7dcff] sm:mt-2.5 sm:max-w-[230px] sm:text-[11px]">
                  Marvel, Universal, Transformers &amp; 60+ ülkede küresel iş birlikleri.
                </p>
              </div>

              {/* Mobile Portrait Cutout (cleanly scaled right without overlapping text) */}
              <img
                src="/assets/mustafa-founder-cutout.png?v=3"
                alt="Mustafa Mertcan — DOF Robotics Kurucusu"
                loading="lazy"
                className="pointer-events-none absolute -right-8 bottom-0 z-10 h-[250px] w-auto object-contain opacity-95 drop-shadow-[0_14px_30px_rgba(2,8,24,0.75)] sm:right-0 sm:h-[360px] lg:hidden"
              />
            </div>

            {/* ============================================================= */}
            {/* RIGHT HALF: COOL ICE-SLATE EDITORIAL BIO SHEET                */}
            {/* ============================================================= */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#eef4fc] via-[#e2ecfa] to-[#d6e4f7] p-7 text-[#040e28] sm:p-10 lg:min-h-[580px] lg:pl-40 lg:pr-11 lg:py-10">
              {/* Top Minimal Metadata Strip (echoing top nav links in reference) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#040e28]/10 pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#284273]">
                <span>YEŞİLKÖY · İSTANBUL</span>
                <span>DOFRB · YILDIZ PAZAR</span>
              </div>

              {/* Main Editorial Copy (cleanly offset right of the straddling portrait on lg) */}
              <div className="my-8 space-y-3.5">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1d4ed8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                  KURUCU &amp; YÖNETİM KURULU BAŞKANI
                </p>
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#030b1f] sm:text-3xl">
                  Yerli Mühendislikten Küresel Markaya
                </h3>
                <p className="text-xs leading-relaxed text-[#253b63] sm:text-[13.5px]">
                  Mustafa Mertcan, Yeşilköy’deki İstanbul İhtisas Serbest Bölgesi merkezli DOF
                  Robotics’in kurucusu ve yönetim kurulu başkanıdır (CEO görevi Bakıt
                  Baydaliev’dedir). Şirket hareketli simülatör, robotik atraksiyon, sürükleyici
                  eğlence ve eğitim teknolojileri üretiyor; halka arz sonrası çizgide kendi
                  mekânlarını işletmeye ve insansı / hizmet robotlarına odaklanıyor.
                </p>
              </div>

              {/* Bottom-Right Frosted Quote Card (echoing reference quote card) */}
              <div className="rounded-2xl border border-[#1d4ed8]/15 bg-white/80 p-5 shadow-[0_14px_34px_rgba(6,24,71,0.08)] backdrop-blur-md">
                <span className="font-display text-3xl leading-none text-[#2563eb]">“</span>
                <p className="-mt-1 text-xs font-medium leading-relaxed text-[#0b1c40] sm:text-[13px]">
                  Çin’den almak yerine biz üretelim, teknoloji bize ait olsun istiyoruz.
                </p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#040e28]/10 pt-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#040e28]">
                      MUSTAFA MERTCAN
                    </p>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#466294]">
                      EKONOMİM PANELİ · 6 EKİM 2026
                    </p>
                  </div>
                  <img
                    src="/assets/mustafa-founder-cutout.png?v=3"
                    alt="Mustafa Mertcan"
                    loading="lazy"
                    className="h-10 w-10 rounded-full border border-[#2563eb]/30 bg-[#061847] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* CENTER STRADDLING NEON RIM-LIT PORTRAIT CUTOUT (Desktop lg+)    */}
          {/* =============================================================== */}
          <img
            src="/assets/mustafa-founder-cutout.png?v=3"
            alt="Mustafa Mertcan — DOF Robotics Kurucusu ve Yönetim Kurulu Başkanı"
            loading="lazy"
            className="pointer-events-none absolute bottom-0 left-[46%] z-20 hidden h-[525px] w-auto -translate-x-1/2 object-contain drop-shadow-[0_24px_45px_rgba(2,8,24,0.65)] lg:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
