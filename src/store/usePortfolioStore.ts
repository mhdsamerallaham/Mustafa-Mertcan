import { create } from 'zustand';

export interface AudioAnalysisData {
  engine: string;
  sampleRate: number;
  durationSec: number;
  ratchet: {
    onsetCount: number;
    onsetTimesSec: number[];
    onsetStrengths: number[];
    intervalsMs: number[];
    meanIntervalMs: number;
    suggestedTempoBpm: number;
    spectralCentroidHz: number;
    zoetropeSlitsPerSecond: number;
  };
  wind: {
    spectralCentroidHz: number;
    bandpassCenterHz: number;
    rmsEnvelope32: number[];
  };
  roomTone: {
    fundamentalHz: number;
    harmonicsHz: number[];
    rmsDb: number;
  };
}

interface PortfolioState {
  entered: boolean;
  audioEnabled: boolean;
  reducedMotion: boolean;
  listMode: boolean;
  isMobile: boolean;
  scrollProgress: number;
  scrollVelocity: number;
  activeScreenId: number | null;
  activeTunnelCardId: number | null;
  detachingScreenId: number | null;
  hoveredScreenId: number | null;
  physicsActive: boolean;
  screenCounts: Record<number, number>;
  cursorNDC: { x: number; y: number };
  audioAnalysis: AudioAnalysisData | null;

  enterExperience: (withAudio: boolean) => void;
  toggleAudio: () => void;
  setReducedMotion: (val: boolean) => void;
  setListMode: (val: boolean) => void;
  setIsMobile: (val: boolean) => void;
  setScroll: (progress: number, velocity: number) => void;
  openScreen: (id: number, tunnelCardId?: number | null) => void;
  closeScreen: () => void;
  setHoveredScreenId: (id: number | null) => void;
  setPhysicsActive: (active: boolean) => void;
  setScreenCounts: (counts: Record<number, number>) => void;
  incrementScreenCount: (id: number, exactCount?: number) => void;
  setCursorNDC: (x: number, y: number) => void;
  setAudioAnalysis: (data: AudioAnalysisData) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  entered: false,
  audioEnabled: false,
  reducedMotion: false,
  listMode: false,
  isMobile: false,
  scrollProgress: 0,
  scrollVelocity: 0,
  activeScreenId: null,
  activeTunnelCardId: null,
  detachingScreenId: null,
  hoveredScreenId: null,
  physicsActive: false,
  screenCounts: {},
  cursorNDC: { x: 0, y: 0 },
  audioAnalysis: null,

  enterExperience: (withAudio) => set({ entered: true, audioEnabled: withAudio }),
  toggleAudio: () => set((s) => ({ audioEnabled: !s.audioEnabled })),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setListMode: (listMode) => set({ listMode }),
  setIsMobile: (isMobile) => set({ isMobile }),
  setScroll: (scrollProgress, scrollVelocity) => set({ scrollProgress, scrollVelocity }),

  openScreen: (id, tunnelCardId = null) =>
    set({
      detachingScreenId: id,
      physicsActive: true,
      activeScreenId: id,
      activeTunnelCardId: tunnelCardId,
    }),

  closeScreen: () =>
    set({
      activeScreenId: null,
      activeTunnelCardId: null,
      detachingScreenId: null,
      physicsActive: false,
    }),

  setHoveredScreenId: (hoveredScreenId) => set({ hoveredScreenId }),
  setPhysicsActive: (physicsActive) => set({ physicsActive }),
  setScreenCounts: (screenCounts) => set({ screenCounts }),
  incrementScreenCount: (id, exactCount) =>
    set((s) => ({
      screenCounts: {
        ...s.screenCounts,
        [id]: exactCount ?? (s.screenCounts[id] ?? 0) + 1,
      },
    })),
  setCursorNDC: (x, y) => set({ cursorNDC: { x, y } }),
  setAudioAnalysis: (audioAnalysis) => set({ audioAnalysis }),
}));
