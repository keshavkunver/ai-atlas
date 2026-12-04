"use client";
import { useEffect, useReducer, useState } from "react";
import type { FeatureProps } from "@/types/atlas";
import {
  educationalResponse,
  initialJourney,
  illustrativeTokens,
  journeyReducer,
  stages,
} from "@/lib/journey";
import "./journey.css";
import { sourcesForModelSubject } from "@/data/reviews/model";
import { TermText } from "@/components/knowledge/TermText";
export default function PromptJourney({
  technical,
  onInspect,
  onNavigate,
}: FeatureProps) {
  const [state, dispatch] = useReducer(journeyReducer, initialJourney);
  const [prompt, setPrompt] = useState("Why do GPUs help AI?");
  const [reduceMotion, setReduceMotion] = useState(false);
  const current = stages[state.index];
  const response = educationalResponse(prompt);
  const tokens = illustrativeTokens(prompt);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduceMotion(query.matches);
      if (query.matches) dispatch({ type: "pause" });
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.hidden) dispatch({ type: "pause" });
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () =>
      document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, []);
  useEffect(() => {
    if (!state.playing) return;
    const timer = setTimeout(
      () => dispatch({ type: "tick" }),
      1800 / state.speed,
    );
    return () => clearTimeout(timer);
  }, [state.index, state.playing, state.speed]);
  const inspect = (index: number) => {
    const item = stages[index];
    onInspect({
      id: `journey-stage-${index}`,
      title: item.name,
      subtitle: `Stage ${index + 1} · ${item.layer}`,
      description: item.description,
      technical: item.technical,
      why: "This stage connects the visible response to the infrastructure and computation behind it. The sequence is representative and varies by implementation.",
      classification: "Illustrative example",
      sources: [
        ...sourcesForModelSubject(`journey-stage-${index}`),
        {
          name: "AI Atlas educational sequence",
          classification: "Illustrative example",
          methodology:
            "Locally authored conceptual text-generation pipeline; no requests are sent to a model.",
          limitations:
            "Not a provider trace, measured network route or operational architecture.",
        },
      ],
      nextLevel: item.level,
    });
  };
  const updatePrompt = (value: string) => {
    setPrompt(value);
    dispatch({ type: "restart" });
  };
  const visibleResponse =
    state.index < 18
      ? "Waiting for the decoding stage…"
      : state.index === 18
        ? response.slice(0, Math.ceil(response.length * 0.35))
        : state.index === 19
          ? response.slice(0, Math.ceil(response.length * 0.72))
          : response;
  return (
    <section className="feature-scroll journey-feature">
      <header className="feature-header">
        <div>
          <div className="eyebrow">A REQUEST, REVEALED</div>
          <h1>Follow a prompt</h1>
          <p className="muted">
            From your words to a generated response. One representative journey.
          </p>
        </div>
        <span className="pill">LOCAL SIMULATION</span>
      </header>
      <div className="journey-prompt">
        <label htmlFor="journey-prompt">Your text prompt</label>
        <textarea
          id="journey-prompt"
          maxLength={1600}
          value={prompt}
          onChange={(e) => updatePrompt(e.target.value)}
        />
        <div className="journey-presets">
          {[
            "Why do GPUs help AI?",
            "How does attention work?",
            "Why does AI need cooling?",
          ].map((p) => (
            <button
              className="secondary-button"
              key={p}
              onClick={() => updatePrompt(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <p className="journey-note">
        Illustrative text generation only. No actual inference, tracing or
        external requests. The response is selected from local educational
        examples; stages and timing do not describe a particular provider.
      </p>
      <div className="journey-controls">
        <button
          className="primary-button"
          disabled={!prompt.trim()}
          onClick={() => dispatch({ type: state.playing ? "pause" : "play" })}
        >
          {state.playing
            ? "Pause"
            : state.index === 20
              ? "Play again"
              : "Play journey"}
        </button>
        <button
          className="secondary-button"
          onClick={() => dispatch({ type: "restart" })}
        >
          Restart
        </button>
        <button
          className="secondary-button"
          disabled={state.index === 0}
          onClick={() => dispatch({ type: "previous" })}
        >
          ← Previous
        </button>
        <button
          className="secondary-button"
          disabled={state.index === 20}
          onClick={() => dispatch({ type: "next" })}
        >
          Next →
        </button>
        <label>
          Speed{" "}
          <select
            aria-label="Playback speed"
            value={state.speed}
            onChange={(e) =>
              dispatch({ type: "speed", speed: Number(e.target.value) })
            }
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        </label>
        {reduceMotion && (
          <span className="muted">Reduced motion · step highlights only</span>
        )}
      </div>
      <div className="journey-timeline">
        <input
          aria-label="Journey progress"
          type="range"
          min={0}
          max={20}
          value={state.index}
          onChange={(e) =>
            dispatch({ type: "seek", index: Number(e.target.value) })
          }
        />
        <span className="muted">{state.index + 1} / 21</span>
      </div>
      <div className="journey-layout">
        <div className="journey-board">
          <div className="journey-stage-grid">
            {stages.map((item, index) => (
              <button
                key={item.name}
                className="journey-node"
                data-active={state.index === index}
                data-complete={state.index > index}
                data-compute={["COMPUTE", "MODEL", "MATH"].includes(item.layer)}
                aria-current={state.index === index ? "step" : undefined}
                onClick={() => {
                  dispatch({ type: "seek", index });
                  inspect(index);
                }}
              >
                <small>
                  {String(index + 1).padStart(2, "0")} / {item.layer}
                </small>
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </div>
        <aside className="journey-detail">
          <div className="journey-step">
            STAGE {String(state.index + 1).padStart(2, "0")} · {current.layer}
          </div>
          <h2>{current.name}</h2>
          <p aria-live="polite">
            <TermText
              text={technical ? current.technical : current.description}
              technical={technical}
              onInspect={onInspect}
              onNavigate={onNavigate}
            />
          </p>
          <div>
            <button
              className="secondary-button"
              onClick={() => inspect(state.index)}
            >
              Inspect stage
            </button>
            <button
              className="secondary-button"
              onClick={() => onNavigate(current.level)}
            >
              Explore level {current.level} ↗
            </button>
          </div>
          <div className="journey-response">
            <span className="muted">
              EDUCATIONAL RESPONSE ·{" "}
              {state.index === 20 ? "COMPLETE" : "PREVIEW"}
            </span>
            {visibleResponse}
          </div>
          <div className="metric-grid">
            <div className="metric">
              <span>Illustrative input pieces</span>
              <strong>{tokens.length}</strong>
            </div>
            <div className="metric">
              <span>Example output pieces</span>
              <strong>{illustrativeTokens(response).length}</strong>
            </div>
          </div>
          <p className="journey-note">
            Word/punctuation split, not a production tokenizer. Playback uses
            1.8 seconds per stage at 1× for readability; it is not a latency
            measurement. No energy estimate is inferred from playback.
          </p>
          {technical && (
            <p className="journey-note">
              Input pieces:{" "}
              {tokens.slice(0, 20).join(" · ") || "Enter a prompt"}
              {tokens.length > 20 ? " …" : ""}
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
