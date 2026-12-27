import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScreenModal } from './components/ScreenModal';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { CustomCursor } from './components/CustomCursor';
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

/**
 * Silky executive page transition wrapper with subtle vertical glide & blur-to-sharp reveal.
 */
function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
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
    </AnimatePresence>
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
