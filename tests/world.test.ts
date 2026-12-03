import { describe, expect, it } from "vitest";
import {
  clusterLocations,
  filterLocations,
  inspectLocation,
  locations,
} from "../src/data/geography/infrastructure";
import { geoNaturalEarth1 } from "d3-geo";
const all = { cloud: true, fabrication: true, research: true };
describe("world geography", () => {
  it("uses unique IDs and city references with public provenance", () => {
    expect(new Set(locations.map((p) => p.id)).size).toBe(locations.length);
    for (const p of locations) {
      expect(Math.abs(p.coordinates[0])).toBeLessThanOrEqual(180);
      expect(Math.abs(p.coordinates[1])).toBeLessThanOrEqual(90);
      expect(new URL(p.source).protocol).toBe("https:");
      expect(
        inspectLocation(p).metrics?.find((m) => m.label.includes("Capacity"))
          ?.value,
      ).toBe("Unknown");
    }
  });
  it("intersects search, operator, and independent layers", () => {
    expect(filterLocations("Taiwan", "all", all)).toHaveLength(2);
    expect(filterLocations("Taiwan", "AWS", all)).toHaveLength(0);
    expect(
      filterLocations("", "all", { ...all, cloud: false }).every(
        (p) => p.layer !== "cloud",
      ),
    ).toBe(true);
    expect(filterLocations("zzzz", "all", all)).toHaveLength(0);
  });
  it("clusters in screen space without losing locations", () => {
    const projection = geoNaturalEarth1().scale(162).translate([500, 310]);
    const coarse = clusterLocations(locations, projection, 1);
    const fine = clusterLocations(locations, projection, 5);
    expect(coarse.flatMap((c) => c.members)).toHaveLength(locations.length);
    expect(fine.length).toBeGreaterThan(coarse.length);
    expect(
      coarse.every((c) => Number.isFinite(c.x) && Number.isFinite(c.y)),
    ).toBe(true);
  });
  it("distinguishes fabrication from cloud geographies", () => {
    expect(
      inspectLocation(locations.find((p) => p.layer === "fabrication")!)
        .nextLevel,
    ).toBeUndefined();
    expect(inspectLocation(locations[0]).nextLevel).toBe(2);
  });
});
