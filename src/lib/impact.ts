export interface ImpactInputs {
  users: number;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  energyWh: number;
  energyBoundary: "it" | "facility";
  pue: number;
  wue: number;
  carbon: number;
  gridWater: number;
  period: number;
}
export function calculateImpact(i: ImpactInputs) {
  for (const [key, value] of Object.entries(i)) {
    if (
      key !== "energyBoundary" &&
      (typeof value !== "number" || !Number.isFinite(value) || value < 0)
    )
      throw new Error(`${key} must be finite and nonnegative`);
  }
  if (
    i.pue < 1 ||
    i.period <= 0 ||
    !["it", "facility"].includes(i.energyBoundary)
  )
    throw new Error(
      "PUE ≥ 1, positive period and a defined energy boundary required",
    );
  const requests = i.users * i.requests * i.period;
  const energyKwh = (requests * i.energyWh) / 1000;
  const itKwh = i.energyBoundary === "it" ? energyKwh : energyKwh / i.pue;
  const facilityKwh =
    i.energyBoundary === "facility" ? energyKwh : energyKwh * i.pue;
  const result = {
    requests,
    tokens: requests * (i.inputTokens + i.outputTokens),
    itKwh,
    facilityKwh,
    overheadKwh: facilityKwh - itKwh,
    directWaterLiters: itKwh * i.wue,
    indirectWaterLiters: facilityKwh * i.gridWater,
    carbonKg: (facilityKwh * i.carbon) / 1000,
  };
  if (Object.values(result).some((v) => !Number.isFinite(v)))
    throw new Error("Scenario exceeds numeric limits");
  return result;
}
