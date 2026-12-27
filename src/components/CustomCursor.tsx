import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

/**
 * Ultra-lightweight desktop-only custom cursor (zero React re-renders during movement,
 * zero backdrop-blur compositor thrashing, pure GPU transform).
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const visibleRef = useRef(false);
  const labelRef = useRef<string | null>(null);
  const interactiveRef = useRef(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = cursorEl ? cursorEl.getAttribute('data-cursor') : null;
      const nextInteractive = nextLabel
        ? true
        : Boolean(target?.closest('a, button, [role="button"]'));

      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
      if (nextInteractive !== interactiveRef.current) {
        interactiveRef.current = nextInteractive;
        setIsInteractive(nextInteractive);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: ringX, y: ringY }}
      className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 will-change-transform transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-150 ${
          label
            ? 'h-8 border-[#93c5fd]/80 bg-[#0a2159]/95 px-3.5 shadow-[0_0_18px_rgba(56,189,248,0.4)]'
            : isInteractive
              ? 'h-9 w-9 border-[#93c5fd]/70 bg-[#1945b8]/20'
              : 'h-6 w-6 border-[#7ca6ff]/40 bg-transparent'
        }`}
      >
        {label ? (
          <span className="whitespace-nowrap font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#ebf3ff]">
            {label}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-[#e0f2fe]" />
        )}
      </div>
    </motion.div>
  );
}
