import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { terms } from "../src/data/knowledge/terms";
import { termReviews, termReviewSources } from "../src/data/reviews/terms";

const term = (id: string) => terms.find((entry) => entry.id === id)!;

describe("reviewed terminology and evidence boundaries", () => {
  it("distinguishes inference retrieval from optional RAG fine-tuning", () => {
    expect(term("rag").technical).toContain(
      "Retrieval during inference does not update weights",
    );
    expect(term("rag").technical).toContain(
      "can also be trained or fine-tuned",
    );
  });
  it("does not define every learning method as gradient optimization", () => {
    expect(term("machine-learning").technical).toContain("decision trees");
    expect(term("training").technical).toContain(
      "typical neural-network training",
    );
    expect(term("deep-learning").technical).toContain("typically");
  });
  it("keeps vendor hardware and special tokens accurately scoped", () => {
    expect(term("tensor-core").definition).toContain("NVIDIA");
    expect(term("token").definition).toContain("special control symbol");
    expect(term("wue").technical).toContain("annual IT electricity");
    expect(term("wue").technical).toContain("consumption/withdrawal");
  });
  it("covers every rendered term field with exactly one current literal snapshot", () => {
    expect(terms).toHaveLength(30);
    const ids = new Set<string>();
    for (const entry of terms) {
      for (const field of [
        "definition",
        "technical",
        "why",
        "misconception",
      ] as const) {
        if (!entry[field]) continue;
        const matches = termReviews.filter(
          (review) =>
            review.subjectId === `term-${entry.id}` && review.field === field,
        );
        expect(matches, `${entry.id}.${field}`).toHaveLength(1);
        expect(matches[0].reviewedText).toBe(entry[field]);
        expect(ids.has(matches[0].id)).toBe(false);
        ids.add(matches[0].id);
      }
    }
    expect(ids.size).toBe(termReviews.length);
    const reviewFile = readFileSync("src/data/reviews/terms.ts", "utf8");
    expect(reviewFile).not.toMatch(/import.*knowledge\/terms/);
    expect(reviewFile).not.toMatch(/reviewedText:\s*(?:entry|term)\./);
  });
  it("resolves reviewed citations and preserves evidence-free editorial framing", () => {
    for (const review of termReviews) {
      expect(review.contentPath).toBe("src/data/knowledge/terms.ts");
      expect(review.reviewedDate).toBe("2026-12-03");
      if (review.verdict === "Illustrative")
        expect(review.evidence).toHaveLength(0);
      else expect(review.evidence.length).toBeGreaterThan(0);
      for (const evidence of review.evidence) {
        expect(termReviewSources[evidence.sourceId]?.url).toMatch(
          /^https:\/\//,
        );
        expect(evidence.locator.trim().length).toBeGreaterThan(0);
      }
    }
    for (const entry of terms)
      for (const source of entry.sources) expect(source).toBeDefined();
  });
});
