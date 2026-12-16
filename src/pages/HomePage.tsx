import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ZoetropeTunnelHero } from '../scene/ZoetropeTunnelHero';
import { AgentBuild } from '../components/agent-build/AgentBuild';
import { PROFILE_META } from '../data/screens';
import { TUNNEL_CARDS } from '../data/pressScreens';

const PAGE_INDEX = [
  {
    num: '01',
    to: '/dof-robotics',
    title: 'DOF Robotics & İnsansı Robot',
    desc: 'Simülatörden insansı robota, IAAPA Brass Ring ödülleri, DOFRB halka arzı (3–5 Eylül 2025), Neo Planet ve DOF TECH.',
  },
  {
    num: '02',
    to: '/medya',
    title: 'Medya, NTV Dijital Beyin & Yazılar',
    desc: 'Zehra Küçük ile NTV Dijital Beyin, YouTube yayınları, 16 Dünya Gazetesi köşe yazısı ve basın arşivi.',
  },
  {
    num: '03',
    to: '/hikaye',
    title: 'Diplomasi & Kişisel Hikâye',
    desc: 'DEİK Türkiye–Portekiz İş Konseyi Başkanlığı (2025–2027), TEPEA, konuşmalar ve Pınarbaşı’ndan dünyaya.',
  },
  {
    num: '04',
    to: '/iletisim',
    title: 'İletişim & Ziyaretçi Defteri',
    desc: 'Resmî kanallar, Yeşilköy merkez bilgileri ve Neon Serverless Postgres destekli ziyaretçi defteri.',
  },
];

export function HomePage() {
  const featuredPress = TUNNEL_CARDS.slice(0, 6);

  return (
    <div className="bg-[#050404] text-[#f2ede4]">
      {/* Opening Top Section ONLY: 72-screen top-down Zoetrope Tunnel + Animated Mustafa 3D Avatar */}
      <ZoetropeTunnelHero />

      {/* Editorial Overview below the tunnel — Refero / Emil Kowalski hairline discipline */}
      <AgentBuild id="home-editorial-overview">
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#7bb4ea]">
              {PROFILE_META.sloganPrimary}
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              Duyguların Mühendisliği
            </h2>
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed text-[#f2ede4]/75">
            <p>
              Mustafa Mertcan, DOF Robotics’in kurucusu ve yönetim kurulu başkanıdır (şirketin CEO
              görevi Bakıt Baydaliev’dedir). Hareketli simülatörler ve robotik atraksiyonlarla
              başlayan yolculuk; 3–5 Eylül 2025’te Borsa İstanbul Yıldız Pazar (DOFRB) halka arzı,
              Neo Planet / NeoCappadocia deneyim mekânları ve DOF TECH insansı robot fabrikası
              planıyla sürüyor.
            </p>
            <p>
              Aynı zamanda 9 Eylül 2024’ten bu yana NTV Dijital Beyin programında yapay zekâyı
              anlatıyor, DEİK Türkiye–Portekiz İş Konseyi Başkanlığı görevini yürütüyor ve Dünya
              Gazetesi’ndeki “Gelecekten Haber” köşesiyle iş dünyasına yönelik analizler paylaşıyor.
            </p>
          </div>
        </div>

        {/* Verified Core Facts Strip (no conflicting numbers) */}
        <div className="mt-16 grid grid-cols-2 border-y border-white/[0.08] sm:grid-cols-4">
          {[
            { label: 'Borsa İstanbul', value: 'DOFRB · 45 TL' },
            { label: 'Halka Açıklık', value: '%29,03' },
            { label: 'IAAPA Brass Ring', value: '2016 & 2022' },
            { label: 'DEİK Dönemi', value: '2025–2027' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`py-7 ${i % 2 === 1 ? 'pl-6 sm:pl-8' : 'pr-6'} ${
                i > 0 ? 'sm:border-l sm:border-white/[0.08] sm:pl-8' : ''
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/45">
                {stat.label}
              </p>
              <p className="font-display mt-2 text-2xl tabular-nums text-[#f2ede4] sm:text-3xl">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>
      </AgentBuild>

      {/* 4 Pages Directory */}
      <AgentBuild id="home-pages-directory">
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">Bölümler</p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">Keşfedin</h2>
          </div>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {PAGE_INDEX.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group grid items-baseline gap-4 py-8 transition-colors duration-200 hover:bg-white/[0.02] sm:grid-cols-[72px_1fr_1.2fr_36px] sm:px-4"
            >
              <span className="text-xs tabular-nums text-[#f2ede4]/40">{item.num}</span>
              <h3 className="font-display text-2xl text-[#f2ede4] transition-transform duration-300 group-hover:translate-x-1">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#f2ede4]/60">{item.desc}</p>
              <ArrowUpRight className="h-5 w-5 justify-self-end text-[#f2ede4]/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f2ede4]" />
            </Link>
          ))}
        </div>
      </section>
      </AgentBuild>

      {/* Selected Press & YouTube Strip */}
      <AgentBuild id="home-featured-press">
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-24 sm:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">
              Basın &amp; YouTube Seçkisi
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">Öne Çıkan Yayınlar</h2>
          </div>
          <Link
            to="/medya"
            className="text-xs uppercase tracking-[0.2em] text-[#7bb4ea] transition hover:text-[#f2ede4]"
          >
            Tüm Arşiv →
          </Link>
        </div>

        <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {featuredPress.map((card) => (
            <a
              key={card.id}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-[#050404] p-7 transition-colors duration-200 hover:bg-[#0a0d12]"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#f2ede4]/45">
                  <span>{card.publication}</span>
                  <span>{card.date}</span>
                </div>
                <h3 className="font-display mt-4 text-xl leading-snug text-[#f2ede4] group-hover:text-white">
                  {card.headline}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f2ede4]/55">{card.subline}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#7bb4ea]">
                <span>{card.isYouTube ? 'Yayını İzle' : 'Habere Git'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>
      </AgentBuild>
    </div>
  );
}
