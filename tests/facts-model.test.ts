import { describe, expect, it } from "vitest";
import {
  modelReviews,
  modelReviewSources,
  sourcesForModelSubject,
} from "../src/data/reviews/model";
import {
  stages,
  educationalResponses,
  educationalResponse,
} from "../src/lib/journey";
import { modelStages, labExplanations } from "../src/features/lab/ModelLab";
import { referenceExplanations } from "../src/features/reference/ReferenceExplorer";

const reviewFor = (subjectId: string, field: string) =>
  modelReviews.find((r) => r.subjectId === subjectId && r.field === field);

describe("model factual review snapshots", () => {
  it("retains exact independent snapshots of both fields for all 21 journey stages", () => {
    expect(stages).toHaveLength(21);
    stages.forEach((stage, i) => {
      for (const field of ["description", "technical"] as const) {
        expect(reviewFor(`journey-stage-${i}`, field)?.reviewedText).toBe(
          stage[field],
        );
      }
    });
  });
  it("snapshots six decoder stages and all extracted laboratory explanations", () => {
    expect(modelStages).toHaveLength(6);
    modelStages.forEach((stage, i) =>
      expect(reviewFor(`model-stage-${i}`, "description")?.reviewedText).toBe(
        stage[1],
      ),
    );
    Object.entries(labExplanations).forEach(([key, text]) =>
      expect(reviewFor(`lab-${key}`, key)?.reviewedText).toBe(text),
    );
  });
  it("snapshots authored responses and training comparison without claiming model generation", () => {
    Object.entries(educationalResponses).forEach(([key, text]) => {
      const review = reviewFor(`journey-response-${key}`, "response");
      expect(review?.reviewedText).toBe(text);
      expect(review?.verdict).toBe("Illustrative");
    });
    Object.entries(referenceExplanations).forEach(([key, text]) =>
      expect(reviewFor("training-comparison", key)?.reviewedText).toBe(text),
    );
    expect(educationalResponse("GPU")).toBe(educationalResponses.gpu);
    expect(educationalResponse("attention")).toBe(
      educationalResponses.transformer,
    );
    expect(educationalResponse("cooling")).toBe(educationalResponses.resources);
    expect(educationalResponse("hello")).toBe(educationalResponses.default);
  });
  it("requires inspected evidence for factual verdicts and identifies every reference", () => {
    expect(new Set(modelReviews.map((r) => r.id)).size).toBe(
      modelReviews.length,
    );
    for (const review of modelReviews) {
      expect(review.reviewedDate).toBe("2026-12-03");
      expect(review.reviewer).toBe("/root/fact_model");
      if (["Supported", "Qualified", "Corrected"].includes(review.verdict))
        expect(review.evidence.length).toBeGreaterThan(0);
      for (const evidence of review.evidence) {
        expect(modelReviewSources[evidence.sourceId]?.url).toMatch(
          /^https:\/\//,
        );
        expect(evidence.locator.length).toBeGreaterThan(10);
      }
    }
    expect(sourcesForModelSubject("model-stage-1")).toHaveLength(2);
  });
});
