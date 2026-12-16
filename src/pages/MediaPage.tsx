import { ArrowUpRight, Play } from 'lucide-react';
import { ALL_DUNYA_COLUMNS, TUNNEL_CARDS } from '../data/pressScreens';

export function MediaPage() {
  const youtubeCards = TUNNEL_CARDS.filter((c) => c.isYouTube);
  const pressCards = TUNNEL_CARDS.filter((c) => c.category === 'Basın');

  return (
    <main className="min-h-screen bg-[#050404] pt-24 pb-24 text-[#f2ede4]">
      {/* NTV Dijital Beyin Header */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#7bb4ea]">
          MEDYA · TELEVİZYON · YAZILAR
        </p>
        <h1 className="font-display mt-3 max-w-3xl text-4xl font-normal leading-[1.08] sm:text-6xl">
          NTV Dijital Beyin, YouTube &amp; Dünya Köşeleri
        </h1>

        <div className="mt-10 grid gap-8 border-y border-white/[0.08] py-8 md:grid-cols-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/45">Program</p>
            <p className="font-display mt-2 text-2xl">NTV Dijital Beyin</p>
            <p className="mt-2 text-sm text-[#f2ede4]/65">
              9 Eylül 2024’ten beri Zehra Küçük’ün sunduğu, GrayCats Medya yapımcılığındaki yapay
              zekâ programında daimi konuk / programcı.
            </p>
          </div>
          <div className="md:border-l md:border-white/[0.08] md:pl-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/45">Yayın Kuşağı</p>
            <p className="font-display mt-2 text-2xl">Perşembe 16.30</p>
            <p className="mt-2 text-sm text-[#f2ede4]/65">
              İlk sezon Pazartesi 16.30; 2025–2026 yayın dönemi Perşembe 16.30. Kayıtlar YouTube’da
              yayımlanıyor.
            </p>
          </div>
          <div className="md:border-l md:border-white/[0.08] md:pl-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/45">Köşe Yazıları</p>
            <p className="font-display mt-2 text-2xl">16 Dünya Köşesi</p>
            <p className="mt-2 text-sm text-[#f2ede4]/65">
              29 Kasım 2022 – 26 Haziran 2024 arası Dünya Gazetesi “Gelecekten Haber” köşesi.
            </p>
          </div>
        </div>
      </section>

      {/* YouTube Covers Grid */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl">YouTube &amp; Yayın Kayıtları</h2>
          <a
            href="https://youtube.com/@mertcanmustafa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.18em] text-[#7bb4ea] hover:text-[#f2ede4]"
          >
            @mertcanmustafa →
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeCards.map((vid) => (
            <a
              key={vid.id}
              href={vid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden border border-white/[0.08] bg-[#080a0f] transition hover:border-white/25"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#0c1a30]">
                {vid.youtubeId ? (
                  <img
                    src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                    alt={vid.headline}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0c2340] via-[#0a1526] to-[#050404] p-5">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#7bb4ea]">
                      {vid.publication}
                    </span>
                    <p className="font-display text-lg leading-snug text-[#f2ede4]">
                      {vid.headline}
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e52d27]/90 text-white shadow-lg">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </div>
                {vid.duration && (
                  <span className="absolute bottom-2.5 right-2.5 bg-black/80 px-2 py-0.5 text-[10px] tabular-nums text-white">
                    {vid.duration}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#f2ede4]/45">
                  {vid.publication} · {vid.date}
                </p>
                <h3 className="font-display mt-2 text-lg leading-snug text-[#f2ede4]">
                  {vid.headline}
                </h3>
                <p className="mt-1.5 text-xs text-[#f2ede4]/55">{vid.subline}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* All 16 Dünya Gazetesi Columns */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">
              Dünya Gazetesi · 29 Kasım 2022 – 26 Haziran 2024
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl">Gelecekten Haber Köşesi</h2>
          </div>
          <a
            href="https://www.dunya.com/yazar/mustafa-mertcan/1416"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.18em] text-[#7bb4ea] hover:text-[#f2ede4]"
          >
            Yazar Sayfası →
          </a>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {ALL_DUNYA_COLUMNS.map((col, idx) => (
            <div
              key={col.title}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:px-3"
            >
              <div className="flex items-baseline gap-4">
                <span className="w-7 text-xs tabular-nums text-[#f2ede4]/35">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {col.url ? (
                  <a
                    href={col.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg text-[#f2ede4] transition hover:text-[#7bb4ea]"
                  >
                    {col.title}
                  </a>
                ) : (
                  <span className="font-display text-lg text-[#f2ede4]/90">{col.title}</span>
                )}
              </div>
              <div className="flex items-center gap-3 pl-11 sm:pl-0">
                <span className="text-xs text-[#f2ede4]/45">{col.date}</span>
                {col.url && (
                  <a
                    href={col.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={col.title}
                    className="text-[#7bb4ea] hover:text-[#f2ede4]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Press Archive */}
      <section className="mx-auto max-w-6xl border-t border-white/[0.08] px-6 py-20 sm:px-8">
        <h2 className="font-display mb-8 text-3xl sm:text-4xl">Basında Mustafa Mertcan</h2>
        <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2">
          {pressCards.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-[#050404] p-7 transition hover:bg-[#0a0d12]"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7bb4ea]">
                  {item.publication} · {item.date}
                </p>
                <h3 className="font-display mt-3 text-xl text-[#f2ede4]">{item.headline}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#f2ede4]/60">{item.subline}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#f2ede4]/55 group-hover:text-[#f2ede4]">
                Kaynağa Git <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
