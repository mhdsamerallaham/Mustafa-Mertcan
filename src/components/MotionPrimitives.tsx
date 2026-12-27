import { useRef, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'motion/react';

/**
 * Thin cobalt top scroll progress indicator powered by motion/react spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#2563eb] via-[#38bdf8] to-[#1d4ed8] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
    />
  );
}

/**
 * Magnetic micro-interaction wrapper: subtly pulls buttons/pills toward the pointer
 * with tactile spring physics on desktop hover.
 */
export function Magnetic({
  children,
  className = '',
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Lightweight luminous architectural hairline seam bridging two HomePage sections.
 * Uses one-shot whileInView (zero continuous scroll listeners).
 */
export function SectionBridge() {
  return (
    <div aria-hidden="true" className="relative z-20 h-px w-full overflow-hidden bg-white/[0.05]">
      <motion.div
        initial={{ scaleX: 0.15, opacity: 0.25 }}
        whileInView={{ scaleX: 1, opacity: 0.85 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto h-full w-full origin-center bg-gradient-to-r from-transparent via-[#60a5fa] to-transparent"
      />
    </div>
  );
}

/**
 * Scroll-linked gentle depth reveal for major page sections.
 */
export function SectionStage({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.72, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

/**
 * Smooth scroll-triggered entrance animation (motion.dev spring/ease style).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  const initial =
    direction === 'left'
      ? { opacity: 0, x: -24 }
      : direction === 'right'
        ? { opacity: 0, x: 24 }
        : direction === 'scale'
          ? { opacity: 0, scale: 0.94 }
          : { opacity: 0, y: 22 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container & item primitives for bento grids and card lists.
 */
export function StaggerGrid({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature geometric dot-matrix accent matching the cobalt/ice-white editorial system.
 */
export function DotMatrix({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  const dots = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      dots.push(<circle key={`${r}-${c}`} cx={c * 10 + 4} cy={r * 10 + 4} r={2} fill={color} />);
    }
  }
  return (
    <svg aria-hidden="true" width="68" height="38" viewBox="0 0 68 38" className={className}>
      {dots}
    </svg>
  );
}
