import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';

/**
 * Minimal, instant-display preload curtain that keeps the experience smooth on startup
 * while the 3D avatar GLB, WebGL shaders, and initial tunnel photos finish loading.
 * Automatically lifts once assets are warm (with a hard 2.6s ceiling so it never stalls).
 */
export function Preloader() {
  const { active, progress } = useProgress();
  const [photosReady, setPhotosReady] = useState(false);
  const [minWarmupDone, setMinWarmupDone] = useState(false);
  const [forceRelease, setForceRelease] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const onPhotosReady = () => setPhotosReady(true);
    window.addEventListener('mm:photos-ready', onPhotosReady);

    // Brief 450ms warmup so first WebGL shader compile finishes behind the curtain
    const warmupTimer = window.setTimeout(() => setMinWarmupDone(true), 450);
    // Hard safety release so slow networks never stall on the preloader
    const safetyTimer = window.setTimeout(() => setForceRelease(true), 2600);

    return () => {
      window.removeEventListener('mm:photos-ready', onPhotosReady);
      window.clearTimeout(warmupTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const assetsDone = (!active && progress >= 99) || (!active && minWarmupDone);
  const ready = forceRelease || (minWarmupDone && assetsDone && photosReady);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setUnmounted(true), 420);
    return () => window.clearTimeout(t);
  }, [ready]);

  if (unmounted) return null;

  const pct = ready ? 100 : Math.min(96, Math.max(12, Math.round(progress * 0.7 + (photosReady ? 28 : 0))));

  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050404] px-6 text-center transition-opacity duration-400 ${
        ready ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <p className="font-display text-3xl font-medium tracking-[-0.01em] text-[#f2ede4] sm:text-5xl">
        Mustafa Mertcan
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[#7bb4ea]/85">
        Duyguların Mühendisliği
      </p>

      <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-white/12 sm:w-56">
        <div
          className="h-full bg-gradient-to-r from-[#2563eb] via-[#67d4ff] to-[#f2ede4] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
