import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScreenModal } from './components/ScreenModal';
import { Preloader } from './components/Preloader';
import { HomePage } from './pages/HomePage';
import { DofRoboticsPage } from './pages/DofRoboticsPage';
import { MediaPage } from './pages/MediaPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';
import { usePortfolioStore } from './store/usePortfolioStore';
import { fetchVisitsSummary, recordPageVisit } from './lib/api';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const setIsMobile = usePortfolioStore((s) => s.setIsMobile);
  const setScroll = usePortfolioStore((s) => s.setScroll);
  const setScreenCounts = usePortfolioStore((s) => s.setScreenCounts);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mqMotion.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMotion.addEventListener('change', onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    recordPageVisit();
    fetchVisitsSummary().then((res) => setScreenCounts(res.screenCounts));

    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', checkMobile);
    };
  }, [setReducedMotion, setIsMobile, setScreenCounts]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const velocity = lenis.velocity / 38;
      setScroll(progress, velocity);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [setScroll]);

  return (
    <div className="min-h-screen bg-[#050404] text-[#f2ede4]">
      <ScrollToTopOnRoute />
      <Preloader />
      <Navbar />
      <ScreenModal />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dof-robotics" element={<DofRoboticsPage />} />
        <Route path="/medya" element={<MediaPage />} />
        <Route path="/hikaye" element={<StoryPage />} />
        <Route path="/iletisim" element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
