"use client";
import { useState } from "react";
import type { FeatureProps, Level } from "@/types/atlas";
import {
  glossary,
  inferenceSteps,
  supplyNodes,
  trainingSteps,
} from "./content";
import "../journey/journey.css";
import { sourcesForModelSubject } from "@/data/reviews/model";
import { getTerm, termToInspection } from "@/data/knowledge";
export const referenceExplanations = {
  training:
    "Backpropagation computes gradients; the optimizer uses them to update trainable weights. Saved activations, gradients and optimizer state can add memory requirements.",
  inference:
    "Ordinary inference uses forward computation with fixed weights. A dense full-attention KV payload scales with cached length and batch size; windowed and preallocated caches behave differently.",
  comparison:
    "Training emphasizes throughput over many examples and often stores gradients and optimizer state. Inference balances latency, throughput, model memory and KV-cache capacity. Neither has a universal per-request energy or water figure.",
  illustrativeWeights: "Three illustrative values, not a real model.",
};
export default function ReferenceExplorer({
  view,
  technical,
  onInspect,
  onNavigate,
}: FeatureProps & { view: "training" | "supply" | "glossary" }) {
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(2);
  const inspect = (
    name: string,
    description: string,
    detail: string,
    level: Level,
  ) => {
    const term = getTerm(name);
    if (term) {
      onInspect(termToInspection(term));
      return;
    }
    onInspect({
      id: name,
      title: name,
      subtitle: "Conceptual educational reference",
      description,
      technical: detail,
      why: "Understanding this relationship connects physical infrastructure to model behavior.",
      classification: "Illustrative example",
      sources: [
        ...(view === "training"
          ? sourcesForModelSubject(`training-step-${step}`).concat(
              sourcesForModelSubject(`inference-step-${step}`),
            )
          : []),
        {
          name: "AI Atlas conceptual explanation",
          classification: "Illustrative example",
          methodology:
            "Authored educational summary; simplified to expose the role of each component.",
          limitations:
            "Not a specific vendor architecture or verified company supply relationship.",
        },
      ],
      nextLevel: level,
    });
  };
  if (view === "training")
    return (
      <section className="feature-scroll">
        <header className="feature-header">
          <div>
            <div className="eyebrow">LEARN ONCE · GENERATE MANY TIMES</div>
            <h1>Training vs. inference</h1>
            <p className="muted">
              Step through two different jobs performed by similar hardware.
            </p>
          </div>
          <span className="pill">CONCEPTUAL COMPARISON</span>
        </header>
        <div className="journey-controls">
          <button
            className="secondary-button"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            ← Previous
          </button>
          <button
            className="primary-button"
            onClick={() => setStep((step + 1) % 6)}
          >
            {step === 5 ? "Restart comparison" : "Next step →"}
          </button>
          <span className="muted">
            Step {step + 1} of 6 · steps are conceptual, not synchronized timing
          </span>
        </div>
        <div className="reference-layout">
          {[
            { title: "Training", steps: trainingSteps, training: true },
            { title: "Inference", steps: inferenceSteps, training: false },
          ].map((track) => (
            <article
              className={`reference-track ${track.training ? "" : "inference"}`}
              key={track.title}
            >
              <div className="eyebrow">
                {track.training ? "BUILD CAPABILITY" : "USE CAPABILITY"}
              </div>
              <h2>{track.title}</h2>
              <p className="muted">
                {track.training
                  ? "Parameters change during optimization."
                  : "Ordinary generation keeps parameters fixed."}
              </p>
              <ol>
                {track.steps.map(([name], i) => (
                  <li key={name} data-active={i === step}>
                    <button
                      className="secondary-button"
                      onClick={() => setStep(i)}
                    >
                      {i + 1}. {name}
                    </button>
                  </li>
                ))}
              </ol>
              <div
                className="weight-demo"
                aria-label={`${track.title} illustrative weights`}
              >
                {[0.42, -0.18, 0.73].map((weight, i) => (
                  <span key={i}>
                    {(
                      weight +
                      (track.training && step >= 4 ? [0.03, -0.02, 0.01][i] : 0)
                    ).toFixed(2)}
                  </span>
                ))}
              </div>
              <p>
                {track.training && step >= 4
                  ? "Weights updated: optimizer step applied."
                  : "Weights: " +
                    (track.training
                      ? "waiting for optimizer step."
                      : "unchanged throughout generation.")}
              </p>
              <p className="journey-note">
                {referenceExplanations.illustrativeWeights}
              </p>
              <button
                className="secondary-button"
                onClick={() =>
                  inspect(
                    `${track.title}: ${track.steps[step][0]}`,
                    track.steps[step][1],
                    track.training
                      ? referenceExplanations.training
                      : referenceExplanations.inference,
                    6,
                  )
                }
              >
                Inspect this stage
              </button>
            </article>
          ))}
        </div>
        <div className="reference-explanation">
          <strong>
            {trainingSteps[step][0]} / {inferenceSteps[step][0]}
          </strong>
          <p>
            {trainingSteps[step][1]} {inferenceSteps[step][1]}
          </p>
          {technical && <p>{referenceExplanations.comparison}</p>}
          <button className="secondary-button" onClick={() => onNavigate(6)}>
            Explore transformer ↗
          </button>
        </div>
      </section>
    );
  if (view === "supply") {
    const item = supplyNodes[selected];
    return (
      <section className="feature-scroll">
        <header className="feature-header">
          <div>
            <div className="eyebrow">THE SYSTEM BEHIND THE SYSTEM</div>
            <h1>AI supply chain</h1>
            <p className="muted">
              Select a role to trace its dependencies. No single company owns
              the whole stack.
            </p>
          </div>
          <span className="pill">ILLUSTRATIVE RELATIONSHIPS</span>
        </header>
        <p className="journey-note">
          Read from applications down toward enabling industries. These
          role-level links are conceptual, not verified procurement
          relationships. Actual supply chains branch and vary.
        </p>
        <div
          className="supply-connections"
          aria-label="Conceptual supply dependencies"
        >
          <svg
            viewBox="0 0 800 130"
            role="img"
            aria-label="Applications depend on model services, which depend on data centers and accelerator servers; hardware depends on fabrication and packaging while facilities depend on power and cooling."
          >
            <defs>
              <marker
                id="supply-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,0 L8,4 L0,8" fill="#72b4ff" />
              </marker>
            </defs>
            {[
              [0, 1],
              [1, 2],
              [1, 3],
              [2, 7],
              [3, 4],
              [4, 5],
              [5, 6],
              [5, 8],
            ].map(([from, to]) => (
              <path
                key={`${from}-${to}`}
                d={`M${44 + from * 88},64 Q${44 + (from + to) * 44},${from === 2 ? 120 : 12} ${44 + to * 88},64`}
                fill="none"
                stroke={
                  selected === from || selected === to ? "#a898ff" : "#36516d"
                }
                strokeWidth="2"
                markerEnd="url(#supply-arrow)"
              />
            ))}
            {supplyNodes.map((node, index) => (
              <g key={node.name}>
                <circle
                  cx={44 + index * 88}
                  cy="64"
                  r="17"
                  fill={selected === index ? "#39305f" : "#142437"}
                  stroke="#72b4ff"
                />
                <text
                  x={44 + index * 88}
                  y="68"
                  textAnchor="middle"
                  fill="#dbeaff"
                  fontSize="12"
                >
                  {index + 1}
                </text>
              </g>
            ))}
          </svg>
          <p className="journey-note">
            Arrows mean “depends on”. Numbers correspond to the inspectable
            roles below. Connections are selected examples, not an exhaustive
            procurement map.
          </p>
        </div>
        <div className="supply-grid">
          {supplyNodes.map((node, index) => (
            <button
              className="supply-node"
              key={node.name}
              data-active={selected === index}
              onClick={() => {
                setSelected(index);
                inspect(
                  node.name,
                  node.detail,
                  `Depends on: ${node.depends}. The graph groups roles rather than claiming specific supplier contracts.`,
                  node.level,
                );
              }}
            >
              <span className="eyebrow">
                {String(index + 1).padStart(2, "0")} /{" "}
                {index < 2
                  ? "DEMAND"
                  : index < 6
                    ? "INFRASTRUCTURE"
                    : "ENABLERS"}
              </span>
              <h2>{node.name}</h2>
              <small>{node.detail}</small>
            </button>
          ))}
        </div>
        <div className="reference-explanation">
          <strong>{item.name}</strong>
          <p>Depends on: {item.depends}.</p>
          <button
            className="secondary-button"
            onClick={() => onNavigate(item.level)}
          >
            Explore related level {item.level} ↗
          </button>
          <button className="secondary-button" onClick={() => onNavigate(1)}>
            Find infrastructure on the world map ↗
          </button>
        </div>
      </section>
    );
  }
  const matches = glossary.filter((item) =>
    `${item.term} ${item.definition} ${item.technical}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <section className="feature-scroll">
      <header className="feature-header">
        <div>
          <div className="eyebrow">A FIELD GUIDE TO THE INVISIBLE</div>
          <h1>Glossary</h1>
          <p className="muted">Understand a term. Then see it in the system.</p>
        </div>
        <span className="pill">{matches.length} CONCEPTS</span>
      </header>
      <input
        className="glossary-search"
        aria-label="Search glossary"
        placeholder="Search tokens, memory, cooling…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {matches.length === 0 && (
        <p role="status">No concepts match “{query}”. Try a shorter term.</p>
      )}
      <div className="glossary-grid">
        {matches.map((item) => (
          <article className="glossary-term" key={item.term}>
            <h2>{item.term}</h2>
            <span className="pill">{item.kind}</span>
            <p>{technical ? item.technical : item.definition}</p>
            <button
              className="secondary-button"
              onClick={() =>
                inspect(item.term, item.definition, item.technical, item.level)
              }
            >
              Inspect
            </button>
            <button
              className="secondary-button"
              onClick={() => onNavigate(item.level)}
            >
              Visualize ↗
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
