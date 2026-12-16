import { FinalGuestbook } from '../components/FinalGuestbook';
import { SCREENS_DATA } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function ContactPage() {
  const screenCounts = usePortfolioStore((s) => s.screenCounts);

  return (
    <main className="min-h-screen bg-[#050404] pt-20 text-[#f2ede4]">
      <FinalGuestbook />

      {/* Live Neon Screen Open Analytics */}
      <section className="mx-auto max-w-4xl border-t border-white/[0.08] px-6 py-16">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#f2ede4]/45">
          Neon Serverless Postgres · Etkileşim Sayacı
        </p>
        <h2 className="font-display mt-2 mb-8 text-2xl sm:text-3xl">
          En Çok İncelenen Başlıklar
        </h2>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SCREENS_DATA.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-3.5 text-sm">
              <div className="flex items-baseline gap-3">
                <span className="text-xs tabular-nums text-[#f2ede4]/40">
                  {String(s.id).padStart(2, '0')}
                </span>
                <span className="text-[#f2ede4]/85">{s.title}</span>
              </div>
              <span className="text-xs tabular-nums text-[#7bb4ea]">
                {screenCounts[s.id] ?? 0} açılış
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
