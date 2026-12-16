import { ArrowUpRight } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/pressScreens';

const EDITORIAL_PHOTOS = [
  '/assets/images/mustafa-01.webp',
  '/assets/images/mustafa-02.webp',
  '/assets/images/mustafa-04.webp',
  '/assets/images/mustafa-06.webp',
];

export function StoryPage() {
  return (
    <main className="min-h-screen bg-[#050404] pt-24 pb-24 text-[#f2ede4]">
      {/* Personal Story Hero */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#7bb4ea]">
          DİPLOMASİ · TEPEA · KİŞİSEL HİKÂYE
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-4xl font-normal leading-[1.08] sm:text-6xl">
          Pınarbaşı’ndan Dünyaya
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-[15px] leading-relaxed text-[#f2ede4]/75">
            <p>
              1981 yılında Kastamonu’nun Pınarbaşı ilçesinde, sekiz kardeşin en küçüğü olarak
              dünyaya geldi. Babası Almanya’da kaynak ustası olarak çalıştı. İş hayatına meslek
              lisesinde başladı; LinkedIn deneyim kaydında 1997–98 döneminde Ülker stajı yer alıyor.
            </p>
            <p>
              2001–2006 yılları arasında Zonguldak Karaelmas / Bülent Ecevit Üniversitesi Teknik
              Eğitim Fakültesi’nde eğitim gördü ve simülatör merakı burada filizlendi. LinkedIn
              About profiline göre evli ve üç çocuk babasıdır.
            </p>
            <blockquote className="border-l border-[#3b89db] pl-5 pt-1">
              <p className="font-display text-2xl italic text-[#f2ede4]">
                “Kendi köyümüzden kahraman çıkacağına inanmamız lazım.”
              </p>
              <footer className="mt-2 text-xs text-[#f2ede4]/45">
                Swipeline Live özeti · 29 Haziran 2026
              </footer>
            </blockquote>
          </div>

          {/* Editorial Photo Grid */}
          <div className="grid grid-cols-2 gap-3">
            {EDITORIAL_PHOTOS.map((src, i) => (
              <div key={src} className="overflow-hidden border border-white/[0.08] bg-[#0a0c10]">
                <img
                  src={src}
                  alt={`Mustafa Mertcan portre ${i + 1}`}
                  className="aspect-[4/5] w-full object-cover grayscale-[20%] transition duration-500 hover:grayscale-0"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEİK, TEPEA & Talks */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7bb4ea]">
              Ekonomi Diplomasisi
            </p>
            <h2 className="font-display text-2xl">DEİK Türkiye–Portekiz</h2>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              Dış Ekonomik İlişkiler Kurulu (DEİK) Türkiye–Portekiz İş Konseyi Başkanı. 19 Ocak
              2026’da açıklanan 2025–2027 dönemi listesinde yeniden bu görevin başında yer aldı.
            </p>
            <a
              href="https://www.deik.org.tr/turkiye-avrupa-is-konseyleri-turkiye-portekiz-is-konseyi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#7bb4ea] hover:text-[#f2ede4]"
            >
              Resmî Konsey Sayfası <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7bb4ea]">
              Sektör Temsili
            </p>
            <h2 className="font-display text-2xl">TEPEA</h2>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              Tüm Eğlence Park Etkinlik ve Atraksiyon Derneği (TEPEA) kurucu başkanı; KAP
              özgeçmişine göre halen Yüksek İstişare Kurulu üyesi.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7bb4ea]">
              Sahneler &amp; Yayınlar
            </p>
            <h2 className="font-display text-2xl">Konuşmalar</h2>
            <p className="text-sm leading-relaxed text-[#f2ede4]/70">
              Dr. Soner Gökten YouTube (2026), Swipeline Live (26 Haziran 2026), EKONOMİ Paneli (6
              Ekim 2026), IEEE IZU (Mayıs 2025), Ekotürk &amp; NTV Pasaport (Ocak 2025), Bloomberg
              HT (Eylül 2024), Halkbank Gençiz (Volkswagen Arena), BTÜ Konuşmaları #64.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Chronology */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">Zaman Çizelgesi</p>
        <h2 className="font-display mt-2 mb-10 text-3xl sm:text-4xl">1981 — 2026</h2>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {TIMELINE_MILESTONES.map((m) => (
            <div key={m.year} className="grid gap-2 py-5 sm:grid-cols-[140px_1fr] sm:items-baseline">
              <span className="font-display text-xl tabular-nums text-[#7bb4ea]">{m.year}</span>
              <p className="text-sm leading-relaxed text-[#f2ede4]/80">{m.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
