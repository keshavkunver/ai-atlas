import type { Claim } from "./knowledge";
export type Level = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Mode =
  | "world"
  | "journey"
  | "model"
  | "impact"
  | "training"
  | "supply"
  | "glossary";
export type Classification =
  | "Verified public data"
  | "Published estimate"
  | "Illustrative example"
  | "User-configured simulation"
  | "Unknown";
export interface Source {
  name: string;
  url?: string;
  publicationDate?: string;
  verifiedDate?: string;
  scope?: string;
  unit?: string;
  classification: Classification;
  methodology: string;
  limitations: string;
  license?: string;
}
export interface Inspection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technical: string;
  why: string;
  classification: Classification;
  metrics?: { label: string; value: string }[];
  sources: Source[];
  claims?: Claim[];
  nextLevel?: Level;
  related?: { label: string; level: Level }[];
}
export interface FeatureProps {
  technical: boolean;
  onInspect: (item: Inspection) => void;
  onNavigate: (level: Level) => void;
}
export const LEVEL_LABELS = [
  "Planet",
  "Region",
  "Data center",
  "GPU cluster",
  "Accelerator",
  "Transformer",
  "Mathematics",
] as const;
