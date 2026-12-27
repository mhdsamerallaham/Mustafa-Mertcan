import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { PROFILE_META } from '../data/screens';

export function Footer() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState({ x: 50, y: 42, active: false });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y, active: true });
  }

  function handleMouseLeave() {
    setCursor((prev) => ({ ...prev, active: false }));
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#020612] text-[#ebf3ff]">
      {/* =================================================================== */}
      {/* TOP SCULPTED CHROME-COBALT WORDMARK (Resend-style Interactive Rim)  */}
      {/* =================================================================== */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto max-w-6xl select-none px-4 pt-10 sm:px-8 sm:pt-20"
      >
        <div className="relative overflow-hidden">
          <svg
            viewBox="0 0 1120 230"
            role="img"
            aria-label="MERTCAN"
            className="block w-full overflow-visible"
          >
            <defs>
              {/* Sculpted dark obsidian-metallic fill */}
              <linearGradient id="footerWordFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#122657" stopOpacity="0.95" />
                <stop offset="32%" stopColor="#07122e" stopOpacity="0.98" />
                <stop offset="70%" stopColor="#03091a" stopOpacity="1" />
                <stop offset="100%" stopColor="#01040d" stopOpacity="1" />
              </linearGradient>

              {/* Permanent subtle bevel rim */}
              <linearGradient id="footerStaticRim" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.55" />
                <stop offset="48%" stopColor="#2563eb" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#040d24" stopOpacity="0.05" />
              </linearGradient>

              {/* Cursor-reactive specular neon cobalt rim light */}
              <radialGradient
                id="footerCursorRim"
                cx={`${cursor.x}%`}
                cy={`${cursor.y}%`}
                r={cursor.active ? '26%' : '20%'}
              >
                <stop offset="0%" stopColor="#f0f9ff" stopOpacity={cursor.active ? '1' : '0.45'} />
                <stop offset="42%" stopColor="#60a5fa" stopOpacity={cursor.active ? '0.85' : '0.2'} />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
              </radialGradient>

              <filter id="footerRimGlow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 1: Sculpted obsidian body + permanent metallic bevel */}
            <text
              x="560"
              y="206"
              textAnchor="middle"
              fill="url(#footerWordFill)"
              stroke="url(#footerStaticRim)"
              strokeWidth="2.4"
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontWeight: 800,
                fontSize: '214px',
                letterSpacing: '-0.03em',
              }}
            >
              MERTCAN
            </text>

            {/* Layer 2: Inner dark chamfer shadow for 3D embossed depth */}
            <text
              x="560"
              y="209"
              textAnchor="middle"
              fill="none"
              stroke="rgba(1, 5, 16, 0.85)"
              strokeWidth="4"
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontWeight: 800,
                fontSize: '214px',
                letterSpacing: '-0.03em',
              }}
            >
              MERTCAN
            </text>

            {/* Layer 3: Cursor-tracking illuminated neon ice-cobalt specular rim */}
            <text
              x="560"
              y="206"
              textAnchor="middle"
              fill="none"
              stroke="url(#footerCursorRim)"
              strokeWidth="3.2"
              filter="url(#footerRimGlow)"
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontWeight: 800,
                fontSize: '214px',
                letterSpacing: '-0.03em',
              }}
            >
              MERTCAN
            </text>
          </svg>

          {/* Bottom horizon shelf fade (clips the base of the letters just like Resend) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#020612] via-[#020612]/90 to-transparent sm:h-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#60a5fa]/35 to-transparent"
          />
        </div>
      </div>

      {/* =================================================================== */}
      {/* LOWER MULTI-COLUMN EXECUTIVE DIRECTORY                              */}
      {/* =================================================================== */}
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Left Identity, Address, Live BIST Status Pill & Social Circles */}
          <div className="space-y-5 md:col-span-4">
            <div className="space-y-1 text-xs leading-relaxed text-[#8ba2c7]">
              <p className="font-medium text-[#dbe8ff]">{PROFILE_META.name}</p>
              <p>İstanbul İhtisas Serbest Bölgesi</p>
              <p>Yeşilköy, İstanbul · Türkiye</p>
            </div>

            {/* Resend-style Live Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#06112b]/90 px-3.5 py-1.5 text-[11px] font-medium text-[#b4ccff]">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
              <span>BIST: DOFRB · Yıldız Pazar</span>
            </div>

            {/* Minimal Circular Social Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/mustafamertcan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#050f28] text-[#9eb6dc] transition hover:border-[#60a5fa]/60 hover:bg-[#0c2259] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/mustafamertcan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#050f28] text-[#9eb6dc] transition hover:border-[#60a5fa]/60 hover:bg-[#0c2259] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE_META.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#050f28] text-[#9eb6dc] transition hover:border-[#60a5fa]/60 hover:bg-[#0c2259] hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 4 Structured Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            {/* Column 1: Keşfet */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#ebf3ff]">Keşfet</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#8ba2c7]">
                <li>
                  <Link to="/" className="transition hover:text-white">
                    Ana Sayfa
                  </Link>
                </li>
                <li>
                  <Link to="/hikaye" className="transition hover:text-white">
                    Hikâye
                  </Link>
                </li>
                <li>
                  <Link to="/dof-robotics" className="transition hover:text-white">
                    DOF Robotics
                  </Link>
                </li>
                <li>
                  <Link to="/medya" className="transition hover:text-white">
                    Medya &amp; Arşiv
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Kurumsal */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#ebf3ff]">Kurumsal</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#8ba2c7]">
                <li>
                  <a
                    href="https://dofrobotics.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    DOF Robotics
                  </a>
                </li>
                <li>
                  <Link to="/dof-robotics" className="transition hover:text-white">
                    DOFRB Halka Arz
                  </Link>
                </li>
                <li>
                  <a
                    href={PROFILE_META.links.deik}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    DEİK Türkiye–Portekiz
                  </a>
                </li>
                <li>
                  <Link to="/hikaye" className="transition hover:text-white">
                    TEPEA
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Yayınlar */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#ebf3ff]">Yayınlar</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#8ba2c7]">
                <li>
                  <Link to="/medya" className="transition hover:text-white">
                    NTV Dijital Beyin
                  </Link>
                </li>
                <li>
                  <a
                    href={PROFILE_META.links.dunya}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    Dünya · 16 Köşe
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE_META.links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    YouTube Kanalı
                  </a>
                </li>
                <li>
                  <Link to="/medya" className="transition hover:text-white">
                    Basın Seçkisi
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: İletişim */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.04em] text-[#ebf3ff]">İletişim</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#8ba2c7]">
                <li>
                  <Link to="/iletisim" className="transition hover:text-white">
                    Ziyaretçi Defteri
                  </Link>
                </li>
                <li>
                  <Link to="/iletisim" className="transition hover:text-white">
                    Resmî Kanallar
                  </Link>
                </li>
                <li>
                  <Link to="/iletisim" className="transition hover:text-white">
                    Konuşma &amp; Basın
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2.5 border-t border-white/[0.06] pt-6 text-center text-[11px] text-[#6d84ab] sm:mt-12 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Mustafa Mertcan. Tüm hakları saklıdır.</p>
          <p className="font-mono tracking-[0.14em] text-[#7ca6ff]/70">
            DUYGULARIN MÜHENDİSLİĞİ · WHAT&apos;S NEXT?
          </p>
        </div>
      </div>
    </footer>
  );
}
