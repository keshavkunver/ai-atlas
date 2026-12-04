"use client";
import { useState } from "react";
import type { FeatureProps } from "@/types/atlas";
import {
  attention,
  cosineSimilarity,
  kvCacheBytes,
  multiply,
  sampleWithSeed,
  samplingDistribution,
} from "@/lib/math";
import "./lab.css";
import { sourcesForModelSubject } from "@/data/reviews/model";
import { TermGuide } from "@/components/knowledge/TermGuide";
import { TermText } from "@/components/knowledge/TermText";
export const modelStages = [
  [
    "Tokenization",
    "Split text into discrete vocabulary pieces. This exhibit splits words and punctuation for illustration; it is not a production tokenizer.",
  ],
  [
    "Embeddings",
    "Look up learned token vectors. Position information may be added to embeddings or applied within attention, as with rotary encodings. The vectors below are hand-chosen examples.",
  ],
  [
    "Attention",
    "Scaled query–key dot products pass through a causal mask and softmax to weight value vectors from the current and earlier positions.",
  ],
  [
    "Feed-forward",
    "A position-wise neural network transforms each token representation. Residual connections add a sublayer input to its output; normalization placement and design vary.",
  ],
  [
    "Logits",
    "Project the final hidden state into one score per vocabulary item. Scores are not yet probabilities.",
  ],
  [
    "Sampling",
    "Temperature and candidate filters form a distribution, then a token is sampled. Append it and repeat autoregressively.",
  ],
];
export const labExplanations = {
  context:
    "This simplified budget assumes input plus generated output share one context limit; model and API limits vary. The splitter above cannot estimate a real model’s token count.",
  cacheConfiguration:
    "Toy dense, full-attention cache: 24 layers, 8 KV heads, 64 dimensions; batch 1. Packed K/V payload only; excludes allocator, quantization metadata and higher-precision residuals.",
  cacheFormula: "2 × layers × tokens × KV heads × head dimension × bytes",
  cacheLimitations:
    "Cached keys and values avoid recomputing past projections. Lower precision reduces this payload; quality and runtime support vary. Sliding-window caches may stop growing. Weights and activations require additional memory.",
  matrix: "Edit each 2 × 2 matrix. Each result is a row–column dot product.",
  embedding:
    "Hand-chosen 3D vectors. Illustrative geometry, not a learned embedding.",
  cosineFormula: "cos(θ) = (a · b) / (‖a‖ ‖b‖)",
  attention:
    "Calculated from two-dimensional vectors. Keys: [1,0], [.7,.7], [0,1]. Select any cell to inspect its query row. Future positions are masked.",
  attentionFormula: "softmax(QKᵀ / √dₖ + causal mask) V",
  sampling:
    "Stable softmax → top-k → renormalize → smallest nucleus reaching top-p → renormalize. A deterministic pseudo-random generator selects the toy sample; this is not a model response.",
  codePointUnit: "Unicode code points",
};
const toyVectors = [
  [1, 0.1, 0.2],
  [0.9, 0.2, 0.1],
  [0.1, 1, 0.2],
];
export default function ModelLab({
  technical,
  onInspect,
  onNavigate,
  initialTab = "transformer",
}: FeatureProps & { initialTab?: "transformer" | "math" }) {
  const [tab, setTab] = useState(initialTab);
  const [text, setText] = useState("The curious machine learns.");
  const [selected, setSelected] = useState(2);
  const [a, setA] = useState([1, 2, 3, 4]);
  const [b, setB] = useState([2, 0, 1, 2]);
  const [temperature, setTemperature] = useState(1);
  const [topK, setTopK] = useState(4);
  const [topP, setTopP] = useState(1);
  const [draw, setDraw] = useState<number | null>(null);
  const [context, setContext] = useState(4096);
  const [output, setOutput] = useState(512);
  const [bits, setBits] = useState(16);
  const [seed, setSeed] = useState(42);
  const [currentSeed, setCurrentSeed] = useState(42);
  const [sampleCount, setSampleCount] = useState(0);
  const [queryIndex, setQueryIndex] = useState(2);
  const [queryX, setQueryX] = useState(0);
  const pieces = text.match(/\p{L}+|\p{N}+|[^\s\p{L}\p{N}]/gu) ?? [];
  const product = multiply(
    [a.slice(0, 2), a.slice(2)],
    [b.slice(0, 2), b.slice(2)],
  );
  const distribution = samplingDistribution(
    [3.2, 2.1, 1.4, 0.5],
    temperature,
    topK,
    topP,
  );
  const queries = [
    [1, 0],
    [0.7, 0.7],
    [queryX, 1],
  ];
  const attended = attention(
    queries,
    [
      [1, 0],
      [0.7, 0.7],
      [0, 1],
    ],
    [
      [1, 0],
      [0.5, 0.5],
      [0, 1],
    ],
    true,
  );
  function inspect(i: number) {
    setSelected(i);
    onInspect({
      id: `model-stage-${i}`,
      title: modelStages[i][0],
      subtitle: "Illustrative decoder-only transformer",
      description: modelStages[i][1],
      technical:
        "A conceptual causal-decoder pipeline: attention and feed-forward blocks repeat across layers and during decoding. Normalization, positions and block design vary.",
      why: "Together, these stages turn context into next-token scores and a decoding choice.",
      classification: "Illustrative example",
      sources: sourcesForModelSubject(`model-stage-${i}`),
      related: [{ label: "Mathematical operations", level: 7 }],
    });
  }
  function sample() {
    const result = sampleWithSeed(distribution, currentSeed);
    setCurrentSeed(result.nextSeed);
    setDraw(result.index);
    setSampleCount((count) => count + 1);
  }
  return (
    <section className="feature-scroll lab">
      <header className="feature-header">
        <div>
          <p className="eyebrow">COMPUTATIONAL MICROSCOPE / 06—07</p>
          <h1>Inside the model</h1>
          <p className="muted">
            {technical
              ? "Inspect a conceptual causal decoder and calculate its core operations."
              : "Watch words become numbers, then a choice of what comes next."}
          </p>
        </div>
        <span className="pill">Illustrative, local calculations</span>
      </header>
      <TermGuide
        termIds={["transformer", "token", "inference"]}
        technical={technical}
        onInspect={onInspect}
        onNavigate={onNavigate}
      />
      <div className="lab-tabs" role="group" aria-label="Laboratory view">
        <button
          aria-pressed={tab === "transformer"}
          onClick={() => {
            setTab("transformer");
            onNavigate(6);
          }}
        >
          Transformer
        </button>
        <button
          aria-pressed={tab === "math"}
          onClick={() => {
            setTab("math");
            onNavigate(7);
          }}
        >
          Mathematics
        </button>
      </div>
      {tab === "transformer" ? (
        <>
          <div className="lab-panel">
            <label htmlFor="lab-prompt">Input text</label>
            <textarea
              id="lab-prompt"
              maxLength={1000}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <p className="muted">
              Illustrative word / punctuation splitter ·{" "}
              {Array.from(text).length} {labExplanations.codePointUnit} ·{" "}
              {pieces.length} pieces · no production token IDs
            </p>
            <div className="token-strip">
              {pieces.map((piece, i) => (
                <span key={i}>{piece}</span>
              ))}
            </div>
          </div>
          <div className="transformer-pipeline">
            {modelStages.map(([name], i) => (
              <button
                key={name}
                className={selected === i ? "selected" : ""}
                onClick={() => inspect(i)}
              >
                <small>0{i + 1}</small>
                <strong>{name}</strong>
                <span>
                  {i === 2
                    ? "Q · K · V"
                    : i === 3
                      ? "Norm + residual"
                      : i === 5
                        ? "↻ append & repeat"
                        : "↓"}
                </span>
              </button>
            ))}
          </div>
          <div className="lab-panel stage-description">
            <p className="eyebrow">SELECTED STAGE / {selected + 1}</p>
            <h2>{modelStages[selected][0]}</h2>
            <p>
              <TermText
                text={modelStages[selected][1]}
                technical={technical}
                onInspect={onInspect}
                onNavigate={onNavigate}
              />
            </p>
            <button
              className="secondary-button"
              onClick={() => {
                setTab("math");
                onNavigate(7);
              }}
            >
              Open the mathematical workbench →
            </button>
          </div>
          <div className="lab-two">
            <div className="lab-panel">
              <h2>Context budget</h2>
              <label>
                Context capacity (tokens)
                <input
                  type="number"
                  min="1"
                  max="1000000"
                  value={context}
                  onChange={(e) =>
                    setContext(
                      Math.min(1000000, Math.max(1, Number(e.target.value))),
                    )
                  }
                />
              </label>
              <label>
                Reserved output tokens
                <input
                  type="number"
                  min="0"
                  max="1000000"
                  value={output}
                  onChange={(e) =>
                    setOutput(
                      Math.min(1000000, Math.max(0, Number(e.target.value))),
                    )
                  }
                />
              </label>
              <strong>
                {Math.max(0, context - output).toLocaleString()} input-token
                capacity
              </strong>
              <p className="muted">
                {output > context
                  ? "Output reservation exceeds capacity."
                  : "Prompt, system instructions, history and retrieved text share this space."}{" "}
                {labExplanations.context}
              </p>
            </div>
            <div className="lab-panel">
              <h2>KV cache & precision</h2>
              <p className="muted">{labExplanations.cacheConfiguration}</p>
              <label>
                Cache precision
                <select
                  value={bits}
                  onChange={(e) => setBits(Number(e.target.value))}
                >
                  <option value={16}>16 bits</option>
                  <option value={8}>8 bits</option>
                  <option value={4}>4 bits</option>
                </select>
              </label>
              <strong>
                {(
                  kvCacheBytes(24, context, 8, 64, bits / 8) /
                  1024 ** 2
                ).toFixed(1)}{" "}
                MiB of toy K/V payload at full context
              </strong>
              <p className="formula">{labExplanations.cacheFormula}</p>
              <p className="muted">{labExplanations.cacheLimitations}</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-two">
            <div className="lab-panel">
              <h2>01 / Matrix multiplication</h2>
              <p className="muted">{labExplanations.matrix}</p>
              <div className="matrix-operation">
                {[a, b].map((values, m) => (
                  <div className="matrix" key={m}>
                    {values.map((value, i) => (
                      <input
                        aria-label={`Matrix ${m === 0 ? "A" : "B"} row ${Math.floor(i / 2) + 1} column ${(i % 2) + 1}`}
                        key={i}
                        type="number"
                        step="any"
                        min="-1000"
                        max="1000"
                        value={value}
                        onChange={(e) =>
                          (m === 0 ? setA : setB)(
                            values.map((v, j) =>
                              i === j
                                ? Math.min(
                                    1000,
                                    Math.max(-1000, Number(e.target.value)),
                                  )
                                : v,
                            ),
                          )
                        }
                      />
                    ))}
                  </div>
                ))}
                <span>=</span>
                <div className="matrix result">
                  {product.flat().map((value, i) => (
                    <output key={i}>{value}</output>
                  ))}
                </div>
              </div>
              <p className="formula">
                C₁₁ = {a[0]} × {b[0]} + {a[1]} × {b[2]} = {product[0][0]}
              </p>
            </div>
            <div className="lab-panel">
              <h2>02 / Embedding similarity</h2>
              <p className="muted">{labExplanations.embedding}</p>
              {[
                "cat [1, .1, .2]",
                "kitten [.9, .2, .1]",
                "engine [.1, 1, .2]",
              ].map((label, i) => (
                <div className="embedding-row" key={label}>
                  <span>{label}</span>
                  {i > 0 && (
                    <strong>
                      cos(cat, ·){" "}
                      {cosineSimilarity(toyVectors[0], toyVectors[i]).toFixed(
                        3,
                      )}
                    </strong>
                  )}
                </div>
              ))}
              <p className="formula">{labExplanations.cosineFormula}</p>
            </div>
          </div>
          <div className="lab-two">
            <div className="lab-panel">
              <h2>03 / Causal attention</h2>
              <p className="muted">{labExplanations.attention}</p>
              <label className="range-field">
                Query 3, first component <output>{queryX.toFixed(1)}</output>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  step=".1"
                  value={queryX}
                  onChange={(e) => {
                    setQueryX(+e.target.value);
                    setQueryIndex(2);
                  }}
                />
              </label>
              <div
                className="heatmap"
                role="table"
                aria-label="Attention weights; rows are queries, columns are keys"
              >
                {attended.weights.map((row, i) => (
                  <div role="row" key={i}>
                    {row.map((weight, j) => (
                      <span
                        role="cell"
                        aria-label={`Query ${i + 1} to key ${j + 1}: ${weight.toFixed(3)}`}
                        key={j}
                        style={{
                          background: `rgba(168,152,255,${0.08 + weight * 0.6})`,
                        }}
                      >
                        <button
                          type="button"
                          aria-pressed={queryIndex === i}
                          onClick={() => setQueryIndex(i)}
                          aria-label={`Inspect query ${i + 1}, key ${j + 1}, weight ${weight.toFixed(3)}`}
                        >
                          {weight.toFixed(2)}
                        </button>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <p className="formula">{labExplanations.attentionFormula}</p>
              <p className="muted">
                Rows sum to 1. V = [[1,0],[.5,.5],[0,1]]. Selected query{" "}
                {queryIndex + 1}: Q = [{queries[queryIndex].join(", ")}].
                Weighted output: [
                {attended.output[queryIndex]
                  .map((x) => x.toFixed(3))
                  .join(", ")}
                ].
              </p>
            </div>
            <div className="lab-panel">
              <h2>04 / Next-token sampling</h2>
              <p className="muted">
                Toy logits: light 3.2 · life 2.1 · code 1.4 · rain 0.5
              </p>
              <label className="range-field">
                Temperature <output>{temperature.toFixed(2)}</output>
                <input
                  type="range"
                  min=".1"
                  max="2"
                  step=".05"
                  value={temperature}
                  onChange={(e) => {
                    setTemperature(+e.target.value);
                    setDraw(null);
                  }}
                />
              </label>
              <label className="range-field">
                Top-k <output>{topK}</output>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={topK}
                  onChange={(e) => {
                    setTopK(+e.target.value);
                    setDraw(null);
                  }}
                />
              </label>
              <label className="range-field">
                Top-p <output>{topP.toFixed(2)}</output>
                <input
                  type="range"
                  min=".05"
                  max="1"
                  step=".05"
                  value={topP}
                  onChange={(e) => {
                    setTopP(+e.target.value);
                    setDraw(null);
                  }}
                />
              </label>
              <div className="probabilities">
                {distribution.map((p, i) => (
                  <div key={i}>
                    <span>{["light", "life", "code", "rain"][i]}</span>
                    <div>
                      <i style={{ width: `${p * 100}%` }} />
                    </div>
                    <output>{(p * 100).toFixed(1)}%</output>
                  </div>
                ))}
              </div>
              <label>
                Sampling seed (unsigned 32-bit integer)
                <input
                  type="number"
                  min="0"
                  max="4294967295"
                  step="1"
                  value={seed}
                  onChange={(e) => {
                    const next = Math.min(
                      4294967295,
                      Math.max(0, Math.floor(Number(e.target.value))),
                    );
                    setSeed(next);
                    setCurrentSeed(next);
                    setSampleCount(0);
                    setDraw(null);
                  }}
                />
              </label>
              <div className="lab-sampling-actions">
                <button className="primary-button" onClick={sample}>
                  Sample one token
                </button>
                <button
                  className="secondary-button"
                  onClick={() => {
                    setCurrentSeed(seed);
                    setSampleCount(0);
                    setDraw(null);
                  }}
                >
                  Reset seeded sequence
                </button>
              </div>
              <p className="muted">
                Toy seeded sample · seed {seed} · {sampleCount} draws. Reset to
                replay the same sequence with the same parameters.
              </p>
              {draw !== null && (
                <p role="status">
                  Selected:{" "}
                  <strong>{["light", "life", "code", "rain"][draw]}</strong>
                </p>
              )}
              <p className="muted">{labExplanations.sampling}</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
