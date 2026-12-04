import { modelReviews, modelReviewSources } from "./model";
import type { FactReview } from "@/types/knowledge";
import { termReviews, termReviewSources } from "./terms";
import {
  infrastructureReviews,
  infrastructureReviewSources,
} from "./infrastructure";
import { environmentReviews, environmentReviewSources } from "./environment";
export const factReviews: FactReview[] = [
  ...modelReviews,
  ...termReviews,
  ...infrastructureReviews,
  ...environmentReviews,
];
export const reviewSources = {
  ...modelReviewSources,
  ...termReviewSources,
  ...infrastructureReviewSources,
  ...environmentReviewSources,
};
/** A changed field must be reviewed again; never inherit a verdict from its ID alone. */
export function matchFactReview(
  subjectId: string,
  field: string,
  currentText: string,
) {
  return factReviews.find(
    (r) =>
      r.subjectId === subjectId &&
      r.field === field &&
      r.reviewedText === currentText,
  );
}
export function validateFactReviews(
  reviews = factReviews,
  now = new Date().toISOString().slice(0, 10),
): string[] {
  const errors: string[] = [],
    ids = new Set<string>(),
    fields = new Set<string>();
  for (const r of reviews) {
    const key = `${r.subjectId}:${r.field}`;
    if (ids.has(r.id) || fields.has(key))
      errors.push(`${r.id}: duplicate review`);
    ids.add(r.id);
    fields.add(key);
    if (
      !r.reviewedText.trim() ||
      !r.scope.trim() ||
      !r.reviewer.trim() ||
      !r.contentPath.trim()
    )
      errors.push(`${r.id}: incomplete review`);
    const date = new Date(`${r.reviewedDate}T00:00:00Z`);
    if (
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== r.reviewedDate ||
      r.reviewedDate > now
    )
      errors.push(`${r.id}: invalid review date`);
    if (
      ["Supported", "Qualified", "Corrected"].includes(r.verdict) &&
      !r.evidence.length
    )
      errors.push(`${r.id}: missing evidence`);
    for (const e of r.evidence)
      if (
        !reviewSources[e.sourceId]?.url?.startsWith("https://") ||
        !e.locator.trim()
      )
        errors.push(`${r.id}: invalid evidence`);
  }
  return errors;
}
