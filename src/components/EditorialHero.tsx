import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Magnetic } from './MotionPrimitives';

/**
 * Full-viewport 2D editorial poster Hero faithfully recreating the MERTCAN cover:
 * - Deep midnight navy radial studio backdrop
 * - Layer 1 (Back): Solid ice-white condensed "MERTCAN" wordmark
 * - Layer 2 (Middle): Clean transparent cutout portrait of Mustafa Mertcan with seamless
 *   lower studio gradient feathering so his jacket dissolves naturally (never abruptly cut off)
 * - Layer 3 (Front): Crisp thin white outlined "MERTCAN" stroke slicing over his portrait
 * - Smooth motion/react entrance & subtle scroll parallax
 */
export function EditorialHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const radarY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const radarScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const scrollToContent = () => {
    const target = document.getElementById('hakkimda');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="Mustafa Mertcan — DOF Robotics Kurucusu"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#020818] text-[#eef3fb] select-none"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 68% 66% at 50% 48%, #123996 0%, #061847 42%, #020818 100%)',
      }}
    >
      {/* Subtle Concentric Radar Arcs behind portrait with differential parallax */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        style={{ y: radarY, scale: radarScale }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <circle cx="600" cy="420" r="240" fill="none" stroke="#60a5fa" strokeWidth="0.7" />
        <circle cx="600" cy="420" r="360" fill="none" stroke="#60a5fa" strokeWidth="0.6" strokeDasharray="4 6" />
        <circle cx="600" cy="420" r="490" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
      </motion.svg>

      {/* Top Minimal Corner Row */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 flex items-center justify-between px-4 pt-5 sm:px-12 sm:pt-10"
      >
        <p className="text-[11px] font-light tracking-[0.04em] text-[#eef3fb]/90 sm:text-base">
          DOF Robotics Kurucusu
        </p>

        <div className="flex items-center gap-6">
          <nav
            aria-label="Hızlı gezinme"
            className="hidden items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-[#eef3fb]/70 lg:flex"
          >
            <Link to="/dof-robotics" className="transition hover:text-white">
              DOF Robotics
            </Link>
            <Link to="/medya" className="transition hover:text-white">
              Medya
            </Link>
            <Link to="/hikaye" className="transition hover:text-white">
              Hikâye
            </Link>
            <Link to="/iletisim" className="transition hover:text-white">
              İletişim
            </Link>
          </nav>

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={scrollToContent}
              data-cursor="KEŞFET"
              aria-label="İçeriğe geç"
              className="group inline-flex items-center py-2 text-[#eef3fb]/90 transition hover:text-white"
            >
              <svg
                width="72"
                height="18"
                viewBox="0 0 72 18"
                fill="none"
                className="w-12 transition-transform duration-300 group-hover:translate-x-1.5 sm:w-[72px]"
              >
                <line x1="0" y1="9" x2="68" y2="9" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M61 2.5L68.5 9L61 15.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </Magnetic>
        </div>
      </motion.div>

      {/* Center Layered Poster Composition */}
      <div className="pointer-events-none relative flex flex-1 items-center justify-center">
        {/* Layer 1: Solid Ice-White MERTCAN behind Mustafa */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: textY }}
          className="font-poster relative z-0 -mt-14 w-full text-center text-[22.5vw] font-normal uppercase leading-[0.84] tracking-[0.01em] text-[#ebf3ff] sm:mt-0 sm:text-[22vw] lg:text-[20.5vw]"
        >
          <span className="inline-block scale-y-[1.12]">MERTCAN</span>
        </motion.h1>

        {/* Layer 2: Tightly-trimmed Cutout Portrait (bold & heroic on both mobile & desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{
            y: portraitY,
            scale: portraitScale,
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black 75%, rgba(0,0,0,0.65) 89%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, black 0%, black 75%, rgba(0,0,0,0.65) 89%, transparent 100%)',
          }}
          className="pointer-events-none absolute -bottom-2 left-1/2 z-10 flex h-[64svh] items-end justify-center -translate-x-1/2 sm:-bottom-3 sm:h-[78svh] lg:h-[85svh]"
        >
          <img
            src="/assets/mustafa-hero-cutout.png?v=2"
            alt="Mustafa Mertcan — DOF Robotics Kurucusu"
            className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_18px_45px_rgba(3,10,32,0.75)]"
          />
        </motion.div>

        {/* Layer 3: Crisp Outlined White Stroke MERTCAN cleanly IN FRONT of Mustafa */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: textY }}
          className="font-poster hero-wordmark-outline pointer-events-none absolute inset-x-0 z-20 -mt-14 w-full text-center text-[22.5vw] font-normal uppercase leading-[0.84] tracking-[0.01em] sm:mt-0 sm:text-[22vw] lg:text-[20.5vw]"
        >
          <span className="inline-block scale-y-[1.12]">MERTCAN</span>
        </motion.span>
      </div>

      {/* Smooth Studio Floor Gradient Feather so portrait melts gracefully into the bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#020818] via-[#020818]/65 to-transparent sm:h-44" />

      {/* Bottom Minimal Corner Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 flex items-end justify-between px-4 pb-6 sm:px-12 sm:pb-10"
      >
        <p className="text-[11px] font-light tracking-[0.04em] text-[#eef3fb]/90 sm:text-base">
          Mustafa Mertcan
        </p>
        <p className="text-[11px] font-light tracking-[0.04em] text-[#eef3fb]/90 sm:text-base">
          Duyguların Mühendisliği
        </p>
      </motion.div>
    </section>
  );
}
