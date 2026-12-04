import type { ImpactInputs } from "@/lib/impact";
/** Authored scenarios, not measurements or benchmarks for any provider or model. */
export const impactPresets: Record<"small" | "high" | "low", ImpactInputs> = {
  small: {
    users: 1000,
    requests: 10,
    inputTokens: 500,
    outputTokens: 250,
    energyWh: 0.5,
    energyBoundary: "it",
    pue: 1.2,
    wue: 0.5,
    carbon: 300,
    gridWater: 1,
    period: 1,
  },
  high: {
    users: 100000,
    requests: 20,
    inputTokens: 2000,
    outputTokens: 500,
    energyWh: 2,
    energyBoundary: "it",
    pue: 1.2,
    wue: 0.5,
    carbon: 300,
    gridWater: 1,
    period: 1,
  },
  low: {
    users: 1000,
    requests: 10,
    inputTokens: 500,
    outputTokens: 250,
    energyWh: 0.5,
    energyBoundary: "it",
    pue: 1.2,
    wue: 0,
    carbon: 50,
    gridWater: 0.2,
    period: 1,
  },
};
export const environmentContent = {
  emissionsLabel: "Electricity-related emissions",
  directWaterFormula:
    "IT kWh × assumed direct cooling consumption intensity (L / IT kWh)",
  waterBoundaryNote:
    "Water totals use assumed consumption factors. Do not substitute a published WUE without checking its site/source, humidification/cooling and consumption/withdrawal boundaries.",
  presetNotice:
    "All preset values are illustrative assumptions, not provider estimates. The per-request energy factor must match your token lengths and workload; changing token counts alone changes token totals only.",
  description:
    "Energy per request is a workload-specific assumption, not a universal footprint.",
  technical:
    "For this electricity-only scenario, facility electricity = IT electricity × PUE. The two energy quantities and ratio use a matching period and boundary. Cooling consumption uses IT kWh; electricity-related water and emissions use facility kWh. A facility-bounded request factor is not multiplied by PUE again.",
  why: "Matching units, reporting periods and boundaries avoids double-counting overhead or confusing different water metrics.",
  facilityLabel: "Assumed grid-supplied facility electricity",
  accountingNote:
    "PUE = facility energy / IT energy for a consistent boundary and period. Here the ratio is applied to an assumed electricity-only supply; it is not a measured facility PUE.",
  sensitivityNote:
    "Scenario range, not a confidence interval. Only request energy varies; water and electricity-related emissions change proportionally with the other factors fixed. Climate, marginal-grid response and workload variation are not modeled.",
  limitations:
    "Electricity-related operational scenario only. Excludes onsite fuel emissions, embodied hardware, construction, network/device energy and training allocation. Grid factors must match the intended geography, year and electricity boundary; average factors do not establish the marginal effect of one request. Annual totals assume constant demand and intensity.",
};
