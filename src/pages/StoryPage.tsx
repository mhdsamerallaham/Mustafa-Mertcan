import { ArrowUpRight } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/pressScreens';

const EDITORIAL_PHOTOS = [
  '/assets/images/mustafa-01.webp',
  '/assets/images/mustafa-02.webp',
  '/assets/images/mustafa-04.webp',
  '/assets/images/capsule-vizyon.jpg',
];

export function StoryPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#020818] pt-20 text-[#ebf3ff]">
      {/* Personal Story Hero */}
      <section className="surface-navy border-b border-white/[0.08] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
            Diplomasi · TEPEA · Kişisel Hikâye
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#ebf3ff] sm:text-6xl">
            Pınarbaşı’ndan{' '}
            <span className="text-[#7ca6ff] underline decoration-[#2557d6] decoration-[3px] underline-offset-8">
              Dünyaya
            </span>
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div className="space-y-5 text-sm leading-relaxed text-[#a8bddf] sm:text-[15px]">
              <p>
                1981 yılında Kastamonu’nun Pınarbaşı ilçesinde, sekiz kardeşin en küçüğü olarak
                dünyaya geldi. Babası Almanya’da kaynak ustası olarak çalıştı. İş hayatına meslek
                lisesinde başladı; LinkedIn deneyim kaydında 1997–98 döneminde Ülker stajı yer
                alıyor.
              </p>
              <p>
                2001–2006 yılları arasında Zonguldak Karaelmas / Bülent Ecevit Üniversitesi Teknik
                Eğitim Fakültesi’nde eğitim gördü ve simülatör merakı burada filizlendi. LinkedIn
                About profiline göre evli ve üç çocuk babasıdır.
              </p>
              <blockquote className="rounded-2xl border border-[#3b6ce8]/30 bg-[#061538]/75 p-5">
                <p className="font-display text-xl italic text-[#ebf3ff] sm:text-2xl">
                  “Kendi köyümüzden kahraman çıkacağına inanmamız lazım.”
                </p>
                <footer className="mt-2 text-xs uppercase tracking-[0.14em] text-[#7ca6ff]">
                  Swipeline Live özeti · 29 Haziran 2026
                </footer>
              </blockquote>
            </div>

            {/* Editorial Photo Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {EDITORIAL_PHOTOS.map((src, i) => (
                <div
                  key={src}
                  className="overflow-hidden rounded-2xl border border-[#60a5fa]/25 bg-[#040e28]"
                >
                  <img
                    src={src}
                    alt={`Mustafa Mertcan portre ${i + 1}`}
                    className="aspect-[4/5] w-full object-cover object-top brightness-95 transition duration-500 hover:scale-105 hover:brightness-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEİK, TEPEA & Talks */}
      <section className="surface-cobalt border-b border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-[24px] border border-white/[0.09] bg-[#030a1e]/85 p-7 backdrop-blur-md transition hover:border-[#60a5fa]/40">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                  Ekonomi Diplomasisi
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">
                  DEİK Türkiye–Portekiz
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                  Dış Ekonomik İlişkiler Kurulu (DEİK) Türkiye–Portekiz İş Konseyi Başkanı. 19 Ocak
                  2026’da açıklanan 2025–2027 dönemi listesinde yeniden bu görevin başında yer aldı.
                </p>
              </div>
              <a
                href="https://www.deik.org.tr/turkiye-avrupa-is-konseyleri-turkiye-portekiz-is-konseyi"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7ca6ff] transition hover:text-white"
              >
                Resmî Konsey Sayfası <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-[24px] border border-white/[0.09] bg-[#030a1e]/85 p-7 backdrop-blur-md transition hover:border-[#60a5fa]/40">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                Sektör Temsili
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">TEPEA</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                Tüm Eğlence Park Etkinlik ve Atraksiyon Derneği (TEPEA) kurucu başkanı; KAP
                özgeçmişine göre halen Yüksek İstişare Kurulu üyesi.
              </p>
            </div>

            <div className="rounded-[24px] border border-white/[0.09] bg-[#030a1e]/85 p-7 backdrop-blur-md transition hover:border-[#60a5fa]/40">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                Sahneler &amp; Yayınlar
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#ebf3ff]">Konuşmalar</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a8bddf]">
                Dr. Soner Gökten YouTube (2026), Swipeline Live (26 Haziran 2026), EKONOMİ Paneli (6
                Ekim 2026), IEEE IZU (Mayıs 2025), Ekotürk &amp; NTV Pasaport (Ocak 2025), Bloomberg
                HT (Eylül 2024), Halkbank Gençiz (Volkswagen Arena), BTÜ Konuşmaları #64.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Chronology */}
      <section className="surface-navy py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
            Zaman Çizelgesi
          </span>
          <h2 className="mt-3 mb-10 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-4xl">
            1981 — 2026
          </h2>

          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#040e28]/75 px-5 sm:px-7">
            {TIMELINE_MILESTONES.map((m) => (
              <div
                key={m.year}
                className="grid gap-2 py-5 sm:grid-cols-[140px_1fr] sm:items-baseline"
              >
                <span className="font-poster text-2xl tracking-[0.04em] text-[#7ca6ff]">
                  {m.year}
                </span>
                <p className="text-sm leading-relaxed text-[#c6d7f2]">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
