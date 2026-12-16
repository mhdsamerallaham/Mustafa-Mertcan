import { Link } from 'react-router-dom';
import { PROFILE_META } from '../data/screens';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050404] py-14 text-[#f2ede4]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 sm:flex-row sm:items-end sm:px-8">
        <div className="space-y-2">
          <p className="font-display text-2xl">{PROFILE_META.name}</p>
          <p className="text-xs text-[#f2ede4]/55">{PROFILE_META.role}</p>
          <p className="text-xs text-[#f2ede4]/40">{PROFILE_META.location}</p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.18em] text-[#f2ede4]/60">
          <Link to="/dof-robotics" className="transition hover:text-[#f2ede4]">DOF Robotics</Link>
          <Link to="/medya" className="transition hover:text-[#f2ede4]">Medya</Link>
          <Link to="/hikaye" className="transition hover:text-[#f2ede4]">Hikâye</Link>
          <Link to="/iletisim" className="transition hover:text-[#f2ede4]">İletişim</Link>
        </div>
      </div>
    </footer>
  );
}
