import { describe, it, expect } from "vitest";
import { calculateImpact, type ImpactInputs } from "../src/lib/impact";
const input: ImpactInputs = {
  users: 10,
  requests: 2,
  inputTokens: 100,
  outputTokens: 100,
  energyWh: 5,
  energyBoundary: "it",
  pue: 1.5,
  wue: 2,
  carbon: 400,
  gridWater: 1,
  period: 30,
};
describe("impact accounting", () => {
  it("converts Wh, applies daily demand and period exactly once", () => {
    const r = calculateImpact(input);
    expect(r.requests).toBe(600);
    expect(r.itKwh).toBe(3);
    expect(r.facilityKwh).toBe(4.5);
    expect(r.tokens).toBe(120000);
  });
  it("separates direct IT-based and indirect facility-based water and carbon", () => {
    const r = calculateImpact(input);
    expect(r.directWaterLiters).toBe(6);
    expect(r.indirectWaterLiters).toBe(4.5);
    expect(r.carbonKg).toBe(1.8);
  });
  it("does not multiply facility energy by PUE again", () => {
    const r = calculateImpact({ ...input, energyBoundary: "facility" });
    expect(r.facilityKwh).toBe(3);
    expect(r.itKwh).toBe(2);
  });
  it("rejects impossible inputs and accepts zero demand", () => {
    expect(() => calculateImpact({ ...input, pue: 0.9 })).toThrow();
    expect(() => calculateImpact({ ...input, users: NaN })).toThrow();
    expect(calculateImpact({ ...input, users: 0 }).facilityKwh).toBe(0);
  });
});
it("rejects arithmetic overflow instead of returning nonfinite results", () => {
  expect(() =>
    calculateImpact({ ...input, users: Number.MAX_VALUE }),
  ).toThrow();
});
