import { expect, it } from "vitest";
import { formatQuantity } from "../src/lib/format";
it("keeps positive small scenario results distinct from zero", () => {
  expect(formatQuantity(0.0006, "en-US")).toBe("0.0006");
  expect(formatQuantity(0.00018, "en-US")).toBe("0.00018");
  expect(formatQuantity(0, "en-US")).toBe("0");
  expect(formatQuantity(1e-12, "en-US")).toBe("1.00e-12");
});
it("formats large totals and rejects invalid numbers", () => {
  expect(formatQuantity(1234.567, "en-US")).toBe("1,234.57");
  expect(() => formatQuantity(NaN)).toThrow();
});
