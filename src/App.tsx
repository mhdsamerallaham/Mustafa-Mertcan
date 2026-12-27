import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScreenModal } from './components/ScreenModal';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';
import { usePortfolioStore } from './store/usePortfolioStore';
import { fetchVisitsSummary, recordPageVisit } from './lib/api';

const DofRoboticsPage = lazy(() =>
  import('./pages/DofRoboticsPage').then((m) => ({ default: m.DofRoboticsPage })),
);
const MediaPage = lazy(() =>
  import('./pages/MediaPage').then((m) => ({ default: m.MediaPage })),
);
const StoryPage = lazy(() =>
  import('./pages/StoryPage').then((m) => ({ default: m.StoryPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}

/**
 * Non-blocking enter-only page reveal (avoids AnimatePresence mode="wait" synchronous exit/re-layout INP spikes).
 */
function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function RouteFallback() {
  return <div className="min-h-[100svh] bg-[#020818]" aria-busy="true" />;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/dof-robotics"
          element={
            <PageTransition>
              <DofRoboticsPage />
            </PageTransition>
          }
        />
        <Route
          path="/medya"
          element={
            <PageTransition>
              <MediaPage />
            </PageTransition>
          }
        />
        <Route
          path="/hikaye"
          element={
            <PageTransition>
              <StoryPage />
            </PageTransition>
          }
        />
        <Route
          path="/iletisim"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
      </Routes>
    </Suspense>
  );
}

function AppShell() {
  const setScreenCounts = usePortfolioStore((s) => s.setScreenCounts);

  useEffect(() => {
    recordPageVisit();
    fetchVisitsSummary().then((res) => setScreenCounts(res.screenCounts));
  }, [setScreenCounts]);

  return (
    <div className="min-h-screen bg-[#020818] text-[#eef3fb]">
      <ScrollToTopOnRoute />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />
      <ScreenModal />

      <AnimatedRoutes />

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
