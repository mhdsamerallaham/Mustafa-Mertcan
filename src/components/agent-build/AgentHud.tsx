import { useEffect, useState } from 'react';
import {
  getAgentFxSnapshot,
  isAgentFxGloballyEnabled,
  stopAgentFxForSession,
  subscribeAgentFx,
} from './config';

/**
 * Floating bottom-center HUD pill ("● 5 AGENTS LIVE" + "STOP" button).
 * - Visible ONLY while at least one <AgentBuild> section is actively building.
 * - z-30 (strictly below Navbar & ScreenModal z-40).
 * - STOP disables the effect for the current session only (no localStorage).
 */
export function AgentHud() {
  const [snap, setSnap] = useState(() => getAgentFxSnapshot());

  useEffect(() => {
    if (!isAgentFxGloballyEnabled()) return;
    setSnap(getAgentFxSnapshot());
    return subscribeAgentFx(() => {
      setSnap(getAgentFxSnapshot());
    });
  }, []);

  if (!isAgentFxGloballyEnabled() || snap.stopped || snap.liveAgentCount <= 0) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 left-1/2 z-30 -translate-x-1/2 transition-all duration-300 ${
        snap.isBuilding
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#070b14]/88 px-3.5 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.72)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>

        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f2ede4] sm:text-[11px]">
          {snap.liveAgentCount} AGENTS LIVE
        </span>

        <button
          type="button"
          onClick={stopAgentFxForSession}
          className="rounded-full bg-[#ea580c] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#f97316] active:scale-95 sm:px-3 sm:py-1"
        >
          STOP
        </button>
      </div>
    </div>
  );
}
