import type { CSSProperties } from 'react';
import { usePortfolioStore } from '../store/usePortfolioStore';

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delayMs?: number;
}

/**
 * Letter-by-letter staggered mask reveal typography (Bodoni Moda).
 * Automatically falls back to instant display when prefers-reduced-motion is active.
 */
export function KineticHeading({
  text,
  as: Tag = 'h1',
  className = '',
  delayMs = 0,
}: KineticHeadingProps) {
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);

  if (reducedMotion) {
    return <Tag className={`font-display ${className}`}>{text}</Tag>;
  }

  return (
    <Tag className={`font-display ${className}`} aria-label={text}>
      {Array.from(text).map((char, idx) => {
        const style: CSSProperties = {
          animationDelay: `${delayMs + idx * 28}ms`,
        };
        return (
          <span key={`${char}-${idx}`} className="kinetic-mask" aria-hidden="true">
            <span className="kinetic-char" style={style}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
