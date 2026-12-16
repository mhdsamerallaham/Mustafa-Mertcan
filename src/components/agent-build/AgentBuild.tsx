import { useId, useRef, type ReactNode } from 'react';
import { useAgentTimeline } from './useAgentTimeline';
import { SelectionBox } from './SelectionBox';
import { AgentCursor } from './AgentCursor';

export interface AgentBuildProps {
  /** Optional stable identifier for this section */
  id?: string;
  /** Opt-in toggle for this individual section (defaults to true) */
  enabled?: boolean;
  children: ReactNode;
}

/**
 * Opt-in wrapper that adds a live Figma/Framer multi-agent build effect over any section.
 *
 * - Zero SEO/DOM/layout mutation: children remain real & visible in normal document flow (CLS = 0).
 * - Removing <AgentBuild> restores the exact original section with zero side effects.
 * - Single <svg aria-hidden="true"> overlay with z-20 (strictly below Navbar & Modal z-40).
 */
export function AgentBuild({ id, enabled = true, children }: AgentBuildProps) {
  const autoId = useId();
  const sectionId = id ?? autoId;
  const containerRef = useRef<HTMLDivElement>(null);
  const frame = useAgentTimeline(sectionId, containerRef, enabled);

  return (
    <div ref={containerRef} className="relative">
      {children}

      {frame.active && frame.containerWidth > 0 && frame.containerHeight > 0 && (
        <svg
          aria-hidden="true"
          data-agent-overlay="true"
          width={frame.containerWidth}
          height={frame.containerHeight}
          viewBox={`0 0 ${frame.containerWidth} ${frame.containerHeight}`}
          className="pointer-events-none absolute inset-0 z-20 overflow-visible"
        >
          {/* Section outer guide frame (desktop only) */}
          {frame.showGuides && (
            <rect
              x={0.5}
              y={0.5}
              width={Math.max(0, frame.containerWidth - 1)}
              height={Math.max(0, frame.containerHeight - 1)}
              fill="none"
              stroke="rgba(59, 130, 246, 0.16)"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
          )}

          {frame.blocks.map((block) => (
            <SelectionBox
              key={block.id}
              block={block}
              containerWidth={frame.containerWidth}
              containerHeight={frame.containerHeight}
              showGuides={frame.showGuides}
              isMobile={frame.isMobile}
            />
          ))}

          {frame.cursors.map((cursor) => (
            <AgentCursor key={cursor.agent.id} cursor={cursor} />
          ))}
        </svg>
      )}
    </div>
  );
}
