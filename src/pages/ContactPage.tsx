import { FinalGuestbook } from '../components/FinalGuestbook';
import { SCREENS_DATA } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ContactPage() {
  const screenCounts = usePortfolioStore((s) => s.screenCounts);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#020818] pt-20 text-[#ebf3ff]">
      <div className="surface-navy">
        <FinalGuestbook />
      </div>

      {/* Live Neon Screen Open Analytics */}
      <section className="surface-cobalt border-t border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-[#3b6ce8]/40 bg-[#0d2463]/70 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#b4ccff]">
            Neon Serverless Postgres · Etkileşim Sayacı
          </span>
          <h2 className="mt-3 mb-8 text-2xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-3xl">
            En Çok İncelenen Başlıklar
          </h2>

          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#030a1e]/85 px-4 sm:px-6">
            {SCREENS_DATA.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 py-4 text-sm">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#7ca6ff]/65">
                    {String(s.id).padStart(2, '0')}
                  </span>
                  <span className="text-[#dbe8ff]">{s.title}</span>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-[#7ca6ff]">
                  {screenCounts[s.id] ?? 0} açılış
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
