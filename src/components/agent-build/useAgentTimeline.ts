import { useEffect, useRef, useState } from 'react';
import {
  AGENT_BUILD_CONFIG,
  AGENT_PROFILES,
  getAgentFxSnapshot,
  isAgentFxGloballyEnabled,
  setSectionBuilding,
  subscribeAgentFx,
  type AgentProfile,
} from './config';

export interface MeasuredBlock {
  id: number;
  el: HTMLElement;
  x: number;
  y: number;
  width: number;
  height: number;
  isText: boolean;
  startP: number;
  endP: number;
  agentIndex: number;
}

export interface BlockRenderState {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  wireframeAlpha: number;
  selectionAlpha: number;
  guideAlpha: number;
  agentColor: string;
}

export interface AgentCursorState {
  agent: AgentProfile;
  x: number;
  y: number;
  opacity: number;
  isTyping: boolean;
}

export interface AgentTimelineFrame {
  containerWidth: number;
  containerHeight: number;
  blocks: BlockRenderState[];
  cursors: AgentCursorState[];
  showGuides: boolean;
  isMobile: boolean;
  active: boolean;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function cubicBezier(
  t: number,
  p0x: number,
  p0y: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  p3x: number,
  p3y: number
): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0x + 3 * uu * t * p1x + 3 * u * tt * p2x + ttt * p3x,
    y: uuu * p0y + 3 * uu * t * p1y + 3 * u * tt * p2y + ttt * p3y,
  };
}

/**
 * Discovers semantic content blocks inside the wrapped section without modifying DOM or SEO markup.
 * Avoids selecting nested children of an already-selected card/link block.
 */
function discoverSectionBlocks(container: HTMLElement): HTMLElement[] {
  const candidates = Array.from(
    container.querySelectorAll<HTMLElement>(
      '[data-agent-block], h1, h2, h3, p, a, button, img'
    )
  );

  const selected: HTMLElement[] = [];
  for (const el of candidates) {
    if (el.closest('[data-agent-overlay="true"]')) continue;
    // Skip elements nested inside an already-selected link/card block
    if (selected.some((parent) => parent.contains(el))) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 24 || rect.height < 14) continue;
    selected.push(el);
    if (selected.length >= AGENT_BUILD_CONFIG.maxBlocksPerSection) break;
  }

  return selected;
}

function clearElementStyles(el: HTMLElement) {
  el.style.opacity = '';
  el.style.transform = '';
  el.style.filter = '';
  el.style.willChange = '';
}

