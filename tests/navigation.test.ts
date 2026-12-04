import { describe, expect, it } from "vitest";
import {
  parseLocation,
  locationHash,
  navigateLevel,
} from "../src/lib/navigation";
import { ecosystem, relationships, validateGraph } from "../src/data/ecosystem";
describe("semantic navigation", () => {
  it("round trips all seven levels", () => {
    for (let level = 1; level <= 7; level++) {
      const state = navigateLevel(level);
      expect(parseLocation(locationHash(state))).toEqual(state);
    }
  });
  it("rejects invalid levels and unknown views without empty pages", () => {
    expect(parseLocation("#world/99")).toEqual({ mode: "world", level: 1 });
    expect(parseLocation("#nonsense/3")).toEqual({ mode: "world", level: 1 });
    expect(navigateLevel(NaN)).toEqual({ mode: "world", level: 1 });
  });
  it("retains reference views and uses model mode for mathematical depth", () => {
    expect(parseLocation("#impact/1").mode).toBe("impact");
    expect(navigateLevel(7)).toEqual({ mode: "model", level: 7 });
  });
});
describe("ecosystem graph", () => {
  it("has valid identifiers and directed semantic links for all seven levels", () => {
    expect(validateGraph(ecosystem, relationships)).toEqual([]);
    for (let level = 1; level <= 7; level++)
      expect(ecosystem.some((n) => n.level === level)).toBe(true);
  });
  it("detects dangling edges and duplicate identifiers", () => {
    expect(
      validateGraph(
        [...ecosystem, ecosystem[0]],
        [{ from: "missing", to: "planet", type: "contains" }],
      ).length,
    ).toBeGreaterThan(0);
  });
});

it("normalizes semantic mode boundaries", () => {
  expect(parseLocation("#world/7")).toEqual({ mode: "model", level: 7 });
  expect(parseLocation("#model/1")).toEqual({ mode: "model", level: 6 });
});
it("preserves powered-by dependency direction", () => {
  expect(relationships).toContainEqual({
    from: "racks",
    to: "pdu",
    type: "powered by",
  });
  expect(relationships).toContainEqual({
    from: "pdu",
    to: "substation",
    type: "powered by",
  });
});

it("normalizes reference modes to their supported first level", () => {
  for (const mode of ["journey", "impact", "training", "supply", "glossary"]) {
    expect(parseLocation(`#${mode}/7`)).toEqual({ mode, level: 1 });
  }
});
