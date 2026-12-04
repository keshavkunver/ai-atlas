import type { Classification, Level, Source } from "./atlas";
export type VerificationStatus =
  | "Supported"
  | "Partially supported"
  | "Unreviewed"
  | "Conflicting"
  | "Stale"
  | "Not applicable";
export interface Claim {
  id: string;
  subjectId: string;
  label: string;
  statement: string;
  classification: Classification;
  verification: VerificationStatus;
  evidence: { sourceId: string; locator: string }[];
  reviewedDate?: string;
  reviewAfterDays?: number;
  unit?: string;
  scope?: string;
  limitations?: string;
}
export type TermKind =
  | "Company"
  | "Facility"
  | "Hardware"
  | "Model concept"
  | "Metric"
  | "Infrastructure"
  | "Technique";
export interface Term {
  id: string;
  term: string;
  aliases: string[];
  kind: TermKind;
  definition: string;
  technical: string;
  why: string;
  misconception?: string;
  level: Level;
  relatedTermIds: string[];
  sources: Source[];
}
