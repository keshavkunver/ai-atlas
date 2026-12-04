import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useExplorer } from "../src/stores/explorer";
import { ecosystem } from "../src/data/ecosystem";

// A session history that emits both browser events for fragment traversals.
function browser(hash = "#world/1") {
  const entries = [{ hash, state: null as unknown }];
  let index = 0;
  const location = { hash };
  const sync = () => {
    location.hash = entries[index].hash;
    useExplorer.getState().syncHash();
    useExplorer.getState().syncHash();
  };
  const history = {
    get state() {
      return entries[index].state;
    },
    get length() {
      return entries.length;
    },
    pushState(state: unknown, _title: string, url: string) {
      entries.splice(++index);
      entries.push({ hash: url, state: structuredClone(state) });
      location.hash = url;
    },
    replaceState(state: unknown, _title: string, url: string) {
      entries[index] = { hash: url, state: structuredClone(state) };
      location.hash = url;
    },
    back() {
      if (index > 0) {
        index--;
        sync();
      }
    },
    forward() {
      if (index < entries.length - 1) {
        index++;
        sync();
      }
    },
  };
  vi.stubGlobal("window", { location, history, innerWidth: 1200 });
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
  useExplorer.getState().initialize();
  return history;
}
beforeEach(() =>
  useExplorer.setState({
    mode: "world",
    level: 1,
    history: [],
    selected: null,
    inspectorOpen: false,
    ready: false,
  }),
);
afterEach(() => vi.unstubAllGlobals());
describe("exploration context", () => {
  it("reconciles native back, app back and forward without pushing extra entries", () => {
    const history = browser();
    useExplorer.getState().dive(2);
    useExplorer.getState().inspect(ecosystem[0]);
    useExplorer.getState().dive(3);
    history.back();
    expect(useExplorer.getState().level).toBe(2);
    expect(useExplorer.getState().selected?.id).toBe(ecosystem[0].id);
    useExplorer.getState().back();
    expect(useExplorer.getState().level).toBe(1);
    expect(history.length).toBe(3);
    history.forward();
    expect(useExplorer.getState().level).toBe(2);
    expect(useExplorer.getState().selected?.id).toBe(ecosystem[0].id);
    history.forward();
    expect(useExplorer.getState().level).toBe(3);
  });
  it("restores inspection after native back and refresh", () => {
    const history = browser();
    const source = ecosystem.find((n) => n.id === "grid")!;
    useExplorer.getState().inspect(source);
    useExplorer.getState().dive(2);
    history.back();
    expect(useExplorer.getState().selected?.id).toBe("grid");
    useExplorer.setState({ selected: null });
    useExplorer.getState().initialize();
    expect(useExplorer.getState().selected?.id).toBe("grid");
  });
  it("falls back to a semantic parent on direct entry and never leaves a fresh world", () => {
    const history = browser("#world/3");
    useExplorer.getState().back();
    expect(useExplorer.getState().level).toBe(2);
    useExplorer.getState().back();
    useExplorer.getState().back();
    expect(useExplorer.getState().level).toBe(1);
    expect(history.length).toBe(1);
  });
  it("does not duplicate a normalized route or clear its inspection", () => {
    const history = browser("#model/6");
    useExplorer.getState().inspect(ecosystem[0]);
    useExplorer.getState().go("model", 1);
    expect(useExplorer.getState().level).toBe(6);
    expect(history.length).toBe(1);
    expect(useExplorer.getState().selected?.id).toBe(ecosystem[0].id);
  });
  it("normalizes unsupported reference depth", () => {
    browser();
    useExplorer.getState().go("impact", 7);
    expect(useExplorer.getState().level).toBe(1);
  });
  it("keeps navigation usable when local storage is blocked", () => {
    browser();
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    });
    expect(() => useExplorer.getState().initialize()).not.toThrow();
    expect(() => useExplorer.getState().dismissOnboarding()).not.toThrow();
    useExplorer.getState().dive(5);
    useExplorer.getState().inspect(ecosystem[0]);
    expect(useExplorer.getState().inspectorOpen).toBe(true);
    expect(() => useExplorer.getState().toggleTechnical()).not.toThrow();
    expect(useExplorer.getState().level).toBe(5);
  });
});
