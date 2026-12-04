import { expect, it } from "vitest";
import { validateKnowledge } from "../src/data/knowledge";
it("keeps the current registry structurally valid and reviewed within its maintenance window", () => {
  const errors = validateKnowledge();
  expect(
    errors,
    "Review stale claims against their evidence; do not automatically stamp new dates.",
  ).toEqual([]);
});
