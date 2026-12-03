"use client";
import { create } from "zustand";
import {
  locationHash,
  navigateLevel,
  parseLocation,
  type LocationState,
} from "@/lib/navigation";
import type { Inspection, Level, Mode } from "@/types/atlas";
interface ExplorerState extends LocationState {
  technical: boolean;
  selected: Inspection | null;
  inspectorOpen: boolean;
  onboarding: boolean;
  ready: boolean;
  history: (LocationState & { selected: Inspection | null })[];
  initialize: () => void;
  syncHash: () => void;
  go: (mode: Mode, level?: Level) => void;
  dive: (level: Level) => void;
  back: () => void;
  inspect: (item: Inspection) => void;
  toggleTechnical: () => void;
  toggleInspector: () => void;
  dismissOnboarding: () => void;
}
function writeHash(state: LocationState) {
  if (typeof window !== "undefined")
    window.history.pushState(null, "", locationHash(state));
}
function save(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Preferences are optional in restricted browsers. */
  }
}
export const useExplorer = create<ExplorerState>((set, get) => ({
  mode: "world",
  level: 1,
  technical: false,
  selected: null,
  inspectorOpen: true,
  onboarding: false,
  ready: false,
  history: [],
  initialize: () => {
    let technical = false,
      onboarding = true;
    try {
      technical = localStorage.getItem("atlas-technical") === "true";
      onboarding = localStorage.getItem("atlas-onboarded") !== "true";
    } catch {}
    set({
      ...parseLocation(window.location.hash),
      technical,
      onboarding,
      ready: true,
      inspectorOpen: window.innerWidth > 820,
    });
  },
  syncHash: () =>
    set({
      ...parseLocation(window.location.hash),
      selected: null,
      ...(window.innerWidth <= 820 ? { inspectorOpen: false } : {}),
    }),
  go: (mode, level = 1) => {
    const previous = get();
    const location = { mode, level };
    writeHash(location);
    set({
      ...location,
      selected: null,
      ...(typeof window !== "undefined" && window.innerWidth <= 820
        ? { inspectorOpen: false }
        : {}),
      history: [
        ...previous.history,
        {
          mode: previous.mode,
          level: previous.level,
          selected: previous.selected,
        },
      ].slice(-30),
    });
  },
  dive: (level) => {
    const location = navigateLevel(level);
    get().go(location.mode, location.level);
  },
  back: () => {
    const previous = get().history.at(-1);
    if (previous) {
      writeHash(previous);
      set({ ...previous, history: get().history.slice(0, -1) });
    } else if (get().level > 1) {
      get().dive((get().level - 1) as Level);
    } else get().go("world");
  },
  inspect: (item) => set({ selected: item, inspectorOpen: true }),
  toggleTechnical: () => {
    const technical = !get().technical;
    save("atlas-technical", String(technical));
    set({ technical });
  },
  toggleInspector: () => set({ inspectorOpen: !get().inspectorOpen }),
  dismissOnboarding: () => {
    save("atlas-onboarded", "true");
    set({ onboarding: false });
  },
}));
