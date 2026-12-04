import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ecosystem, relationships, validateGraph } from "@/data/ecosystem";
import { inspectLocation, locations } from "@/data/geography/infrastructure";
import { claims } from "@/data/knowledge/claims";
import { supplyNodes } from "@/features/reference/content";
import {
  infrastructureReviews,
  infrastructureReviewSources,
} from "@/data/reviews/infrastructure";

function liveField(subjectId: string, field: string): string | undefined {
  if (subjectId.startsWith("relationship-")) {
    const relationship = relationships.find(
      (r) => subjectId === `relationship-${r.from}-${r.to}`,
    );
    return (
      relationship &&
      `${relationship.from} --${relationship.type}--> ${relationship.to}`
    );
  }
  if (subjectId.startsWith("location-")) {
    const location = locations.find((p) => `location-${p.id}` === subjectId);
    if (!location) return undefined;
    const values = {
      ...location,
      ...inspectLocation(location),
      name: location.name,
    };
    return values[field as keyof typeof values] as string | undefined;
  }
  if (subjectId.startsWith("supply-")) {
    const node = supplyNodes[Number(subjectId.slice(7))];
    return node?.[field as "detail" | "depends"];
  }
  const claim = claims.find((c) => c.id === subjectId);
  if (claim) return field === "statement" ? claim.statement : undefined;
  const entity = ecosystem.find((e) => e.id === subjectId);
  return entity?.[field as "description" | "technical" | "why"];
}

describe("infrastructure editorial evidence", () => {
  it("keeps literal reviews separate from current content and detects changed fields", () => {
    const source = readFileSync("src/data/reviews/infrastructure.ts", "utf8");
    expect(source).not.toMatch(/import\s+(?!type\b)/);
    expect(new Set(infrastructureReviews.map((r) => r.id)).size).toBe(
      infrastructureReviews.length,
    );
    for (const review of infrastructureReviews) {
      expect(liveField(review.subjectId, review.field), review.id).toBe(
        review.reviewedText,
      );
      expect(`${review.reviewedText} changed`).not.toBe(
        liveField(review.subjectId, review.field),
      );
      expect(review.scope.length).toBeGreaterThan(20);
      for (const evidence of review.evidence) {
        expect(
          infrastructureReviewSources[evidence.sourceId],
          review.id,
        ).toBeDefined();
        expect(evidence.locator.length).toBeGreaterThan(10);
      }
      if (["Supported", "Corrected", "Qualified"].includes(review.verdict)) {
        expect(review.evidence.length, review.id).toBeGreaterThan(0);
      }
    }
  });

  it("covers all geographic associations, entity prose, supply fields and directed edges", () => {
    const has = (subjectId: string, field: string) =>
      infrastructureReviews.some(
        (r) => r.subjectId === subjectId && r.field === field,
      );
    expect(locations).toHaveLength(14);
    for (const p of locations)
      for (const field of ["name", "city", "description", "technical", "why"])
        expect(has(`location-${p.id}`, field)).toBe(true);
    for (const e of ecosystem)
      for (const field of ["description", "technical", "why"])
        expect(has(e.id, field)).toBe(true);
    for (const [index] of supplyNodes.entries())
      for (const field of ["detail", "depends"])
        expect(has(`supply-${index}`, field)).toBe(true);
    for (const r of relationships) {
      const review = infrastructureReviews.find(
        (item) => item.subjectId === `relationship-${r.from}-${r.to}`,
      );
      expect(review?.verdict).toBe("Illustrative");
    }
  });

  it("does not turn illustrative map positions or unknown operations into supported measurements", () => {
    for (const p of locations) {
      const inspector = inspectLocation(p);
      expect(
        inspector.metrics?.find((m) => m.label === "Capacity / power / water")
          ?.value,
      ).toBe("Unknown");
      expect(
        infrastructureReviews.find((r) => r.subjectId === `${p.id}-coordinates`)
          ?.verdict,
      ).toBe("Illustrative");
      expect(
        infrastructureReviews.find((r) => r.subjectId === `${p.id}-operations`)
          ?.verdict,
      ).toBe("Unresolved");
    }
  });

  it("distinguishes optional regional connections from mandatory dependencies and preserves consumer direction", () => {
    expect(validateGraph(ecosystem, relationships)).toEqual([]);
    expect(relationships).not.toContainEqual({
      from: "region",
      to: "renewables",
      type: "depends on",
    });
    expect(relationships).not.toContainEqual({
      from: "region",
      to: "water",
      type: "depends on",
    });
    expect(relationships).not.toContainEqual({
      from: "region",
      to: "population",
      type: "depends on",
    });
    expect(relationships).toContainEqual({
      from: "racks",
      to: "pdu",
      type: "powered by",
    });
    expect(relationships).toContainEqual({
      from: "racks",
      to: "cooling",
      type: "cooled by",
    });
  });

  it("preserves the corrected cooling, UPS and parallelism distinctions", () => {
    const entity = (id: string) => ecosystem.find((e) => e.id === id)!;
    expect(entity("heat").description).toContain("cooling towers");
    expect(entity("heat").technical).toContain(
      "Chillers move heat between temperature levels",
    );
    expect(entity("backup").technical).toContain(
      "batteries or other energy-storage technologies",
    );
    expect(entity("gpus").technical).toContain(
      "replicates a model across different input batches",
    );
    expect(supplyNodes[1].depends).toContain(
      "accelerators are common, not required",
    );
    expect(supplyNodes[3].depends).toContain(
      "HBM depends on accelerator design",
    );
  });
});
