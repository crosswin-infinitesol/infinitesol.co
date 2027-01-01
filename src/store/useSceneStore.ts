import { create } from 'zustand';

export interface DrawerContent {
  eyebrow: string;
  title: string;
  summary: string;
  bullets: string[];
  accent?: string;
  ctaLabel?: string;
  emailSubject?: string;
  extraSections?: { heading: string; text: string; items?: string[] }[];
}

interface SceneState {
  activeChapter: number;
  hoveredCapability: number | null;
  hoveredIndustry: number | null;
  drawer: DrawerContent | null;
  briefOpen: boolean;
  webglSupported: boolean;
  cursorLabel: string;
  preloaderDone: boolean;
  setActiveChapter: (index: number) => void;
  setHoveredCapability: (index: number | null) => void;
  setHoveredIndustry: (index: number | null) => void;
  openDrawer: (content: DrawerContent) => void;
  closeDrawer: () => void;
  setBriefOpen: (open: boolean) => void;
  setWebglSupported: (supported: boolean) => void;
  setCursorLabel: (label: string) => void;
  setPreloaderDone: (done: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  activeChapter: 0,
  hoveredCapability: null,
  hoveredIndustry: null,
  drawer: null,
  briefOpen: false,
  webglSupported: true,
  cursorLabel: '',
  preloaderDone: false,
  setActiveChapter: (activeChapter) => set({ activeChapter }),
  setHoveredCapability: (hoveredCapability) => set({ hoveredCapability }),
  setHoveredIndustry: (hoveredIndustry) => set({ hoveredIndustry }),
  openDrawer: (drawer) => set({ drawer }),
  closeDrawer: () => set({ drawer: null }),
  setBriefOpen: (briefOpen) => set({ briefOpen }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setCursorLabel: (cursorLabel) => set({ cursorLabel }),
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
}));

/**
 * Shared mutable scroll telemetry read directly inside R3F `useFrame`
 * so 60fps 3D animations never trigger React re-renders.
 */
export const scrollTelemetry = {
  /** Progress strictly through the 6-world flight stage (0..1) */
  flightProgress: 0,
  targetFlightProgress: 0,
  /** Full document progress (0..1) */
  progress: 0,
  velocity: 0,
  targetProgress: 0,
  mouseX: 0,
  mouseY: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  /** Whether the visitor has passed the flight stage into the lower ecosystem dock */
  inDock: false,
  /** Whether the full-viewport white transition veil has completely covered the dark hero */
  veilOpaque: false,
};
