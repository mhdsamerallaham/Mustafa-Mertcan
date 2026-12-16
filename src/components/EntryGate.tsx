import { useProgress } from '@react-three/drei';
import { Volume2, VolumeX } from 'lucide-react';
import { PROFILE_META } from '../data/screens';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { soundEngine } from '../audio/SoundEngine';
import { KineticHeading } from './KineticHeading';

export function EntryGate() {
  const { progress, active } = useProgress();
  const entered = usePortfolioStore((s) => s.entered);
  const enterExperience = usePortfolioStore((s) => s.enterExperience);

  if (entered) return null;

  const pct = active ? Math.min(99, Math.round(progress)) : 100;
  const ready = pct >= 95 || !active;

  const handleEnter = (withAudio: boolean) => {
    if (withAudio) {
      soundEngine.start();
    }
    enterExperience(withAudio);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050404]/96 px-6 text-center backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolyo giriş kapısı"
    >
      <div className="max-w-2xl space-y-6">
        <p className="text-xs uppercase tracking-[0.34em] text-[#6fb1f0]">
          {PROFILE_META.sloganPrimary}
        </p>

        <KineticHeading
          text={PROFILE_META.name}
          as="h1"
          className="text-5xl font-semibold tracking-tight text-[#f2ede4] sm:text-7xl"
        />

        <p className="text-sm uppercase tracking-[0.22em] text-[#f2ede4]/75 sm:text-base">
          {PROFILE_META.sloganSecondary}
        </p>

        <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#f2ede4]/65">
          {PROFILE_META.role}. Aşağı doğru kaydırarak dokuz ekranlı 3D kuyuya inin;
          herhangi bir ekrana tıklayıp hikâyeyi açın.
        </p>

        {/* Loading Progress Bar */}
        <div className="mx-auto w-full max-w-xs space-y-2 pt-2">
          <div className="h-[2px] w-full overflow-hidden bg-[#f2ede4]/15">
            <div
              className="h-full bg-[#2f7fd1] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#f2ede4]/50">
            {ready ? 'Sahne Hazır · %100' : `Varlıklar Yükleniyor · %${pct}`}
          </p>
        </div>

        {/* Audio / Silent Entry Choices */}
        <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
          <button
            type="button"
            onClick={() => handleEnter(true)}
            className="inline-flex min-w-[200px] items-center justify-center gap-2.5 border border-[#3b89db] bg-[#103866]/80 px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-[#f2ede4] transition hover:bg-[#195394] focus:outline-none focus:ring-2 focus:ring-[#6fb1f0]"
          >
            <Volume2 className="h-4 w-4" />
            Sesle Gir
          </button>
          <button
            type="button"
            onClick={() => handleEnter(false)}
            className="inline-flex min-w-[200px] items-center justify-center gap-2.5 border border-[#f2ede4]/25 bg-transparent px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-[#f2ede4]/85 transition hover:border-[#f2ede4]/60 hover:text-[#f2ede4] focus:outline-none focus:ring-2 focus:ring-[#f2ede4]/50"
          >
            <VolumeX className="h-4 w-4" />
            Sessiz Gir
          </button>
        </div>

        <p className="pt-2 text-[11px] text-[#f2ede4]/40">
          Sesler tamamen tarayıcıda Web Audio ile sentezlenir. Klavye: 1–9 ekran seçimi, ESC kapatma.
        </p>
      </div>
    </div>
  );
}
