import { beforeEach, describe, expect, it } from "vitest";
import { useExplorer } from "../src/stores/explorer";
import { ecosystem } from "../src/data/ecosystem";
beforeEach(() =>
  useExplorer.setState({
    mode: "world",
    level: 1,
    history: [],
    selected: null,
    inspectorOpen: false,
  }),
);
describe("exploration context", () => {
  it("restores the inspected source when returning from a deeper level", () => {
    const source = ecosystem.find((n) => n.id === "grid")!;
    useExplorer.getState().go("world", 2);
    useExplorer.getState().inspect(source);
    useExplorer.getState().dive(3);
    expect(useExplorer.getState().selected).toBeNull();
    useExplorer.getState().back();
    expect(useExplorer.getState().level).toBe(2);
    expect(useExplorer.getState().selected?.id).toBe("grid");
  });
  it("inspecting opens the context panel and mode toggles preserve semantic depth", () => {
    useExplorer.getState().dive(5);
    useExplorer.getState().inspect(ecosystem[0]);
    expect(useExplorer.getState().inspectorOpen).toBe(true);
    useExplorer.getState().toggleTechnical();
    expect(useExplorer.getState().level).toBe(5);
  });
});
