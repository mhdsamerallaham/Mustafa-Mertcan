import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, CandlestickChart, Gauge } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

type ChartMode = 'overview' | 'advanced';
type MobileTab = 'overview' | 'advanced' | 'technicals';

/**
 * Official TradingView Live Widget Embed for BIST:DOFRB.
 * Uses explicit pixel height (required by TradingView mobile iframes so they never collapse).
 */
function TradingViewChart({ mode, height = 400 }: { mode: ChartMode; height?: number }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = '';

    const widgetHost = document.createElement('div');
    widgetHost.className = 'tradingview-widget-container__widget';
    widgetHost.style.width = '100%';
    widgetHost.style.height = `${height}px`;
    el.appendChild(widgetHost);

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;

    if (mode === 'overview') {
      script.src =
        'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
      script.innerHTML = JSON.stringify({
        symbols: [['DOF Robotik', 'BIST:DOFRB|1M']],
        chartOnly: false,
        width: '100%',
        height,
        locale: 'tr',
        colorTheme: 'dark',
        autosize: false,
        showVolume: true,
        showMA: false,
        hideDateRanges: false,
        hideMarketStatus: false,
        hideSymbolLogo: false,
        scalePosition: 'right',
        scaleMode: 'Normal',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: '11',
        noTimeScale: false,
        valuesTracking: '1',
        changeMode: 'price-and-percent',
        chartType: 'area',
        lineWidth: 2,
        lineType: 0,
        dateRanges: ['1d|5', '1w|15', '1m|60', '3m|1D', '12m|1D', 'all|1W'],
        lineColor: '#38bdf8',
        topColor: 'rgba(56, 189, 248, 0.32)',
        bottomColor: 'rgba(3, 10, 30, 0.0)',
        backgroundColor: '#030a1e',
        widgetFontColor: '#dbeafe',
      });
    } else {
      script.src =
        'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
      script.innerHTML = JSON.stringify({
        width: '100%',
        height,
        autosize: false,
        symbol: 'BIST:DOFRB',
        interval: 'D',
        timezone: 'Europe/Istanbul',
        theme: 'dark',
        style: '1',
        locale: 'tr',
        backgroundColor: '#030a1e',
        gridColor: 'rgba(124, 166, 255, 0.08)',
        allow_symbol_change: false,
        calendar: false,
        hide_top_toolbar: false,
        hide_legend: false,
        save_image: false,
        support_host: 'https://www.tradingview.com',
      });
    }

    el.appendChild(script);

    return () => {
      el.innerHTML = '';
    };
  }, [mode, height]);

  return (
    <div
      ref={containerRef}
      style={{ height: `${height}px` }}
      className="tradingview-widget-container w-full overflow-hidden"
    />
  );
}

/**
 * Official TradingView Live Technical Analysis Gauge for BIST:DOFRB.
 */
function TradingViewTechnicals({ height = 400 }: { height?: number }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = '';

    const widgetHost = document.createElement('div');
    widgetHost.className = 'tradingview-widget-container__widget';
    widgetHost.style.width = '100%';
    widgetHost.style.height = `${height}px`;
    el.appendChild(widgetHost);

    const script = document.createElement('script');
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      interval: '1D',
      width: '100%',
      height,
      isTransparent: true,
      symbol: 'BIST:DOFRB',
      showIntervalTabs: true,
      displayMode: 'single',
      locale: 'tr',
      colorTheme: 'dark',
    });

    el.appendChild(script);

    return () => {
      el.innerHTML = '';
    };
  }, [height]);

  return (
    <div
      ref={containerRef}
      style={{ height: `${height}px` }}
      className="tradingview-widget-container w-full overflow-hidden"
    />
  );
}

const IPO_FACTS = [
  {
    k: 'Borsa Kodu & Ünvan',
    v: 'BIST:DOFRB',
    s: 'DOF Robotik Sanayi A.Ş. · Yıldız Pazar',
  },
  {
    k: 'Talep Toplama & Fiyat',
    v: '45,00 TL',
    s: '3–5 Eylül 2025 · 45M TL nominal (30M + 15M)',
  },
  {
    k: 'Halka Arz Büyüklüğü',
    v: '2,025 Mr TL',
    s: '%29,03 halka açıklık oranı',
  },
  {
    k: 'KAP Ortaklık Yapısı',
    v: '%56,77 Pay',
    s: '%59,43 oy hakkı · 7 Kasım 2025 Genel Kurul',
  },
] as const;

