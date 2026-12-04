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
type Context = LocationState & { selected: Inspection | null };
interface Snapshot extends Context {
  history: Context[];
}
const snapshotKey = "atlasExploration";
function snapshot(state: ExplorerState): Snapshot {
  return {
    mode: state.mode,
    level: state.level,
    selected: state.selected,
    history: state.history,
  };
}
function writeSnapshot(value: Snapshot, push = false) {
  if (typeof window === "undefined") return;
  const state = { ...window.history.state, [snapshotKey]: value };
  window.history[push ? "pushState" : "replaceState"](
    state,
    "",
    locationHash(value),
  );
}
function readSnapshot(): Snapshot | null {
  const value = window.history.state?.[snapshotKey] as Snapshot | undefined;
  const location = parseLocation(window.location.hash);
  if (
    !value ||
    value.mode !== location.mode ||
    value.level !== location.level ||
    !Array.isArray(value.history)
  )
    return null;
  return value;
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
    const location = parseLocation(window.location.hash);
    const saved = readSnapshot();
    set({
      ...location,
      selected: saved?.selected ?? null,
      history: saved?.history ?? [],
      technical,
      onboarding,
      ready: true,
      inspectorOpen: window.innerWidth > 820,
    });
    writeSnapshot(snapshot(get()));
  },
  syncHash: () => {
    const location = parseLocation(window.location.hash);
    const saved = readSnapshot();
    set({
      ...location,
      selected: saved?.selected ?? null,
      history: saved?.history ?? [],
      ...(window.innerWidth <= 820 ? { inspectorOpen: false } : {}),
    });
    // Both popstate and hashchange may report the same traversal. Replacing
    // the current snapshot makes repeated notifications idempotent.
    writeSnapshot(snapshot(get()));
  },
  go: (mode, level = 1) => {
    const previous = get();
    const location = parseLocation(locationHash({ mode, level }));
    if (previous.mode === location.mode && previous.level === location.level)
      return;
    writeSnapshot(snapshot(previous));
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
    writeSnapshot(snapshot(get()), true);
  },
  dive: (level) => {
    const location = navigateLevel(level);
    get().go(location.mode, location.level);
  },
  back: () => {
    const current = get();
    if (typeof window !== "undefined" && readSnapshot()?.history.length) {
      window.history.back();
      return;
    }
    const previous = current.history.at(-1);
    if (previous) {
      set({ ...previous, history: current.history.slice(0, -1) });
    } else {
      const location =
        current.level > 1
          ? navigateLevel(current.level - 1)
          : { mode: "world" as const, level: 1 as const };
      set({ ...location, selected: null, history: [] });
    }
    // A direct entry has no app predecessor. Replace it with its semantic
    // parent so repeated app Back cannot loop or leave the application.
    writeSnapshot(snapshot(get()));
  },
  inspect: (item) => {
    set({ selected: item, inspectorOpen: true });
    writeSnapshot(snapshot(get()));
  },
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
