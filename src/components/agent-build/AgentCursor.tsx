import type { AgentCursorState } from './useAgentTimeline';

interface AgentCursorProps {
  cursor: AgentCursorState;
}

/**
 * Pure SVG Figma/Framer-style agent cursor + colored name pill rendered inside the
 * single overlay <svg>. Supports both pointer arrow and text I-beam (Copy Agent).
 */
export function AgentCursor({ cursor }: AgentCursorProps) {
  const { agent, x, y, opacity, isTyping } = cursor;
  if (opacity <= 0.01) return null;

  const useIBeam = agent.cursor === 'ibeam' || isTyping;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
      opacity={opacity}
      style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.68))' }}
    >
      {useIBeam ? (
        /* Crisp I-Beam text-editing cursor */
        <g>
          <path
            d="M -4 -9 L 4 -9 M 0 -9 L 0 9 M -4 9 L 4 9"
            stroke="#ffffff"
            strokeWidth={3.2}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M -4 -9 L 4 -9 M 0 -9 L 0 9 M -4 9 L 4 9"
            stroke={agent.color}
            strokeWidth={1.6}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        /* Classic Figma/Framer vector pointer cursor */
        <path
          d="M 0 0 L 0 17 L 4.6 13.2 L 7.8 20 L 10.6 18.6 L 7.4 11.8 L 13 11.4 Z"
          fill={agent.color}
          stroke="#ffffff"
          strokeWidth={1.35}
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}
