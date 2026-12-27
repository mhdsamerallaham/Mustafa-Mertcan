import { ArrowUpRight, Play } from 'lucide-react';
import { ALL_DUNYA_COLUMNS, TUNNEL_CARDS } from '../data/pressScreens';

export function MediaPage() {
  const youtubeCards = TUNNEL_CARDS.filter((c) => c.isYouTube);
  const pressCards = TUNNEL_CARDS.filter((c) => c.category === 'Basın');

  return (
    <main className="min-h-screen overflow-x-clip bg-[#020818] pt-20 text-[#ebf3ff]">
      {/* NTV Dijital Beyin Header */}
      <section className="surface-navy border-b border-white/[0.08] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
            Medya · Televizyon · Yazılar
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#ebf3ff] sm:text-6xl">
            NTV Dijital Beyin, YouTube &amp;{' '}
            <span className="text-[#7ca6ff] underline decoration-[#2557d6] decoration-[3px] underline-offset-8">
              Dünya Köşeleri
            </span>
          </h1>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.09] bg-[#040e28]/80 p-6 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7ca6ff]">
                Program
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#ebf3ff]">NTV Dijital Beyin</p>
              <p className="mt-2 text-sm leading-relaxed text-[#a8bddf]">
                9 Eylül 2024’ten beri Zehra Küçük’ün sunduğu, GrayCats Medya yapımcılığındaki yapay
                zekâ programında daimi konuk / programcı.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.09] bg-[#040e28]/80 p-6 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7ca6ff]">
                Yayın Kuşağı
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#ebf3ff]">Perşembe 16.30</p>
              <p className="mt-2 text-sm leading-relaxed text-[#a8bddf]">
                İlk sezon Pazartesi 16.30; 2025–2026 yayın dönemi Perşembe 16.30. Kayıtlar
                YouTube’da yayımlanıyor.
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.09] bg-[#040e28]/80 p-6 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7ca6ff]">
                Köşe Yazıları
              </p>
              <p className="mt-2 text-2xl font-semibold text-[#ebf3ff]">16 Dünya Köşesi</p>
              <p className="mt-2 text-sm leading-relaxed text-[#a8bddf]">
                29 Kasım 2022 – 26 Haziran 2024 arası Dünya Gazetesi “Gelecekten Haber” köşesi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Covers Grid */}
      <section className="surface-cobalt border-b border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff]">
              YouTube &amp; Yayın Kayıtları
            </h2>
            <a
              href="https://youtube.com/@mertcanmustafa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white"
            >
              @mertcanmustafa
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeCards.map((vid) => (
              <a
                key={vid.id}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#030a1e]/90 transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/50"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#061538]">
                  {vid.youtubeId ? (
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt={vid.headline}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0e2766] via-[#061538] to-[#020818] p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7ca6ff]">
                        {vid.publication}
                      </span>
                      <p className="text-lg font-medium leading-snug text-[#ebf3ff]">
                        {vid.headline}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#020818]/30 transition group-hover:bg-[#020818]/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#1945b8]/90 text-white shadow-[0_0_24px_rgba(37,99,235,0.7)] transition group-hover:scale-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                  </div>
                  {vid.duration && (
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#020818]/85 px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#dbeafe]">
                      {vid.duration}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7ca6ff]">
                    {vid.publication} · {vid.date}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#ebf3ff] group-hover:text-white">
                    {vid.headline}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9cb2d6]">{vid.subline}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* All 16 Dünya Gazetesi Columns */}
      <section className="surface-navy border-b border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
                Dünya Gazetesi · 29 Kasım 2022 – 26 Haziran 2024
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-4xl">
                Gelecekten Haber Köşesi
              </h2>
            </div>
            <a
              href="https://www.dunya.com/yazar/mustafa-mertcan/1416"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3b6ce8]/40 bg-[#081945] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#dbe8ff] transition hover:bg-[#1945b8] hover:text-white"
            >
              Yazar Sayfası
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#040e28]/75 px-4 sm:px-6">
            {ALL_DUNYA_COLUMNS.map((col, idx) => (
              <div
                key={col.title}
                className="flex flex-col justify-between gap-2 py-4 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-2"
              >
                <div className="flex items-baseline gap-4">
                  <span className="w-7 font-mono text-xs tabular-nums text-[#7ca6ff]/65">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {col.url ? (
                    <a
                      href={col.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium text-[#ebf3ff] transition hover:text-[#7ca6ff] sm:text-lg"
                    >
                      {col.title}
                    </a>
                  ) : (
                    <span className="text-base font-medium text-[#dbe8ff]/90 sm:text-lg">
                      {col.title}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 pl-11 sm:pl-0">
                  <span className="text-xs text-[#8ba2c7]">{col.date}</span>
                  {col.url && (
                    <a
                      href={col.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={col.title}
                      className="text-[#7ca6ff] transition hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Archive */}
      <section className="surface-cobalt py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <h2 className="mb-8 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-4xl">
            Basında Mustafa Mertcan
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {pressCards.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#030a1e]/85 p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/50 hover:bg-[#07163b]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7ca6ff]">
                    {item.publication} · {item.date}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-[#ebf3ff] group-hover:text-white">
                    {item.headline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a8bddf]">{item.subline}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7ca6ff] group-hover:text-white">
                  Kaynağa Git
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
