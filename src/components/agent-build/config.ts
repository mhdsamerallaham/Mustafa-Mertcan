export type CursorKind = 'pointer' | 'ibeam';

export interface AgentProfile {
  id: string;
  name: string;
  color: string;
  textColor: string;
  cursor: CursorKind;
}

export const AGENT_PROFILES: readonly AgentProfile[] = [
  { id: 'layout', name: 'Layout Agent', color: '#3b82f6', textColor: '#ffffff', cursor: 'pointer' },
  { id: 'copy', name: 'Copy Agent', color: '#22c55e', textColor: '#04120a', cursor: 'ibeam' },
  { id: 'design', name: 'Design Agent', color: '#f97316', textColor: '#1a0a02', cursor: 'pointer' },
  { id: 'motion', name: 'Motion Agent', color: '#a855f7', textColor: '#ffffff', cursor: 'pointer' },
  { id: 'seo', name: 'SEO Agent', color: '#eab308', textColor: '#1a1402', cursor: 'pointer' },
] as const;

export const AGENT_BUILD_CONFIG = {
  /** Number of simultaneous agents on desktop (>= 768px) */
  desktopMaxAgents: 5,
  /** Number of simultaneous agents on mobile (< 768px) */
  mobileMaxAgents: 2,
  /** Hardware concurrency threshold below/equal to which lightweight fade+blur mode activates */
  lowEndConcurrencyThreshold: 2,
  /** Maximum blocks tracked per wrapped section to keep visuals crisp and fast */
  maxBlocksPerSection: 16,
  /** Fraction of total section progress used by each individual block's build window */
  blockWindowSpan: 0.28,
  /** Guide line color (30% opacity Figma blue) */
  guideColor: 'rgba(59, 130, 246, 0.34)',
  /** Selection frame color */
  selectionColor: '#3b82f6',
  /** Wireframe stroke color */
  wireframeColor: 'rgba(148, 163, 184, 0.58)',
  /** Wireframe fill color */
  wireframeFill: 'rgba(30, 41, 59, 0.35)',
} as const;

/**
 * Single-line global feature flag check.
 * Supports NEXT_PUBLIC_AGENT_FX=false (exposed via vite.config.ts envPrefix) and VITE_AGENT_FX=false.
 */
export function isAgentFxGloballyEnabled(): boolean {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  const flag = env.NEXT_PUBLIC_AGENT_FX ?? env.VITE_AGENT_FX;
  if (flag === undefined) return true;
  return flag.toLowerCase() !== 'false' && flag !== '0';
}

// ---------------------------------------------------------------------------
// Session-only reactive store (NO localStorage — resets cleanly on reload)
// ---------------------------------------------------------------------------
interface AgentFxSessionState {
  stopped: boolean;
  activeSections: Map<string, number>; // sectionId -> live agent count
}

const sessionState: AgentFxSessionState = {
  stopped: false,
  activeSections: new Map(),
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeAgentFx(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAgentFxSnapshot(): {
  stopped: boolean;
  isBuilding: boolean;
  liveAgentCount: number;
} {
  let maxAgents = 0;
  sessionState.activeSections.forEach((count) => {
    if (count > maxAgents) maxAgents = count;
  });
  return {
    stopped: sessionState.stopped,
    isBuilding: !sessionState.stopped && sessionState.activeSections.size > 0,
    liveAgentCount: maxAgents,
  };
}

export function setSectionBuilding(sectionId: string, active: boolean, agentCount: number) {
  const prev = sessionState.activeSections.get(sectionId);
  if (active) {
    if (prev !== agentCount) {
      sessionState.activeSections.set(sectionId, agentCount);
      emit();
    }
  } else if (prev !== undefined) {
    sessionState.activeSections.delete(sectionId);
    emit();
  }
}

export function stopAgentFxForSession() {
  if (sessionState.stopped) return;
  sessionState.stopped = true;
  sessionState.activeSections.clear();
  emit();
}
