import { expect, it } from "vitest";
import { scheduleRequest } from "../src/lib/scheduler";
it("rotates independent replicas but uses all shards for a sharded model", () => {
  expect(scheduleRequest(9, "replica").accelerators).toEqual([1]);
  expect(scheduleRequest(9, "sharded").accelerators).toEqual([
    0, 1, 2, 3, 4, 5, 6, 7,
  ]);
});
it("rejects invalid request indices", () => {
  expect(() => scheduleRequest(-1, "replica")).toThrow();
  expect(() => scheduleRequest(NaN, "replica")).toThrow();
});
