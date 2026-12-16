import { AGENT_BUILD_CONFIG } from './config';
import type { BlockRenderState } from './useAgentTimeline';

interface SelectionBoxProps {
  block: BlockRenderState;
  containerWidth: number;
  containerHeight: number;
  showGuides: boolean;
}

const HANDLE_SIZE = 6;

/**
 * Pure SVG primitives rendered inside the single <svg> overlay layer:
 * - Dashed semi-transparent wireframe box (Phase a)
 * - Crisp blue selection frame + 4 square corner handles + top dimension pill (Phase b)
 * - Thin 30%-opacity blue horizontal & vertical alignment guide lines (desktop only)
 */
export function SelectionBox({
  block,
  containerWidth,
  containerHeight,
  showGuides,
}: SelectionBoxProps) {
  const { x, y, width, height, wireframeAlpha, selectionAlpha, guideAlpha } = block;
  const dimLabel = `${Math.round(width)} × ${Math.round(height)}`;
  const pillW = Math.max(58, dimLabel.length * 6.4 + 12);
  const pillH = 18;
  const pillX = Math.max(2, Math.min(containerWidth - pillW - 2, x));
  const pillY = y > 22 ? y - pillH - 4 : y + 4;
  const halfH = HANDLE_SIZE / 2;

  return (
    <g>
      {/* Thin blue horizontal & vertical alignment guide lines */}
      {showGuides && guideAlpha > 0.01 && (
        <g opacity={guideAlpha}>
          <line
            x1={0}
            y1={y}
            x2={containerWidth}
            y2={y}
            stroke={AGENT_BUILD_CONFIG.guideColor}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <line
            x1={0}
            y1={y + height}
            x2={containerWidth}
            y2={y + height}
            stroke={AGENT_BUILD_CONFIG.guideColor}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <line
            x1={x}
            y1={0}
            x2={x}
            y2={containerHeight}
            stroke={AGENT_BUILD_CONFIG.guideColor}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <line
            x1={x + width}
            y1={0}
            x2={x + width}
            y2={containerHeight}
            stroke={AGENT_BUILD_CONFIG.guideColor}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        </g>
      )}

      {/* Phase (a): Dashed semi-transparent wireframe skeleton */}
      {wireframeAlpha > 0.01 && (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={3}
          fill={AGENT_BUILD_CONFIG.wireframeFill}
          stroke={AGENT_BUILD_CONFIG.wireframeColor}
          strokeWidth={1}
          strokeDasharray="5 4"
          opacity={wireframeAlpha}
        />
      )}

      {/* Phase (b): Blue selection frame + 4 square corner handles + dimension badge */}
      {selectionAlpha > 0.01 && (
        <g opacity={selectionAlpha}>
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill="rgba(59, 130, 246, 0.05)"
            stroke={AGENT_BUILD_CONFIG.selectionColor}
            strokeWidth={1.25}
          />

          {/* 4 corner resize handles */}
          <rect
            x={x - halfH}
            y={y - halfH}
            width={HANDLE_SIZE}
            height={HANDLE_SIZE}
            fill="#ffffff"
            stroke={AGENT_BUILD_CONFIG.selectionColor}
            strokeWidth={1.25}
          />
          <rect
            x={x + width - halfH}
            y={y - halfH}
            width={HANDLE_SIZE}
            height={HANDLE_SIZE}
            fill="#ffffff"
            stroke={AGENT_BUILD_CONFIG.selectionColor}
            strokeWidth={1.25}
          />
          <rect
            x={x - halfH}
            y={y + height - halfH}
            width={HANDLE_SIZE}
            height={HANDLE_SIZE}
            fill="#ffffff"
            stroke={AGENT_BUILD_CONFIG.selectionColor}
            strokeWidth={1.25}
          />
          <rect
            x={x + width - halfH}
            y={y + height - halfH}
            width={HANDLE_SIZE}
            height={HANDLE_SIZE}
            fill="#ffffff"
            stroke={AGENT_BUILD_CONFIG.selectionColor}
            strokeWidth={1.25}
          />

          {/* Dimension label pill (e.g., "720 × 48") */}
          <rect
            x={pillX}
            y={pillY}
            width={pillW}
            height={pillH}
            rx={3}
            fill={AGENT_BUILD_CONFIG.selectionColor}
          />
          <text
            x={pillX + pillW / 2}
            y={pillY + 12.5}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={10}
            fontWeight={600}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {dimLabel}
          </text>
        </g>
      )}
    </g>
  );
}
