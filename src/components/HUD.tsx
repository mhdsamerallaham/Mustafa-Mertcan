import { Volume2, VolumeX, List, Sparkles } from 'lucide-react';
import { SCREENS_DATA, PROFILE_META } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { soundEngine } from '../audio/SoundEngine';
import { recordScreenOpen } from '../lib/api';

export function HUD() {
  const entered = usePortfolioStore((s) => s.entered);
  const audioEnabled = usePortfolioStore((s) => s.audioEnabled);
  const toggleAudio = usePortfolioStore((s) => s.toggleAudio);
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const listMode = usePortfolioStore((s) => s.listMode);
  const setListMode = usePortfolioStore((s) => s.setListMode);
  const openScreen = usePortfolioStore((s) => s.openScreen);
  const incrementScreenCount = usePortfolioStore((s) => s.incrementScreenCount);
  const activeScreenId = usePortfolioStore((s) => s.activeScreenId);

  if (!entered) return null;

  const handleToggleAudio = () => {
    if (!audioEnabled) {
      soundEngine.start();
    } else {
      soundEngine.setEnabled(false);
    }
    toggleAudio();
  };

  const handleQuickOpen = (id: number) => {
    openScreen(id);
    recordScreenOpen(id).then((c) => incrementScreenCount(id, c));
  };

  const depthStage =
    scrollProgress < 0.66
      ? 'KUYU İNİŞİ · 9 EKRAN'
      : scrollProgress < 0.84
        ? 'PRUSYA MAVİSİ IŞIK HAVUZU · AVATAR & ZOETROPE'
        : 'FİNAL · IŞIK HALKASI & ZİYARETÇİ DEFTERİ';

  return (
    <>
      {/* Top Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="pointer-events-auto">
          <p className="font-display text-base tracking-wide text-[#f2ede4] sm:text-lg">
            {PROFILE_META.name}
          </p>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#6fb1f0]">
            {depthStage}
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            className="inline-flex items-center gap-1.5 border border-[#f2ede4]/20 bg-[#050404]/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#f2ede4]/80 backdrop-blur-sm transition hover:border-[#6fb1f0]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{reducedMotion ? 'Sakin Mod Açık' : 'Sakin Mod'}</span>
          </button>

          <button
            type="button"
            onClick={() => setListMode(!listMode)}
            aria-pressed={listMode}
            className="inline-flex items-center gap-1.5 border border-[#f2ede4]/20 bg-[#050404]/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#f2ede4]/80 backdrop-blur-sm transition hover:border-[#6fb1f0]"
          >
            <List className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{listMode ? '3D Kuyu' : 'Düz Liste'}</span>
          </button>
        </div>
      </header>

      {/* Bottom-left Quick Screen Index (1-9 keyboard & touch accessible) */}
      {!listMode && (
        <nav
          aria-label="Dokuz ekran hızlı erişim"
          className="fixed bottom-5 left-5 z-30 hidden items-center gap-1.5 sm:flex"
        >
          {SCREENS_DATA.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleQuickOpen(s.id)}
              title={`${s.id}. ${s.title}`}
              className={`h-8 w-8 border text-xs transition ${
                activeScreenId === s.id
                  ? 'border-[#6fb1f0] bg-[#154880] text-[#f2ede4]'
                  : 'border-[#f2ede4]/20 bg-[#050404]/70 text-[#f2ede4]/70 hover:border-[#6fb1f0] hover:text-[#f2ede4]'
              }`}
            >
              {s.id}
            </button>
          ))}
        </nav>
      )}

      {/* Right-edge depth progress indicator */}
      {!listMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-4 top-1/2 z-30 hidden h-40 w-[2px] -translate-y-1/2 bg-[#f2ede4]/15 sm:block"
        >
          <div
            className="w-full bg-[#4b93db] transition-all duration-100"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      )}

      {/* Bottom-right Audio Toggle */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={audioEnabled ? 'Sesi kapat' : 'Sesi aç'}
        aria-pressed={audioEnabled}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 border border-[#2a6cb3]/55 bg-[#05080f]/85 px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-[#f2ede4] backdrop-blur-md transition hover:border-[#6fb1f0]"
      >
        {audioEnabled ? <Volume2 className="h-4 w-4 text-[#6fb1f0]" /> : <VolumeX className="h-4 w-4 text-[#f2ede4]/55" />}
        <span>{audioEnabled ? 'Ses Açık' : 'Sessiz'}</span>
      </button>
    </>
  );
}
