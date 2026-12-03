import { describe, expect, it } from "vitest";
import {
  journeyReducer,
  initialJourney,
  stages,
  educationalResponse,
  illustrativeTokens,
} from "../src/lib/journey";
describe("representative prompt journey", () => {
  it("starts paused and contains all 21 stages", () => {
    expect(initialJourney).toEqual({ index: 0, playing: false, speed: 1 });
    expect(stages).toHaveLength(21);
  });
  it("advances during playback and stops at the response", () => {
    let state = journeyReducer(initialJourney, { type: "play" });
    for (let i = 0; i < 21; i++)
      state = journeyReducer(state, { type: "tick" });
    expect(state).toEqual({ index: 20, playing: false, speed: 1 });
  });
  it("pauses, clamps navigation and restarts from completion", () => {
    expect(journeyReducer(initialJourney, { type: "previous" }).index).toBe(0);
    const end = journeyReducer(initialJourney, { type: "seek", index: 999 });
    expect(end.index).toBe(20);
    expect(journeyReducer(end, { type: "play" })).toEqual({
      index: 0,
      playing: true,
      speed: 1,
    });
    expect(journeyReducer(end, { type: "restart" })).toEqual(initialJourney);
    expect(
      journeyReducer({ ...initialJourney, playing: true }, { type: "pause" })
        .playing,
    ).toBe(false);
  });
  it("does not tick while paused or accept invalid speeds and indices", () => {
    expect(journeyReducer(initialJourney, { type: "tick" })).toEqual(
      initialJourney,
    );
    expect(
      journeyReducer(initialJourney, { type: "speed", speed: 0 }).speed,
    ).toBe(1);
    expect(
      journeyReducer(initialJourney, { type: "seek", index: NaN }).index,
    ).toBe(0);
  });
  it("produces deterministic explicitly educational output and illustrative tokens", () => {
    expect(educationalResponse("Why do GPUs help AI?")).toContain("parallel");
    expect(educationalResponse("hello")).toBe(educationalResponse("hello"));
    expect(illustrativeTokens("  ")).toEqual([]);
    expect(illustrativeTokens("Hello, GPU!")).toEqual([
      "Hello",
      ",",
      "GPU",
      "!",
    ]);
  });
});
