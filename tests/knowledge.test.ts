import { describe, expect, it } from "vitest";
import {
  claims,
  getClaimStatus,
  getTerm,
  searchTerms,
  terms,
  termToInspection,
  validateKnowledge,
} from "@/data/knowledge";
import { locations, inspectLocation } from "@/data/geography/infrastructure";
describe("knowledge evidence", () => {
  it("validates the reviewed snapshot", () =>
    expect(validateKnowledge("2026-12-03")).toEqual([]));
  it("separates presence, positions and unknown operations for every marker", () => {
    for (const location of locations) {
      const inspection = inspectLocation(location);
      expect(inspection.classification).not.toBe("Verified public data");
      expect(inspection.claims).toHaveLength(3);
      expect(inspection.claims?.map((c) => c.verification)).toEqual([
        "Supported",
        "Not applicable",
        "Unreviewed",
      ]);
      expect(inspection.claims?.[0].evidence[0].locator.length).toBeGreaterThan(
        10,
      );
    }
  });
  it("ages evidence without changing stored review dates", () => {
    expect(getClaimStatus(claims[0], "2027-03-04")).toBe("Stale");
    expect(getClaimStatus(claims[0], "2026-12-03")).toBe("Supported");
  });
  it("rejects absent evidence, dangling sources, invalid and future dates", () => {
    const original = { ...claims[0] };
    try {
      claims[0].evidence = [];
      expect(validateKnowledge("2026-12-03").join()).toMatch(/evidence/);
      claims[0].evidence = [{ sourceId: "absent", locator: "table row" }];
      claims[0].reviewedDate = "2027-02-30";
      expect(validateKnowledge("2026-12-03").join()).toMatch(/date/);
      expect(validateKnowledge("2026-12-03").join()).toMatch(/source/);
      claims[0].reviewedDate = "2026-12-04";
      expect(validateKnowledge("2026-12-03").join()).toMatch(/future/);
    } finally {
      Object.assign(claims[0], original);
    }
  });
  it("finds aliases and preserves shared definitions in inspector", () => {
    expect(terms.length).toBeGreaterThanOrEqual(30);
    expect(getTerm("graphics processing unit")?.id).toBe("gpu");
    expect(searchTerms("nvidia").map((t) => t.id)).toContain("nvidia");
    for (const term of terms)
      expect(termToInspection(term).description).toBe(term.definition);
  });
});

describe("registry integrity regressions", () => {
  it("rejects ambiguous aliases and dangling related IDs", () => {
    const term = terms[0];
    const originalAliases = term.aliases;
    const originalRelated = term.relatedTermIds;
    try {
      term.aliases = ["GPU"];
      term.relatedTermIds = ["missing-term"];
      expect(validateKnowledge("2026-12-03").join()).toMatch(/ambiguous alias/);
      expect(validateKnowledge("2026-12-03").join()).toMatch(
        /missing related term/,
      );
    } finally {
      term.aliases = originalAliases;
      term.relatedTermIds = originalRelated;
    }
  });
  it("requires an evidence locator and reports stale claims", () => {
    const original = claims[0].evidence;
    try {
      claims[0].evidence = [{ sourceId: "aws-regions", locator: " " }];
      expect(validateKnowledge("2026-12-03").join()).toMatch(
        /missing evidence locator/,
      );
    } finally {
      claims[0].evidence = original;
    }
    expect(validateKnowledge("2027-03-04").join()).toMatch(/stale evidence/);
  });
  it("does not certify missing or future review dates", () => {
    expect(
      getClaimStatus({ ...claims[0], reviewedDate: undefined }, "2026-12-03"),
    ).toBe("Unreviewed");
    expect(
      getClaimStatus(
        { ...claims[0], reviewedDate: "2026-12-04" },
        "2026-12-03",
      ),
    ).toBe("Unreviewed");
    expect(getClaimStatus(claims[1], "2027-12-03")).toBe("Not applicable");
    expect(getClaimStatus(claims[2], "2027-12-03")).toBe("Unreviewed");
  });
});
