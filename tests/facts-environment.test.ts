import { expect, it } from "vitest";
import { environmentContent, impactPresets } from "../src/data/environment";
import { calculateImpact } from "../src/lib/impact";
it("labels emissions as electricity-related and keeps cooling consumption distinct from WUE", () => {
  expect(environmentContent.emissionsLabel).toBe(
    "Electricity-related emissions",
  );
  expect(environmentContent.directWaterFormula).toContain(
    "consumption intensity",
  );
  expect(environmentContent.waterBoundaryNote).toMatch(/published WUE/i);
});
it("presets remain illustrative assumptions and scenario water/carbon obey explicit boundaries", () => {
  expect(environmentContent.presetNotice).toMatch(/illustrative assumptions/);
  const assumptions = impactPresets.small;
  const r = calculateImpact({ ...assumptions, users: 1, requests: 1 });
  expect(r.facilityKwh).toBeCloseTo(0.0006);
  expect(r.directWaterLiters).toBeCloseTo(0.00025);
  expect(r.carbonKg).toBeCloseTo(0.00018);
});

import { environmentReviews } from "../src/data/reviews/environment";
it("keeps environment review snapshots independent of current content", () => {
  for (const r of environmentReviews) {
    const actual = r.field.startsWith("presets.")
      ? JSON.stringify(
          impactPresets[r.field.slice(8) as keyof typeof impactPresets],
        )
      : environmentContent[r.field as keyof typeof environmentContent];
    expect(actual, r.id).toBe(r.reviewedText);
  }
});