export function useAgentTimeline(
  sectionId: string,
  containerRef: React.RefObject<HTMLDivElement | null>,
  enabledProp: boolean
): AgentTimelineFrame {
  const [frame, setFrame] = useState<AgentTimelineFrame>({
    containerWidth: 0,
    containerHeight: 0,
    blocks: [],
    cursors: [],
    showGuides: false,
    isMobile: false,
    active: false,
  });

  const blocksRef = useRef<MeasuredBlock[]>([]);
  const containerSizeRef = useRef({ width: 0, height: 0 });
  const inViewRef = useRef(false);
  const smoothedProgressRef = useRef(0);
  const lastRenderedHashRef = useRef('');

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const globalEnabled = isAgentFxGloballyEnabled();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowEnd =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= AGENT_BUILD_CONFIG.lowEndConcurrencyThreshold;

    const resetAllBlocks = () => {
      for (const b of blocksRef.current) {
        clearElementStyles(b.el);
      }
      setSectionBuilding(sectionId, false, 0);
      setFrame((prev) =>
        prev.active
          ? {
              containerWidth: containerSizeRef.current.width,
              containerHeight: containerSizeRef.current.height,
              blocks: [],
              cursors: [],
              showGuides: false,
              isMobile: false,
              active: false,
            }
          : prev
      );
    };

    if (!enabledProp || !globalEnabled || getAgentFxSnapshot().stopped) {
      resetAllBlocks();
      return;
    }

    const measure = () => {
      const cRect = container.getBoundingClientRect();
      containerSizeRef.current = { width: cRect.width, height: cRect.height };

      const isMobile = window.innerWidth < 768;
      const agentCount = isLowEnd
        ? 0
        : isMobile
          ? AGENT_BUILD_CONFIG.mobileMaxAgents
          : AGENT_BUILD_CONFIG.desktopMaxAgents;

      const elements = discoverSectionBlocks(container);
      const total = Math.max(1, elements.length);
      const span = AGENT_BUILD_CONFIG.blockWindowSpan;
      const maxStart = Math.max(0.05, 0.86 - span);

      let nonTextCounter = 0;

      blocksRef.current = elements.map((el, idx) => {
        const r = el.getBoundingClientRect();
        const tag = el.tagName.toLowerCase();
        const isText = tag === 'p' || tag === 'h1' || tag === 'h2' || tag === 'h3';

        // Assign Copy Agent (index 1, I-beam) to text blocks; rotate other agents across layout/cards/buttons
        let agentIndex = 0;
        if (agentCount > 1) {
          if (isText && idx % 2 === 1) {
            agentIndex = 1; // Copy Agent (I-beam)
          } else {
            const poolIndices = [0, 2, 3, 4].filter((i) => i < agentCount);
            agentIndex = poolIndices[nonTextCounter % poolIndices.length] ?? 0;
            nonTextCounter++;
          }
        }

        // Slight parallel staggering so 2-3 agents visibly work simultaneously
        const startP = total === 1 ? 0.05 : (idx / (total - 1)) * maxStart;
        return {
          id: idx,
          el,
          x: r.left - cRect.left,
          y: r.top - cRect.top,
          width: r.width,
          height: r.height,
          isText,
          startP,
          endP: Math.min(0.92, startP + span),
          agentIndex,
        };
      });
    };

    measure();

    const resizeObserver = new ResizeObserver(() => {
      measure();
    });
    resizeObserver.observe(container);

    const onWindowResize = () => measure();
    window.addEventListener('resize', onWindowResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId === 0 && !getAgentFxSnapshot().stopped) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = Boolean(entry?.isIntersecting);
        if (inViewRef.current) {
          startLoop();
        } else {
          stopLoop();
          setSectionBuilding(sectionId, false, 0);
        }
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    intersectionObserver.observe(container);

    const unsubscribeSession = subscribeAgentFx(() => {
      if (getAgentFxSnapshot().stopped) {
        stopLoop();
        resetAllBlocks();
      }
    });

    const tick = (now: number) => {
      if (!inViewRef.current || getAgentFxSnapshot().stopped) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const cRect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const isMobile = window.innerWidth < 768;

      // Balanced medium scroll scrub speed (tuned separately for thumb-scroll on mobile)
      const travelDistance = isMobile
        ? Math.max(vh * 0.72, Math.min(vh * 1.05, cRect.height * 0.68 + vh * 0.28))
        : Math.max(vh * 0.85, Math.min(vh * 1.2, cRect.height * 0.78 + vh * 0.36));
      let rawProgress = clamp01((vh * 0.94 - cRect.top) / travelDistance);

      // Ensure the final section near page bottom can always finish cleanly to 1.0
      const distFromPageBottom =
        document.documentElement.scrollHeight - (window.scrollY + vh);
      if (distFromPageBottom < 64 && rawProgress > 0.3) {
        const bottomBoost = clamp01(1 - distFromPageBottom / 64);
        rawProgress = Math.max(rawProgress, 0.55 + bottomBoost * 0.45);
      }

      // Smooth balanced damping both forward and backward
      const dampRate = reducedMotion ? 13 : 10.5;
      const lerpAlpha = 1 - Math.exp(-dampRate * dt);
      smoothedProgressRef.current += (rawProgress - smoothedProgressRef.current) * lerpAlpha;
      const p = smoothedProgressRef.current;

      const maxAgents = isLowEnd
        ? 0
        : isMobile
          ? AGENT_BUILD_CONFIG.mobileMaxAgents
          : AGENT_BUILD_CONFIG.desktopMaxAgents;

      const isBuildingNow = p > 0.015 && p < 0.975;
      setSectionBuilding(sectionId, isBuildingNow, maxAgents);

      const blocks = blocksRef.current;
      const renderBlocks: BlockRenderState[] = [];

      // Track agent waypoints for smooth cubic Bezier gliding between blocks
      const agentBlocks = new Map<number, MeasuredBlock[]>();

      for (const b of blocks) {
        const localP = clamp01((p - b.startP) / Math.max(0.001, b.endP - b.startP));

        // Phase timings inside each block:
        // 0.00..0.32 -> (a) Wireframe skeleton box
        // 0.20..0.72 -> (b) Blue selection frame + 4 corner handles + dimension label + guide lines
        // 0.42..0.95 -> (d) Real content materializes: blur(8px)->0, opacity 0->1, y 12px->0
        const wireframeAlpha =
          smoothstep(0.0, 0.14, localP) * (1 - smoothstep(0.45, 0.68, localP));
        const selectionAlpha =
          smoothstep(0.18, 0.34, localP) * (1 - smoothstep(0.72, 0.96, localP));
        const guideAlpha = !isLowEnd
          ? smoothstep(0.22, 0.36, localP) * (1 - smoothstep(0.56, 0.74, localP))
          : 0;
        const contentReveal = smoothstep(0.42, 0.94, localP);

        // Apply GPU-only styles directly to DOM block (zero layout shift / CLS = 0)
        if (p >= 0.985 || contentReveal >= 0.999) {
          clearElementStyles(b.el);
        } else {
          const opacity = 0.06 + contentReveal * 0.94;
          const blurPx = (1 - contentReveal) * 4.5;
          const translateY = (1 - contentReveal) * 12;

          b.el.style.willChange = 'transform, opacity';
          b.el.style.opacity = opacity.toFixed(2);
          b.el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
          b.el.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(1)}px)` : '';
        }

        if (!isLowEnd && (wireframeAlpha > 0.01 || selectionAlpha > 0.01 || guideAlpha > 0.01)) {
          renderBlocks.push({
            id: b.id,
            x: b.x,
            y: b.y,
            width: b.width,
            height: b.height,
            wireframeAlpha,
            selectionAlpha,
            guideAlpha,
            agentColor: AGENT_PROFILES[b.agentIndex]?.color ?? AGENT_BUILD_CONFIG.selectionColor,
          });
        }

        if (maxAgents > 0) {
          const list = agentBlocks.get(b.agentIndex) ?? [];
          list.push(b);
          agentBlocks.set(b.agentIndex, list);
        }
      }

      // Compute multi-agent Bezier cursor trajectories + graceful right-edge exit at end of section
      const cursors: AgentCursorState[] = [];
      const cw = containerSizeRef.current.width;
      const ch = containerSizeRef.current.height;
      const exitT = smoothstep(0.87, 0.985, p);

      if (maxAgents > 0 && isBuildingNow) {
        for (let aIdx = 0; aIdx < maxAgents; aIdx++) {
          const assigned = agentBlocks.get(aIdx);
          if (!assigned || assigned.length === 0) continue;

          const profile = AGENT_PROFILES[aIdx];
          // Find current or next target block for this agent
          let activeIdx = 0;
          for (let i = 0; i < assigned.length; i++) {
            if (p >= assigned[i].startP - 0.04) {
              activeIdx = i;
            }
          }

          const target = assigned[activeIdx];
          const prev = activeIdx > 0 ? assigned[activeIdx - 1] : null;

          const fromX = prev ? prev.x + prev.width * 0.65 : (aIdx % 2 === 0 ? -48 : cw + 48);
          const fromY = prev ? prev.y + prev.height * 0.5 : Math.max(24, target.y - 40);

          const toX = target.x + target.width * (profile.cursor === 'ibeam' ? 0.35 : 0.72);
          const toY = target.y + target.height * 0.52;

          // Smooth cubic Bezier travel into the target block
          const travelP = smoothstep(target.startP - 0.04, target.startP + (target.endP - target.startP) * 0.52, p);
          const ctrl1X = fromX + (toX - fromX) * 0.25 + (aIdx % 2 === 0 ? 46 : -46);
          const ctrl1Y = fromY - 38;
          const ctrl2X = fromX + (toX - fromX) * 0.75 + (aIdx % 2 === 0 ? -34 : 34);
          const ctrl2Y = toY + 26;

          const pos = cubicBezier(travelP, fromX, fromY, ctrl1X, ctrl1Y, ctrl2X, ctrl2Y, toX, toY);

          // Subtle typing micro-sweep for Copy Agent (I-beam) while building text
          const isTyping = profile.cursor === 'ibeam' && travelP > 0.75 && p < target.endP;
          if (isTyping) {
            const typeFrac = clamp01((p - target.startP) / Math.max(0.001, target.endP - target.startP));
            pos.x = target.x + 12 + typeFrac * Math.min(target.width - 24, 240);
          }

          // Keep mobile cursor smoothly inside the phone viewport before exit glide
          let finalX = isMobile ? Math.max(12, Math.min(cw - 18, pos.x)) : pos.x;
          let finalY = pos.y;
          if (exitT > 0.001) {
            const exitPos = cubicBezier(
              exitT,
              pos.x,
              pos.y,
              pos.x + 90,
              pos.y - 24,
              cw + 40,
              Math.min(ch - 20, pos.y + 18),
              cw + 140,
              pos.y
            );
            finalX = exitPos.x;
            finalY = exitPos.y;
          }

          const enterAlpha = smoothstep(0.015, 0.08, p);
          const exitAlpha = 1 - smoothstep(0.91, 0.985, p);

          cursors.push({
            agent: profile,
            x: finalX,
            y: finalY,
            opacity: enterAlpha * exitAlpha,
            isTyping,
          });
        }
      }

      // Quantize hash to avoid unnecessary React SVG re-renders when scroll is settled
      const hash = `${isBuildingNow ? 1 : 0}:${renderBlocks.length}:${cursors.length}:${Math.round(p * 240)}`;
      if (hash !== lastRenderedHashRef.current) {
        lastRenderedHashRef.current = hash;
        setFrame({
          containerWidth: cw,
          containerHeight: ch,
          blocks: renderBlocks,
          cursors,
          showGuides: !isLowEnd,
          isMobile,
          active: isBuildingNow && !isLowEnd,
        });
      }
    };

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('resize', onWindowResize);
      unsubscribeSession();
      for (const b of blocksRef.current) {
        clearElementStyles(b.el);
      }
      setSectionBuilding(sectionId, false, 0);
    };
  }, [sectionId, containerRef, enabledProp]);

  return frame;
}
