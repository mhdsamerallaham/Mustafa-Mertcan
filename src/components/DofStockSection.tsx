import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, CandlestickChart } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';

type ChartMode = 'overview' | 'advanced';

/**
 * Official TradingView Live Widget Embed (Symbol Overview or Advanced Chart) for BIST:DOFRB.
 * Cleans up container on mode switch so React StrictMode never duplicates iframes.
 */
function TradingViewChart({ mode }: { mode: ChartMode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = '';

    const widgetHost = document.createElement('div');
    widgetHost.className = 'tradingview-widget-container__widget h-full w-full';
    el.appendChild(widgetHost);

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;

    if (mode === 'overview') {
      script.src =
        'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
      script.innerHTML = JSON.stringify({
        symbols: [['DOF Robotik Sanayi A.Ş.', 'BIST:DOFRB|1M']],
        chartOnly: false,
        width: '100%',
        height: '100%',
        locale: 'tr',
        colorTheme: 'dark',
        autosize: true,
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
        autosize: true,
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
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container h-[330px] w-full sm:h-[440px]"
    />
  );
}

/**
 * Official TradingView Live Technical Analysis Gauge for BIST:DOFRB.
 */
function TradingViewTechnicals() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = '';

    const widgetHost = document.createElement('div');
    widgetHost.className = 'tradingview-widget-container__widget h-full w-full';
    el.appendChild(widgetHost);

    const script = document.createElement('script');
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      interval: '1D',
      width: '100%',
      isTransparent: true,
      height: '100%',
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
  }, []);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container h-[330px] w-full sm:h-[440px]"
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
  const [chartMode, setChartMode] = useState<ChartMode>('overview');
  const [widgetsVisible, setWidgetsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Lazy-mount TradingView scripts only when user scrolls near this section (prevents route-click INP spikes)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || widgetsVisible) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setWidgetsVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '260px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [widgetsVisible]);

  return (
    <section
      ref={sectionRef}
      className="surface-cobalt relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#7ca6ff]">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
              <span>Borsa İstanbul Yıldız Pazar · Canlı Veri</span>
            </div>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.02em] text-[#ebf3ff] sm:text-4xl">
              <span className="font-mono text-[#7ca6ff]">DOFRB</span> Canlı Piyasa &amp; Halka Arz
            </h2>
          </div>

          {/* External Official Links */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Magnetic strength={0.2}>
              <a
                href="https://tr.tradingview.com/symbols/BIST-DOFRB/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CANLI"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/45 bg-[#0a2159] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ebf3ff] transition hover:bg-[#1945b8] hover:text-white active:scale-95"
              >
                TradingView
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
            <a
              href="https://tr.tradingview.com/symbols/BIST-DOFRB/technicals/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#040e28]/85 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b4ccff] transition hover:border-[#60a5fa]/50 hover:text-white"
            >
              Teknik Analiz
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://kap.org.tr/en/api/file/download/4028328d998eebe80199ecec2a91069f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#040e28]/85 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#b4ccff] transition hover:border-[#60a5fa]/50 hover:text-white"
            >
              KAP (7 Kasım 2025)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* ================================================================= */}
        {/* LIVE TRADINGVIEW TERMINAL (Chart + Live Technical Analysis Dial)  */}
        {/* ================================================================= */}
        <div className="overflow-hidden rounded-[26px] border border-[#60a5fa]/25 bg-[#030a1e] shadow-[0_28px_72px_rgba(1,5,18,0.88)]">
          {/* Terminal Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#05102b]/90 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#dbeafe]">
              <span className="font-bold text-white">BIST:DOFRB</span>
              <span className="text-white/25">|</span>
              <span className="text-[#8ba2c7]">DOF Robotik Sanayi A.Ş.</span>
            </div>

            {/* Chart Mode Switcher */}
            <div className="inline-flex rounded-full border border-white/[0.1] bg-[#020818] p-1">
              <button
                type="button"
                onClick={() => setChartMode('overview')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium transition ${
                  chartMode === 'overview'
                    ? 'bg-[#1945b8] text-white shadow-[0_0_14px_rgba(37,99,235,0.5)]'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Özet Grafik
              </button>
              <button
                type="button"
                onClick={() => setChartMode('advanced')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium transition ${
                  chartMode === 'advanced'
                    ? 'bg-[#1945b8] text-white shadow-[0_0_14px_rgba(37,99,235,0.5)]'
                    : 'text-[#8ba2c7] hover:text-white'
                }`}
              >
                <CandlestickChart className="h-3.5 w-3.5" />
                Mum Grafiği
              </button>
            </div>
          </div>

          {/* 2-Column Live TradingView Widgets (lazy-mounted on scroll near viewport) */}
          <div className="grid divide-y divide-white/[0.08] lg:grid-cols-[1.65fr_0.85fr] lg:divide-x lg:divide-y-0">
            <div className="min-w-0 bg-[#030a1e]">
              {widgetsVisible ? (
                <TradingViewChart mode={chartMode} />
              ) : (
                <div className="flex h-[330px] items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#7ca6ff]/60 sm:h-[440px]">
                  BIST:DOFRB Yükleniyor...
                </div>
              )}
            </div>
            <div className="min-w-0 bg-[#030a1e] p-2 sm:p-3">
              {widgetsVisible ? (
                <TradingViewTechnicals />
              ) : (
                <div className="flex h-[330px] items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#7ca6ff]/60 sm:h-[440px]">
                  Teknik Analiz...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* VERIFIED IPO & KAP ARCHITECTURAL DATA STRIP                       */}
        {/* ================================================================= */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-white/[0.08] py-5 sm:gap-0 sm:divide-x sm:divide-white/[0.08] sm:py-0 lg:grid-cols-4">
          {IPO_FACTS.map((item) => (
            <div
              key={item.k}
              className="sm:px-6 sm:py-5 first:sm:pl-0 last:lg:pr-0"
            >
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
