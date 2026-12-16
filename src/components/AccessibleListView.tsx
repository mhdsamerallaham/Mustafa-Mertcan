import { SCREENS_DATA, PROFILE_META } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { recordScreenOpen } from '../lib/api';
import { FinalGuestbook } from './FinalGuestbook';

/**
 * Flat, accessible list view for prefers-reduced-motion users or keyboard-first navigation.
 */
export function AccessibleListView() {
  const openScreen = usePortfolioStore((s) => s.openScreen);
  const incrementScreenCount = usePortfolioStore((s) => s.incrementScreenCount);
  const screenCounts = usePortfolioStore((s) => s.screenCounts);
  const setListMode = usePortfolioStore((s) => s.setListMode);

  const handleOpen = (id: number) => {
    openScreen(id);
    recordScreenOpen(id).then((c) => incrementScreenCount(id, c));
  };

  return (
    <main className="relative z-30 min-h-screen bg-[#050404] px-6 py-20 text-[#f2ede4]">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 border-b border-[#f2ede4]/15 pb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#6fb1f0]">
            {PROFILE_META.sloganPrimary} · {PROFILE_META.sloganSecondary}
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">
            {PROFILE_META.name}
          </h1>
          <p className="mt-2 text-sm text-[#f2ede4]/75">{PROFILE_META.role}</p>
          <button
            type="button"
            onClick={() => setListMode(false)}
            className="mt-5 border border-[#3b89db] bg-[#103866]/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#f2ede4] hover:bg-[#195394]"
          >
            3D Kuyu Görünümüne Dön
          </button>
        </header>

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENS_DATA.map((screen) => (
            <li key={screen.id}>
              <button
                type="button"
                onClick={() => handleOpen(screen.id)}
                className="flex h-full w-full flex-col border border-[#f2ede4]/15 bg-[#090d14] p-5 text-left transition hover:border-[#4b93db] focus:outline-none focus:ring-2 focus:ring-[#6fb1f0]"
              >
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#6fb1f0]">
                  {screen.kicker}
                </span>
                <h2 className="font-display mt-2 text-xl text-[#f2ede4]">{screen.title}</h2>
                <p className="mt-1 text-xs text-[#8ac0f5]">{screen.subtitle}</p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-[#f2ede4]/70">
                  {screen.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#f2ede4]/10 pt-3 text-[11px] text-[#f2ede4]/55">
                  <span>Detayı aç →</span>
                  <span>{screenCounts[screen.id] ?? 0} açılış</span>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <FinalGuestbook />
    </main>
  );
}
