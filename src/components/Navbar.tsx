import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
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

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#050404]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="font-display text-lg tracking-[-0.01em] text-[#f2ede4] transition-opacity hover:opacity-80"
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
                  isActive ? 'text-[#f2ede4]' : 'text-[#f2ede4]/55 hover:text-[#f2ede4]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[1px] bg-[#f2ede4]" />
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
          className="inline-flex h-8 w-8 items-center justify-center border border-white/[0.12] text-[#f2ede4] md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav className="border-t border-white/[0.08] bg-[#050404] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `py-1.5 text-xs uppercase tracking-[0.2em] ${
                    isActive ? 'text-[#f2ede4]' : 'text-[#f2ede4]/60'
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
