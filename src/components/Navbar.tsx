import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/dof-robotics', label: 'DOF Robotics' },
  { to: '/medya', label: 'Medya & Yazılar' },
  { to: '/hikaye', label: 'Diplomasi & Hikâye' },
  { to: '/iletisim', label: 'İletişim' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const visible = !isHome || scrolledPastHero || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#020818]/85 backdrop-blur-md transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="font-display text-lg tracking-[-0.01em] text-[#eef3fb] transition-opacity hover:opacity-80"
        >
          Mustafa Mertcan
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Ana gezinme" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#eef3fb]/60 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[1px] bg-[#7bb4ea]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menüyü aç/kapat"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#061538]/80 text-[#eef3fb] transition active:scale-95 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav className="border-t border-white/[0.08] bg-[#020818]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] transition ${
                    isActive
                      ? 'border border-[#60a5fa]/35 bg-[#0c2259]/75 text-white'
                      : 'text-[#9eb6dc] hover:bg-white/[0.04] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
