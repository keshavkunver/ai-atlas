import { expect, it } from "vitest";
import {
  factReviews,
  matchFactReview,
  validateFactReviews,
} from "../src/data/reviews";
it("validates editorial identity, date and evidence without promoting assumptions", () => {
  expect(validateFactReviews()).toEqual([]);
  const supported = factReviews.find((r) => r.verdict === "Supported")!;
  expect(validateFactReviews([{ ...supported, evidence: [] }])).toContain(
    `${supported.id}: missing evidence`,
  );
  expect(
    validateFactReviews([{ ...supported, reviewedDate: "2026-02-30" }]),
  ).toContain(`${supported.id}: invalid review date`);
  expect(validateFactReviews([supported, supported])).toContain(
    `${supported.id}: duplicate review`,
  );
});
it("does not inherit review status when current wording changes", () => {
  const r = factReviews[0];
  expect(matchFactReview(r.subjectId, r.field, r.reviewedText)).toBe(r);
  expect(
    matchFactReview(r.subjectId, r.field, r.reviewedText + " changed"),
  ).toBeUndefined();
});

import {
  trainingSteps,
  inferenceSteps,
} from "../src/features/reference/content";
it("checks frozen training and inference step wording against current reference content", () => {
  for (const [kind, steps] of [
    ["training", trainingSteps],
    ["inference", inferenceSteps],
  ] as const)
    steps.forEach((step, i) =>
      expect(
        matchFactReview(`${kind}-step-${i}`, "description", step[1]),
        `${kind}-${i}`,
      ).toBeDefined(),
    );
});
