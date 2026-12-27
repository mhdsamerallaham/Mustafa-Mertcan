import { motion } from 'motion/react';
import {
  Award,
  Brain,
  Building2,
  Compass,
  Cpu,
  Globe2,
  Landmark,
  Layers,
  Radio,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Tv,
  Waves,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

import { PillarArtwork } from './PillarArtworks';

interface PillarSpec {
  icon: LucideIcon;
  label: string;
}

interface PillarItem {
  num: string;
  title: string;
  desc: string;
  meta: string;
  credit: string;
  specs: PillarSpec[];
}

const PILLARS: readonly PillarItem[] = [
  {
    num: '01',
    title: 'Teknolojiyi Üretmek',
    desc: 'Teknolojiyi satın almak yetmez, üretmek gerekir. Hareketli simülatörden insansı robota, Ar-Ge merkezi (2018) ve DOF TECH vizyonuyla teknolojiyi yerli mühendislikle geliştiriyoruz.',
    meta: 'Odak : DOF Robotics · DOF TECH · Ar-Ge Merkezi',
    credit: '“Çin’den almak yerine biz üretelim”',
    specs: [
      { icon: Cpu, label: 'İnsansı Robot' },
      { icon: Wrench, label: 'Ar-Ge Merkezi' },
      { icon: Layers, label: 'Yerli Yazılım' },
      { icon: Rocket, label: 'Seri Üretim' },
    ],
  },
  {
    num: '02',
    title: 'Akvaryumdan Okyanusa',
    desc: 'Pazar Türkiye’deki yüzde 1 değil, tüm dünyadır. ABD başta olmak üzere 60+ ülkeye ihracat; Marvel Studios, Universal Studios ve Transformers gibi dünya devleriyle küresel iş birlikleri.',
    meta: 'Odak : Küresel İhracat · ABD & 60+ Ülke',
    credit: 'Dünya bir okyanus, Türkiye içindeki akvaryum',
    specs: [
      { icon: Globe2, label: '60+ Ülke' },
      { icon: Waves, label: 'Küresel Pazar' },
      { icon: Compass, label: 'CES & IAAPA' },
      { icon: Award, label: 'Brass Ring' },
    ],
  },
  {
    num: '03',
    title: 'Deneyim Ekonomisi',
    desc: 'Sadece makine ve donanım satmaktan, kendi deneyim mekânlarını işletmeye geçiş. Robotik sistemler, oyun, yazılım ve hikâye anlatıcılığını Neo Planet ve NeoCappadocia çatısında birleştiriyoruz.',
    meta: 'Odak : Neo Planet · NeoCappadocia · İşletmecilik',
    credit: '“People are now buying experiences.”',
    specs: [
      { icon: Sparkles, label: 'Neo Planet' },
      { icon: Layers, label: 'Hikâye & Oyun' },
      { icon: Building2, label: 'Kendi Mekânı' },
      { icon: Rocket, label: 'Duygu Müh.' },
    ],
  },
  {
    num: '04',
    title: 'Yapay Zekâ ile Yan Yana',
    desc: 'Yeni teknolojilerden korkmak yerine uyum içinde yaşamak ve ömür boyu öğrenmek. Her Perşembe 16.30’da NTV Dijital Beyin ekranlarında yapay zekâyı ve dönüşen meslekleri anlatıyor.',
    meta: 'Odak : NTV Dijital Beyin · Dünya Köşeleri',
    credit: 'Korku değil uyum · Bahane değil irade',
    specs: [
      { icon: Brain, label: 'Yapay Zekâ' },
      { icon: Tv, label: 'NTV 16.30' },
      { icon: Radio, label: 'Canlı Yayın' },
      { icon: Sparkles, label: 'Yeni Meslekler' },
    ],
  },
  {
    num: '05',
    title: 'Kurumsallaşma & Diplomasi',
    desc: 'Önce nakit akışı, satış, marka ve kurumsallaşma; ardından Borsa İstanbul Yıldız Pazar (DOFRB) halka arzı. DEİK Türkiye–Portekiz İş Konseyi Başkanlığı ile teknoloji diplomasisi.',
    meta: 'Odak : DOFRB · DEİK Türkiye–Portekiz · TEPEA',
    credit: 'Sermaye piyasaları & uluslararası köprüler',
    specs: [
      { icon: Landmark, label: 'DOFRB · BIST' },
      { icon: TrendingUp, label: '2,025 Mr TL' },
      { icon: Globe2, label: 'DEİK 2025–27' },
      { icon: ShieldCheck, label: 'Kurumsallaşma' },
    ],
  },
];

/**
 * Nothing-style Industrial Blueprint & Glowing Cobalt-Neon Showcase for the 5 Core Pillars.
 * Features cropped oversized index numbers resting on architectural hairlines,
 * crisp 4-icon spec strips, and right-bleeding neon artworks.
 */
export function PrinciplesShowcase() {
  return (
    <section className="surface-navy relative overflow-hidden border-t border-white/[0.08] py-14 text-[#ebf3ff] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Section Intro Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
              Temel İlkeler · WHAT&apos;S NEXT?
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-5xl">
              Bizi Harekete Geçiren{' '}
              <span className="text-[#7ca6ff] underline decoration-[#2557d6] decoration-[3px] underline-offset-8">
                5 Direk
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#a8bddf]">
            Eğitimci-girişimci yaklaşım: korku yerine uyum, bahane yerine irade; önce üretim ve
            katma değer, ardından küresel ölçeklenme.
          </p>
        </div>

        {/* Stacked Nothing-Style Architectural Showcase Bands */}
        <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group relative grid items-center gap-8 py-12 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-16"
            >
              {/* Left Column: Blueprint Grid + Cropped Oversized Number + Copy + 4-Icon Spec Strip */}
              <div className="relative min-w-0 pl-4 sm:pl-8">
                {/* Vertical architectural blueprint guide line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 top-5 w-px bg-gradient-to-b from-white/30 via-white/15 to-transparent sm:top-6"
                />

                {/* Giant Cropped Index Number sitting flush on the horizontal blueprint rule */}
                <div className="relative overflow-hidden border-b border-white/25 pb-0">
                  <span className="block translate-y-[22%] font-sans text-[4.2rem] font-extrabold leading-[0.82] tracking-[-0.04em] text-[#ebf3ff] sm:text-[6.5rem]">
                    {pillar.num}
                  </span>
                </div>

                {/* Editorial Title & Description */}
                <div className="mt-5 max-w-xl">
                  <h3 className="text-2xl font-light tracking-[-0.01em] text-white sm:text-[2.15rem] sm:leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a8bddf] sm:text-[14.5px]">
                    {pillar.desc}
                  </p>
                  <p className="mt-3.5 text-xs font-medium tracking-[0.04em] text-[#7ca6ff]">
                    {pillar.meta}
                  </p>
                </div>

                {/* Bottom Blueprint Spec Row (4 minimalist icons) */}
                <div className="mt-6 border-t border-white/20 pt-5">
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {pillar.specs.map((spec) => {
                      const Icon = spec.icon;
                      return (
                        <div key={spec.label} className="flex flex-col items-start gap-2">
                          <Icon
                            strokeWidth={1.5}
                            className="h-5 w-5 text-[#ebf3ff]/90 transition-colors group-hover:text-[#7ca6ff]"
                          />
                          <span className="text-[11px] leading-tight text-[#9cb2d6]">
                            {spec.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Uniform Centered Sculpture Stage (strictly aligned across all 5 rows) */}
              <div className="flex min-w-0 flex-col items-center justify-center">
                <PillarArtwork num={pillar.num} />
                <p className="mt-3 text-center text-[11px] tracking-[0.06em] text-[#8ba2c7]/70">
                  {pillar.credit}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
