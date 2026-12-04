"use client";
import { useState } from "react";
import type { FeatureProps } from "@/types/atlas";
import { calculateImpact, type ImpactInputs } from "@/lib/impact";
import "./impact.css";
import { TermDefinition } from "@/components/knowledge/TermDefinition";
import { formatQuantity } from "@/lib/format";
const initial: ImpactInputs = {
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
};
const fields: [
  keyof Omit<ImpactInputs, "energyBoundary">,
  string,
  string,
  number,
  number,
][] = [
  ["users", "Active users", "people", 0, 1000000000],
  ["requests", "Requests per user per day", "requests / day", 0, 100000],
  ["inputTokens", "Input per request", "tokens", 0, 10000000],
  ["outputTokens", "Output per request", "tokens", 0, 10000000],
  ["energyWh", "Energy per request", "Wh / request", 0, 100000],
  ["pue", "Power usage effectiveness", "facility / IT energy", 1, 5],
  ["wue", "Direct cooling water intensity", "L / IT kWh", 0, 100],
  ["carbon", "Grid carbon intensity", "g CO₂e / facility kWh", 0, 2000],
  ["gridWater", "Electricity water intensity", "L / facility kWh", 0, 100],
];
const fmt = (n: number) => formatQuantity(n);
export default function ImpactSimulator({
  technical,
  onInspect,
  onNavigate,
}: FeatureProps) {
  const [inputs, setInputs] = useState<ImpactInputs>(initial);
  const [uncertainty, setUncertainty] = useState(30);
  const r = calculateImpact(inputs);
  function set<K extends keyof ImpactInputs>(key: K, value: ImpactInputs[K]) {
    setInputs((v) => ({ ...v, [key]: value }));
  }
  const formulas = [
    [
      "Requests",
      `${fmt(inputs.users)} users × ${fmt(inputs.requests)} daily requests × ${inputs.period} days`,
    ],
    [
      "IT energy",
      inputs.energyBoundary === "it"
        ? "requests × Wh/request ÷ 1,000"
        : "facility kWh ÷ PUE",
    ],
    [
      "Facility energy",
      inputs.energyBoundary === "it"
        ? "IT kWh × PUE"
        : "requests × Wh/request ÷ 1,000 (PUE already included)",
    ],
    ["Direct water", "IT kWh × direct WUE (L / IT kWh)"],
    ["Indirect water", "facility kWh × electricity water intensity (L / kWh)"],
    ["Operational carbon", "facility kWh × grid g CO₂e/kWh ÷ 1,000"],
  ];
  function inspect() {
    onInspect({
      id: "impact-methodology",
      title: "Resource accounting boundary",
      subtitle: "User-configured scenario, not a measurement",
      description:
        "Energy per request is an explicit assumption for the chosen workload. Actual energy depends on model, hardware, batching, utilization, token lengths and system boundaries.",
      technical:
        "Facility energy = IT energy × PUE. Direct water uses IT energy; indirect electricity water and grid emissions use facility energy. Facility-bounded input is divided by PUE to recover IT energy. Tokens are reported separately and do not rescale the per-request energy assumption.",
      why: "A consistent boundary prevents multiplying overhead twice or treating an illustrative request factor as universal.",
      classification: "User-configured simulation",
      metrics: [
        {
          label: "Energy boundary",
          value: inputs.energyBoundary.toUpperCase(),
        },
        { label: "Period", value: `${inputs.period} days` },
      ],
      sources: [],
    });
  }
  return (
    <section className="feature-scroll impact">
      <header className="feature-header">
        <div>
          <p className="eyebrow">RESOURCE ACCOUNTING / SCENARIO WORKBENCH</p>
          <h1>What does demand require?</h1>
          <p className="muted">
            {technical
              ? "Trace energy boundaries, direct cooling and upstream electricity impacts."
              : "Change the assumptions. See how a workload connects to electricity, cooling and emissions."}
          </p>
        </div>
        <span className="pill">User-configured simulation</span>
      </header>
      <div className="impact-toolbar">
        <div role="group" aria-label="Scenario presets">
          <button
            className="secondary-button"
            onClick={() => setInputs(initial)}
          >
            Small service
          </button>
          <button
            className="secondary-button"
            onClick={() =>
              setInputs({
                ...initial,
                users: 100000,
                requests: 20,
                inputTokens: 2000,
                outputTokens: 500,
                energyWh: 2,
              })
            }
          >
            High-demand scenario
          </button>
          <button
            className="secondary-button"
            onClick={() =>
              setInputs({ ...initial, wue: 0, carbon: 50, gridWater: 0.2 })
            }
          >
            Low-intensity scenario
          </button>
        </div>
        <label>
          Period
          <select
            value={inputs.period}
            onChange={(e) => set("period", +e.target.value)}
          >
            <option value={1}>Daily · 1 day</option>
            <option value={30}>30 days</option>
            <option value={365}>Annual · 365 days</option>
          </select>
        </label>
      </div>
      <p className="impact-notice">
        All preset values are illustrative assumptions, not provider estimates.
        The per-request energy factor must match your token lengths and
        workload; changing token counts alone changes token totals only.
      </p>
      <div className="impact-layout">
        <div className="impact-controls">
          <h2>Configure assumptions</h2>
          <label className="impact-field">
            Energy-factor boundary
            <select
              value={inputs.energyBoundary}
              onChange={(e) =>
                set("energyBoundary", e.target.value as "it" | "facility")
              }
            >
              <option value="it">IT equipment only — apply PUE</option>
              <option value="facility">
                Whole facility — PUE already included
              </option>
            </select>
          </label>
          {fields.map(([key, label, unit, min, max]) => (
            <div className="impact-field" key={key}>
              <span>
                {label}
                {(key === "pue" || key === "wue") && (
                  <TermDefinition
                    termId={key}
                    technical={technical}
                    onInspect={onInspect}
                    onNavigate={onNavigate}
                  >
                    {key.toUpperCase()}
                  </TermDefinition>
                )}
                <small>{unit}</small>
              </span>
              <input
                aria-label={label}
                type="number"
                min={min}
                max={max}
                step="any"
                value={inputs[key]}
                onChange={(e) =>
                  set(key, Math.min(max, Math.max(min, Number(e.target.value))))
                }
              />
            </div>
          ))}
        </div>
        <div className="impact-results" aria-live="polite">
          <div className="metric-grid">
            {[
              ["Requests", r.requests, ""],
              ["Processed tokens", r.tokens, "tokens"],
              ["Facility electricity", r.facilityKwh, "kWh"],
              ["Operational emissions", r.carbonKg, "kg CO₂e"],
              ["Direct cooling water", r.directWaterLiters, "L"],
              ["Electricity-related water", r.indirectWaterLiters, "L"],
            ].map(([label, value, unit]) => (
              <div className="metric" key={label}>
                <span>{label}</span>
                <strong>
                  {fmt(Number(value))} <small>{unit}</small>
                </strong>
              </div>
            ))}
          </div>
          <div className="impact-flow">
            <p className="eyebrow">ENERGY BOUNDARY / {inputs.period} DAYS</p>
            <div className="flow-source">
              <span>Grid electricity</span>
              <strong>{fmt(r.facilityKwh)} kWh</strong>
            </div>
            <div className="flow-split">
              <div>
                <span>IT equipment</span>
                <strong>{fmt(r.itKwh)} kWh</strong>
                <small>Compute, memory & networking</small>
              </div>
              <div>
                <span>Facility overhead</span>
                <strong>{fmt(r.overheadKwh)} kWh</strong>
                <small>Cooling & power conversion</small>
              </div>
            </div>
            <p className="muted">
              PUE = facility energy / IT energy. Direct water uses IT kWh;
              electricity-related water uses facility kWh. Water figures
              represent assumed consumption intensities, not withdrawal.
            </p>
          </div>
          <div className="impact-sensitivity">
            <h2>Energy sensitivity</h2>
            <label className="range-field">
              Assumed energy-factor variation <output>±{uncertainty}%</output>
              <input
                type="range"
                min="0"
                max="90"
                value={uncertainty}
                onChange={(e) => setUncertainty(+e.target.value)}
              />
            </label>
            <div className="sensitivity-bar">
              <span>{fmt(r.facilityKwh * (1 - uncertainty / 100))} kWh</span>
              <i />
              <span>{fmt(r.facilityKwh * (1 + uncertainty / 100))} kWh</span>
            </div>
            <p className="muted">
              Scenario range, not a confidence interval. Varies only energy per
              request; all other assumptions remain fixed. Water and emissions
              scale proportionally. Geographic, seasonal, marginal-grid and
              workload uncertainty are not modeled.
            </p>
          </div>
          <details className="impact-formulas" open>
            <summary>Inspect the formulas</summary>
            {formulas.map(([name, formula]) => (
              <div key={name}>
                <span>{name}</span>
                <code>{formula}</code>
              </div>
            ))}
            <button className="secondary-button" onClick={inspect}>
              Open accounting methodology ↗
            </button>
          </details>
          <p className="muted impact-limits">
            Operational scope only. Excludes embodied hardware emissions,
            construction, network/device energy and training allocation. Average
            input factors cannot establish the marginal impact of one additional
            request. Annual totals assume constant demand and intensity; this is
            a scenario, not a forecast.
          </p>
        </div>
      </div>
    </section>
  );
}
