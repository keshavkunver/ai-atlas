import type { Source } from "@/types/atlas";
import type { FactReview } from "@/types/knowledge";
export const environmentReviewSources: Record<string, Source> = {
  "review-environment-doe": {
    name: "DOE Best Practices Guide for Energy-Efficient Data Center Design (2024)",
    url: "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope: "Sections8.1 and8.3: PUE/WUE denominator and reporting boundaries.",
    methodology:
      "Reviewed relevant metric definitions in the primary design guide.",
    limitations:
      "No published average or facility factor is adopted by the simulator.",
  },
  "review-environment-wue": {
    name: "The Green Grid White Paper35 — WUE",
    url: "https://www.thegreengrid.org/system/files/store/WUE_v1.pdf",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope:
      "Equations1–4 and annual water-use boundary discussion, printed pages4–7.",
    methodology:
      "Reviewed site/source accounting and the IT-energy denominator.",
    limitations:
      "Its site/source water-use metrics are not interchangeable with an arbitrary cooling-consumption factor.",
  },
  "review-environment-epa": {
    name: "EPA — Determining Emissions from Electricity Use",
    url: "https://www.epa.gov/system/files/documents/2025-01/using-egrid-to-determine-emissions.pdf",
    verifiedDate: "2026-12-03",
    classification: "Verified public data",
    scope:
      "Steps1 and3: matched period/region, average versus nonbaseload rates and electricity × emission factor.",
    methodology:
      "Reviewed primary calculation guidance; app units are explicit and independently checked.",
    limitations:
      "No eGRID factor is imported. The simplified scenario does not represent full operational or lifecycle emissions.",
  },
};
const review = (
  id: string,
  field: string,
  reviewedText: string,
  verdict: FactReview["verdict"],
  evidence: FactReview["evidence"],
  scope: string,
): FactReview => ({
  id: `environment-${id}`,
  subjectId: "environment",
  contentPath: "src/data/environment.ts",
  field,
  reviewedText,
  verdict,
  evidence,
  reviewedDate: "2026-12-03",
  reviewer: "/root",
  scope,
});
const doe = [
  {
    sourceId: "review-environment-doe",
    locator:
      "Section8.1: PUE is facility energy divided by IT energy for the same reporting boundary.",
  },
];
const wue = [
  {
    sourceId: "review-environment-wue",
    locator:
      "Equations2–4; annual water use includes site/source categories with IT energy denominator.",
  },
];
const epa = [
  {
    sourceId: "review-environment-epa",
    locator:
      "Steps1a–1d and3: choose applicable year/region/rate and multiply electricity by the factor.",
  },
];
export const environmentReviews: FactReview[] = [
  review(
    "emissions",
    "emissionsLabel",
    "Electricity-related emissions",
    "Corrected",
    epa,
    "Output covers the chosen electricity factor, not all operational sources.",
  ),
  review(
    "direct-formula",
    "directWaterFormula",
    "IT kWh × assumed direct cooling consumption intensity (L / IT kWh)",
    "Corrected",
    wue,
    "Dimensional derivation under the chosen input definition; no measured factor endorsed.",
  ),
  review(
    "water-boundary",
    "waterBoundaryNote",
    "Water totals use assumed consumption factors. Do not substitute a published WUE without checking its site/source, humidification/cooling and consumption/withdrawal boundaries.",
    "Qualified",
    wue,
    "Separates the app contract from differing published numerator boundaries.",
  ),
  review(
    "presets",
    "presetNotice",
    "All preset values are illustrative assumptions, not provider estimates. The per-request energy factor must match your token lengths and workload; changing token counts alone changes token totals only.",
    "Assumption",
    [],
    "Authored scenario disclosure, not a benchmark.",
  ),
  review(
    "request-factor",
    "description",
    "Energy per request is a workload-specific assumption, not a universal footprint.",
    "Assumption",
    [],
    "The app makes no measured per-request assertion.",
  ),
  review(
    "technical",
    "technical",
    "For this electricity-only scenario, facility electricity = IT electricity × PUE. The two energy quantities and ratio use a matching period and boundary. Cooling consumption uses IT kWh; electricity-related water and emissions use facility kWh. A facility-bounded request factor is not multiplied by PUE again.",
    "Qualified",
    [...doe, ...wue, ...epa],
    "Explicit electricity-only modeling boundary; algebra checked separately.",
  ),
  review(
    "why",
    "why",
    "Matching units, reporting periods and boundaries avoids double-counting overhead or confusing different water metrics.",
    "Supported",
    [...doe, ...wue, ...epa],
    "Accounting consistency, not assurance of realistic inputs.",
  ),
  review(
    "grid",
    "facilityLabel",
    "Assumed grid-supplied facility electricity",
    "Assumption",
    [],
    "All facility electricity is treated as grid-supplied in this scenario.",
  ),
  review(
    "pue",
    "accountingNote",
    "PUE = facility energy / IT energy for a consistent boundary and period. Here the ratio is applied to an assumed electricity-only supply; it is not a measured facility PUE.",
    "Qualified",
    doe,
    "Does not infer site performance from the preset ratio.",
  ),
  review(
    "sensitivity",
    "sensitivityNote",
    "Scenario range, not a confidence interval. Only request energy varies; water and electricity-related emissions change proportionally with the other factors fixed. Climate, marginal-grid response and workload variation are not modeled.",
    "Illustrative",
    [],
    "Algebraic scenario sweep, not an empirical uncertainty distribution.",
  ),
  review(
    "limits",
    "limitations",
    "Electricity-related operational scenario only. Excludes onsite fuel emissions, embodied hardware, construction, network/device energy and training allocation. Grid factors must match the intended geography, year and electricity boundary; average factors do not establish the marginal effect of one request. Annual totals assume constant demand and intensity.",
    "Qualified",
    epa,
    "Documents omitted processes and average-factor limits.",
  ),
  review(
    "small",
    "presets.small",
    '{"users":1000,"requests":10,"inputTokens":500,"outputTokens":250,"energyWh":0.5,"energyBoundary":"it","pue":1.2,"wue":0.5,"carbon":300,"gridWater":1,"period":1}',
    "Assumption",
    [],
    "Every numeric value is an authored scenario input, not an external measurement.",
  ),
  review(
    "high",
    "presets.high",
    '{"users":100000,"requests":20,"inputTokens":2000,"outputTokens":500,"energyWh":2,"energyBoundary":"it","pue":1.2,"wue":0.5,"carbon":300,"gridWater":1,"period":1}',
    "Assumption",
    [],
    "Every numeric value is an authored scenario input, not an external measurement.",
  ),
  review(
    "low",
    "presets.low",
    '{"users":1000,"requests":10,"inputTokens":500,"outputTokens":250,"energyWh":0.5,"energyBoundary":"it","pue":1.2,"wue":0,"carbon":50,"gridWater":0.2,"period":1}',
    "Assumption",
    [],
    "Zero direct cooling consumption does not assert zero overall water demand or a real cooling design.",
  ),
];