export function DofStockSection() {
  const [desktopMode, setDesktopMode] = useState<ChartMode>('overview');
  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');
  const [isDesktop, setIsDesktop] = useState(false);
  const [widgetsReady, setWidgetsReady] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Lazy-mount TradingView widgets cleanly when approaching viewport (with 1.2s fallback so mobile never stalls)
  useEffect(() => {
    if (widgetsReady) return;
    const el = sectionRef.current;
    const timer = window.setTimeout(() => setWidgetsReady(true), 1200);

    if (!el || typeof IntersectionObserver === 'undefined') {
      setWidgetsReady(true);
      return () => window.clearTimeout(timer);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWidgetsReady(true);
          io.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );
    io.observe(el);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [widgetsReady]);

  return (
    <section
      ref={sectionRef}
      className="surface-cobalt relative overflow-hidden border-b border-white/[0.08] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header Row */}
        <div className="mb-7 flex flex-col justify-between gap-4 lg:mb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7ca6ff] sm:text-[10.5px] sm:tracking-[0.22em]">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
              <span>Borsa İstanbul Yıldız Pazar · Canlı Veri</span>
            </div>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-4xl">
              <span className="font-mono text-[#7ca6ff]">DOFRB</span> Canlı Piyasa &amp; Halka Arz
            </h2>
          </div>

          {/* External Official Links */}
          <div className="flex flex-wrap items-center gap-2">
            <Magnetic strength={0.2}>
              <a
                href="https://tr.tradingview.com/symbols/BIST-DOFRB/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CANLI"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/45 bg-[#0a2159] px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#ebf3ff] transition hover:bg-[#1945b8] hover:text-white active:scale-95 sm:px-4 sm:text-[11px]"
              >
                TradingView
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
            <a
              href="https://tr.tradingview.com/symbols/BIST-DOFRB/technicals/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#040e28]/85 px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#b4ccff] transition hover:border-[#60a5fa]/50 hover:text-white sm:px-4 sm:text-[11px]"
            >
              Teknik Analiz
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://kap.org.tr/en/api/file/download/4028328d998eebe80199ecec2a91069f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#040e28]/85 px-3.5 py-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#b4ccff] transition hover:border-[#60a5fa]/50 hover:text-white sm:px-4 sm:text-[11px]"
            >
              KAP (7 Kasım 2025)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* ================================================================= */}
        {/* LIVE TRADINGVIEW TERMINAL                                         */}
        {/* Mobile: 3-Tab Single Active Widget | Desktop: Side-by-Side        */}
        {/* ================================================================= */}
        <div className="overflow-hidden rounded-[22px] border border-[#60a5fa]/25 bg-[#030a1e] shadow-[0_28px_72px_rgba(1,5,18,0.88)] sm:rounded-[26px]">
          {/* Terminal Top Control Bar */}
          <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#05102b]/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#dbeafe]">
              <span className="font-bold text-white">BIST:DOFRB</span>
              <span className="text-white/25">|</span>
              <span className="truncate text-[#8ba2c7]">DOF Robotik Sanayi A.Ş.</span>
            </div>

            {/* Mobile 3-Tab Switcher (< lg) */}
            <div className="grid grid-cols-3 rounded-full border border-white/[0.1] bg-[#020818] p-1 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTab('overview')}
                className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition ${
                  mobileTab === 'overview'
                    ? 'bg-[#1945b8] text-white'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <BarChart3 className="h-3 w-3" />
                Özet
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('advanced')}
                className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition ${
                  mobileTab === 'advanced'
                    ? 'bg-[#1945b8] text-white'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <CandlestickChart className="h-3 w-3" />
                Mum
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('technicals')}
                className={`inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition ${
                  mobileTab === 'technicals'
                    ? 'bg-[#1945b8] text-white'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <Gauge className="h-3 w-3" />
                Teknik
              </button>
            </div>

            {/* Desktop 2-Mode Switcher (lg+) */}
            <div className="hidden rounded-full border border-white/[0.1] bg-[#020818] p-1 lg:inline-flex">
              <button
                type="button"
                onClick={() => setDesktopMode('overview')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium transition ${
                  desktopMode === 'overview'
                    ? 'bg-[#1945b8] text-white shadow-[0_0_14px_rgba(37,99,235,0.5)]'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Özet Grafik
              </button>
              <button
                type="button"
                onClick={() => setDesktopMode('advanced')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium transition ${
                  desktopMode === 'advanced'
                    ? 'bg-[#1945b8] text-white shadow-[0_0_14px_rgba(37,99,235,0.5)]'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <CandlestickChart className="h-3.5 w-3.5" />
                Mum Grafiği
              </button>
            </div>
          </div>

          {/* Widget Body: Single Crisp Full-Width Widget on Mobile, 2-Column on Desktop */}
          {!widgetsReady ? (
            <div className="flex h-[360px] items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#7ca6ff]/65 lg:h-[430px]">
              BIST:DOFRB Canlı Veri Yükleniyor...
            </div>
          ) : isDesktop ? (
            <div className="grid divide-x divide-white/[0.08] lg:grid-cols-[1.65fr_0.85fr]">
              <div className="min-w-0 bg-[#030a1e]">
                <TradingViewChart mode={desktopMode} height={430} />
              </div>
              <div className="min-w-0 bg-[#030a1e] p-3">
                <TradingViewTechnicals height={406} />
              </div>
            </div>
          ) : (
            <div className="min-w-0 bg-[#030a1e] p-1">
              {mobileTab === 'technicals' ? (
                <TradingViewTechnicals height={380} />
              ) : (
                <TradingViewChart mode={mobileTab} height={360} />
              )}
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* VERIFIED IPO & KAP ARCHITECTURAL DATA STRIP                       */}
        {/* ================================================================= */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-white/[0.08] py-5 sm:gap-0 sm:divide-x sm:divide-white/[0.08] sm:py-0 lg:grid-cols-4">
          {IPO_FACTS.map((item) => (
            <div key={item.k} className="sm:px-6 sm:py-5 first:sm:pl-0 last:lg:pr-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#7ca6ff] sm:text-[10px] sm:tracking-[0.2em]">
                {item.k}
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold tabular-nums text-white sm:mt-2 sm:text-3xl">
                {item.v}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#94acd4] sm:mt-1.5 sm:text-xs">
                {item.s}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
