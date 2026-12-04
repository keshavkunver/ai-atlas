import type { Claim } from "@/types/knowledge";
// Locators are intentionally explicit; source URLs alone do not support an assertion.
export const geographicEvidence: Record<
  string,
  { sourceId: string; locator: string; regionId?: string }
> = {
  "aws-virginia": {
    sourceId: "aws-regions",
    locator: "Available AWS Regions table — US East (N. Virginia), us-east-1",
    regionId: "us-east-1",
  },
  "aws-oregon": {
    sourceId: "aws-regions",
    locator: "Available AWS Regions table — US West (Oregon), us-west-2",
    regionId: "us-west-2",
  },
  "aws-frankfurt": {
    sourceId: "aws-regions",
    locator: "Available AWS Regions table — Europe (Frankfurt), eu-central-1",
    regionId: "eu-central-1",
  },
  "aws-singapore": {
    sourceId: "aws-regions",
    locator:
      "Available AWS Regions table — Asia Pacific (Singapore), ap-southeast-1",
    regionId: "ap-southeast-1",
  },
  "aws-tokyo": {
    sourceId: "aws-regions",
    locator:
      "Available AWS Regions table — Asia Pacific (Tokyo), ap-northeast-1",
    regionId: "ap-northeast-1",
  },
  "aws-sydney": {
    sourceId: "aws-regions",
    locator:
      "Available AWS Regions table — Asia Pacific (Sydney), ap-southeast-2",
    regionId: "ap-southeast-2",
  },
  "aws-saopaulo": {
    sourceId: "aws-regions",
    locator:
      "Available AWS Regions table — South America (São Paulo), sa-east-1",
    regionId: "sa-east-1",
  },
  "aws-cape": {
    sourceId: "aws-regions",
    locator: "Available AWS Regions table — Africa (Cape Town), af-south-1",
    regionId: "af-south-1",
  },
  "google-iowa": {
    sourceId: "google-regions",
    locator:
      "Available regions and zones table — us-central1, Council Bluffs, Iowa",
    regionId: "us-central1",
  },
  "google-belgium": {
    sourceId: "google-regions",
    locator:
      "Available regions and zones table — europe-west1, St. Ghislain, Belgium",
    regionId: "europe-west1",
  },
  "google-mumbai": {
    sourceId: "google-regions",
    locator: "Available regions and zones table — asia-south1, Mumbai, India",
    regionId: "asia-south1",
  },
  "tsmc-hsinchu": {
    sourceId: "tsmc-fabs",
    locator:
      "TSMC Fabs — Corporate Headquarters & Fab 12A and Fab 12B, Hsinchu Science Park",
  },
  "tsmc-tainan": {
    sourceId: "tsmc-fabs",
    locator:
      "TSMC Fabs — Fab 14A/14B and Fab 18A/18B, Southern Taiwan Science Park, Tainan",
  },
  "asml-veldhoven": {
    sourceId: "asml-veldhoven",
    locator:
      "Veldhoven at a glance — global headquarters, R&D and manufacturing site",
  },
};
export const claims: Claim[] = Object.entries(geographicEvidence).flatMap(
  ([subjectId, { sourceId, locator }]) =>
    [
      {
        id: `${subjectId}-presence`,
        subjectId,
        label: "Public listing",
        statement:
          "The operator’s public documentation lists this region or city association.",
        classification: "Verified public data",
        verification: "Supported",
        evidence: [{ sourceId, locator }],
        reviewedDate: "2026-12-03",
        reviewAfterDays: 90,
        scope: "Public geographic listing only",
        limitations:
          "Does not establish operational capacity, specific AI workloads or exact facilities.",
      },
      {
        id: `${subjectId}-coordinates`,
        subjectId,
        label: "Approximate regional reference",
        statement:
          "Rounded city / region reference; not an exact facility location.",
        classification: "Illustrative example",
        verification: "Not applicable",
        evidence: [],
        scope: "Authored schematic placement",
        unit: "degrees longitude / latitude",
      },
      {
        id: `${subjectId}-operations`,
        subjectId,
        label: "Unknown operational values",
        statement:
          "Operational capacity, power, water, cooling and workload availability are unknown in this dataset.",
        classification: "Unknown",
        verification: "Unreviewed",
        evidence: [],
        limitations:
          "No operational measurements adopted from the public presence listing.",
      },
    ] satisfies Claim[],
);
