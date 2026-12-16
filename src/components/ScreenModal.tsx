import { useEffect } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { SCREENS_DATA } from '../data/screens';
import { TUNNEL_CARDS } from '../data/pressScreens';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { recordScreenOpen } from '../lib/api';
import { KineticHeading } from './KineticHeading';

export function ScreenModal() {
  const activeScreenId = usePortfolioStore((s) => s.activeScreenId);
  const activeTunnelCardId = usePortfolioStore((s) => s.activeTunnelCardId);
  const closeScreen = usePortfolioStore((s) => s.closeScreen);
  const openScreen = usePortfolioStore((s) => s.openScreen);
  const screenCounts = usePortfolioStore((s) => s.screenCounts);
  const incrementScreenCount = usePortfolioStore((s) => s.incrementScreenCount);

  const screen = SCREENS_DATA.find((s) => s.id === activeScreenId) ?? null;
  const activeCard =
    activeTunnelCardId !== null
      ? TUNNEL_CARDS.find((c) => c.id === activeTunnelCardId) ?? null
      : null;

  useEffect(() => {
    if (!screen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeScreen();
      } else if (e.key === 'ArrowRight') {
        const nextId = screen.id === SCREENS_DATA.length ? 1 : screen.id + 1;
        openScreen(nextId);
        recordScreenOpen(nextId).then((c) => incrementScreenCount(nextId, c));
      } else if (e.key === 'ArrowLeft') {
        const prevId = screen.id === 1 ? SCREENS_DATA.length : screen.id - 1;
        openScreen(prevId);
        recordScreenOpen(prevId).then((c) => incrementScreenCount(prevId, c));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, closeScreen, openScreen, incrementScreenCount]);

  if (!screen) return null;

  const openCount = screenCounts[screen.id] ?? 1;

  const navigate = (dir: -1 | 1) => {
    const nextId =
      dir === 1
        ? screen.id === SCREENS_DATA.length
          ? 1
          : screen.id + 1
        : screen.id === 1
          ? SCREENS_DATA.length
          : screen.id - 1;
    openScreen(nextId);
    recordScreenOpen(nextId).then((c) => incrementScreenCount(nextId, c));
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#050404]/78 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="screen-modal-title"
      onClick={closeScreen}
    >
      <article
        className="panel-unroll relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-[#2a6cb3]/55 bg-[#080b10]/95 p-6 text-[#f2ede4] shadow-[0_0_80px_rgba(16,66,120,0.45)] sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between border-b border-[#f2ede4]/12 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.26em] text-[#6fb1f0]">
              {screen.kicker}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2a6cb3]/40 bg-[#0d2847]/60 px-2.5 py-0.5 text-[11px] text-[#b4d6f7]">
              <Eye className="h-3 w-3" />
              {openCount} kez açıldı
            </span>
          </div>
          <button
            type="button"
            onClick={closeScreen}
            aria-label="Paneli kapat (ESC)"
            className="inline-flex items-center gap-1.5 border border-[#f2ede4]/20 px-3 py-1.5 text-xs uppercase tracking-widest text-[#f2ede4]/80 transition hover:border-[#6fb1f0] hover:text-[#f2ede4]"
          >
            <span>ESC</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Embedded YouTube or Facebook Reel Player when a video screen is clicked */}
        {activeCard && (activeCard.embedUrl || activeCard.youtubeId) && (
          <div className="mb-7 overflow-hidden border border-[#2a6cb3]/50 bg-[#04070d]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs">
              <span className="font-medium uppercase tracking-[0.2em] text-[#7bb4ea]">
                {activeCard.publication} · {activeCard.headline}
              </span>
              <a
                href={activeCard.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#f2ede4]/75 hover:text-white"
              >
                <span>Kaynakta Aç</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={
                  activeCard.embedUrl ??
                  `https://www.youtube.com/embed/${activeCard.youtubeId}?autoplay=1&rel=0`
                }
                title={activeCard.headline}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* Hero image + Title */}
        <div className="mb-7 grid gap-6 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div className="space-y-3">
            <KineticHeading
              text={screen.title}
              as="h2"
              className="text-3xl font-semibold leading-tight text-[#f2ede4] sm:text-4xl"
            />
            <p className="text-sm text-[#8ac0f5]">{screen.subtitle}</p>
            <p className="text-sm leading-relaxed text-[#f2ede4]/80">{screen.summary}</p>
          </div>
          <div className="overflow-hidden border border-[#2a6cb3]/40 bg-[#0c1420]">
            <img
              src={screen.image}
              alt={screen.title}
              className="h-48 w-full object-cover sm:h-52"
              loading="lazy"
            />
          </div>
        </div>

        {/* Verified Body Paragraphs */}
        <div className="space-y-4 text-[15px] leading-relaxed text-[#f2ede4]/88">
          {screen.bodyParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-7 border-t border-[#f2ede4]/12 pt-5">
          <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#6fb1f0]">
            Doğrulanmış Öne Çıkanlar
          </h3>
          <ul className="space-y-2 text-sm text-[#f2ede4]/85">
            {screen.highlights.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b89db]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Quote */}
        {screen.quote && (
          <blockquote className="mt-7 border-l-2 border-[#3b89db] bg-[#0d1b2d]/55 px-5 py-4">
            <p className="font-display text-lg italic leading-relaxed text-[#f2ede4]">
              “{screen.quote.text}”
            </p>
            <footer className="mt-2 text-xs uppercase tracking-[0.18em] text-[#8ac0f5]">
              {screen.quote.source} · {screen.quote.date}
            </footer>
          </blockquote>
        )}

        {/* Source Links */}
        <div className="mt-7 border-t border-[#f2ede4]/12 pt-5">
          <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#6fb1f0]">
            Kaynak Bağlantıları
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {screen.sources.map((src, idx) => (
              <a
                key={idx}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#2a6cb3]/45 bg-[#0a1829]/80 px-3 py-1.5 text-xs text-[#d6e8fb] transition hover:border-[#6fb1f0] hover:bg-[#133256]"
              >
                <span>{src.label}</span>
                {src.date && <span className="text-[#8ac0f5]/80">({src.date})</span>}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-[#f2ede4]/12 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#f2ede4]/75 transition hover:text-[#6fb1f0]"
          >
            <ChevronLeft className="h-4 w-4" />
            Önceki Ekran
          </button>
          <span className="text-xs text-[#f2ede4]/45">
            {screen.id} / {SCREENS_DATA.length}
          </span>
          <button
            type="button"
            onClick={() => navigate(1)}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#f2ede4]/75 transition hover:text-[#6fb1f0]"
          >
            Sonraki Ekran
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
