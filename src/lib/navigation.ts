import type { Level, Mode } from "../types/atlas";
export interface LocationState {
  mode: Mode;
  level: Level;
}
const modes: Mode[] = [
  "world",
  "journey",
  "model",
  "impact",
  "training",
  "supply",
  "glossary",
];
export function navigateLevel(input: number): LocationState {
  const level = (
    Number.isInteger(input) && input >= 1 && input <= 7 ? input : 1
  ) as Level;
  return { mode: level >= 6 ? "model" : "world", level };
}
export function parseLocation(hash: string): LocationState {
  const [mode, rawLevel] = hash.replace(/^#/, "").split("/");
  const n = Number(rawLevel);
  if (!modes.includes(mode as Mode) || !Number.isInteger(n) || n < 1 || n > 7)
    return { mode: "world", level: 1 };
  if (mode === "world" && n >= 6) return navigateLevel(n);
  if (mode === "model" && n < 6) return { mode: "model", level: 6 };
  if (mode !== "world" && mode !== "model")
    return { mode: mode as Mode, level: 1 };
  return { mode: mode as Mode, level: n as Level };
}
export function locationHash(state: LocationState): string {
  return `#${state.mode}/${state.level}`;
}
