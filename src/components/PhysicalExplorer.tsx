"use client";
import { useState } from "react";
import { TermGuide } from "./knowledge/TermGuide";
import { TermText } from "./knowledge/TermText";
import { scheduleRequest } from "@/lib/scheduler";
import {
  ArrowDownRight,
  ChevronRight,
  Pause,
  Play,
  Zap,
  Droplets,
  Network,
  Cpu,
} from "lucide-react";
import { ecosystem, relationships, type Entity } from "@/data/ecosystem";
import { LEVEL_LABELS, type FeatureProps, type Level } from "@/types/atlas";
const titles: Record<number, string> = {
  2: "Every region is a system.",
  3: "Where intelligence becomes physical.",
  4: "Many processors. One workload.",
  5: "Inside the engine of AI.",
};
const descriptions: Record<number, string> = {
  2: "Power, water, fiber and people. Discover what connects an AI region.",
  3: "Follow power, information and cooling through a representative facility.",
  4: "Inspect the host, memory, accelerators and links that make a cluster.",
  5: "Explore a conceptual accelerator, from memory movement to matrix operations.",
};
const nodeFlow: Record<string, string> = {
  grid: "power",
  renewables: "power",
  water: "cooling",
  fiber: "network",
  population: "network",
  substation: "power",
  backup: "power",
  pdu: "power",
  switch: "network",
  cooling: "cooling",
  heat: "heat",
};
const flows = [
  { id: "power", label: "Electricity", color: "#edb96b", icon: Zap },
  { id: "network", label: "Information", color: "#72b4ff", icon: Network },
  { id: "cooling", label: "Cooling", color: "#64d2e0", icon: Droplets },
  { id: "heat", label: "Heat", color: "#ed9479", icon: Cpu },
];
function Rack({ x, y, index }: { x: number; y: number; index: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 30 -16 58 0 28 16Z" fill="#30435d" stroke="#577090" />
      <path d="M0 0 28 16 28 103 0 87Z" fill="#172638" stroke="#3b5572" />
      <path d="M28 16 58 0 58 87 28 103Z" fill="#0e1a2a" stroke="#3b5572" />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <path d={`M4 ${10 + i * 10} 23 ${20 + i * 10}`} stroke="#435b78" />
          <circle
            cx="20"
            cy={16 + i * 10}
            r="1.4"
            fill={i % 3 === 0 ? "#a898ff" : "#72b4ff"}
          />
        </g>
      ))}
      <text x="20" y="127" className="svg-tiny" transform="rotate(-28 20 127)">
        R{String(index + 1).padStart(2, "0")}
      </text>
    </g>
  );
}
function CenterArt({ level }: { level: Level }) {
  if (level === 3)
    return (
      <g aria-hidden="true">
        <path
          d="M245 265 435 160 650 280 460 390Z"
          fill="#122237"
          stroke="#345172"
        />
        {Array.from({ length: 8 }, (_, i) => (
          <Rack
            key={i}
            x={300 + (i % 4) * 62 + Math.floor(i / 4) * 42}
            y={215 + (i % 4) * 34 - Math.floor(i / 4) * 25}
            index={i}
          />
        ))}
      </g>
    );
  if (level === 4)
    return (
      <g aria-hidden="true">
        <rect
          x="290"
          y="155"
          width="310"
          height="230"
          rx="8"
          fill="#132336"
          stroke="#4c607d"
        />
        <text x="310" y="180" className="svg-tiny">
          ILLUSTRATIVE 8-ACCELERATOR NODE
        </text>
        {Array.from({ length: 8 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${315 + (i % 4) * 68} ${200 + Math.floor(i / 4) * 85})`}
          >
            <rect
              width="52"
              height="56"
              rx="3"
              fill="#252340"
              stroke="#a898ff"
            />
            <rect x="10" y="12" width="32" height="30" fill="#544d83" />
            <text x="26" y="74" textAnchor="middle" className="svg-tiny">
              GPU {i + 1}
            </text>
          </g>
        ))}
      </g>
    );
  if (level === 5)
    return (
      <g aria-hidden="true">
        <rect
          x="300"
          y="155"
          width="285"
          height="230"
          rx="12"
          fill="#172239"
          stroke="#7a72b3"
        />
        {Array.from({ length: 16 }, (_, i) => (
          <rect
            key={i}
            x={325 + (i % 4) * 58}
            y={180 + Math.floor(i / 4) * 46}
            width="43"
            height="32"
            rx="2"
            fill={i % 3 ? "#38315e" : "#61558d"}
            stroke="#a898ff"
            strokeOpacity=".45"
          />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <path
              d={`M${310 + i * 20} 145v-12 M${310 + i * 20} 395v12`}
              stroke="#777496"
              strokeWidth="4"
            />
          </g>
        ))}
      </g>
    );
  return (
    <g aria-hidden="true">
      <path
        d="M100 300 Q250 160 450 290 T800 280 M120 440 Q330 240 450 290 T730 100 M80 180 Q300 360 450 290 T790 420"
        fill="none"
        stroke="#31445a"
        strokeWidth="3"
      />
      <path
        d="M0 380 Q170 220 240 300 T550 410 T900 370"
        fill="none"
        stroke="#1e5c74"
        strokeWidth="18"
        opacity=".45"
      />
      <path
        d="M340 275 430 225 520 275 430 325Z"
        fill="#223c57"
        stroke="#72b4ff"
      />
      <path
        d="M340 275v55l90 50 90-50v-55l-90 50Z"
        fill="#132b42"
        stroke="#41698a"
      />
      <text x="430" y="300" textAnchor="middle" fill="#bddcff" fontSize="18">
        AI REGION
      </text>
    </g>
  );
}
export default function PhysicalExplorer({
  level,
  technical,
  onInspect,
  onNavigate,
}: { level: Level } & FeatureProps) {
  const [request, setRequest] = useState(0);
  const [strategy, setStrategy] = useState<"replica" | "sharded">("replica");
  const assignment = scheduleRequest(request, strategy);
  const [active, setActive] = useState<string | null>(null);
  const [enabled, setEnabled] = useState([
    "power",
    "network",
    "cooling",
    "heat",
  ]);
  const [playing, setPlaying] = useState(true);
  const nodes = ecosystem.filter((n) => n.level === level && n.id !== "region");
  const selected = nodes.find((n) => n.id === active);
  const center = { x: 440, y: 280 };
  const choose = (node: Entity) => {
    setActive(node.id);
    onInspect(node);
  };
  const next = Math.min(level + 1, 7) as Level;
  return (
    <section className="physical-explorer feature-scroll">
      <header className="feature-header">
        <div>
          <span className="eyebrow">Semantic level {level} / 7</span>
          <h1>{titles[level]}</h1>
          <p>{descriptions[level]}</p>
        </div>
        <span className="pill">Representative architecture</span>
      </header>
      <TermGuide
        termIds={
          level === 2
            ? ["cloud-region", "data-center"]
            : level === 3
              ? ["data-center", "gpu", "nvidia"]
              : level === 4
                ? ["gpu", "hbm", "distributed-computing"]
                : ["gpu", "tensor-core", "quantization"]
        }
        technical={technical}
        onInspect={onInspect}
        onNavigate={onNavigate}
      />
      <div className={`physical-canvas ${playing ? "flows-playing" : ""}`}>
        <div className="canvas-coordinates">
          {LEVEL_LABELS[level - 1]} / System dependencies
        </div>
        <svg
          viewBox="0 0 900 550"
          role="group"
          aria-label={`Interactive ${LEVEL_LABELS[level - 1]} architecture. Select a component below or in the diagram.`}
        >
          <defs>
            <pattern
              id="physical-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M32 0H0V32"
                fill="none"
                stroke="#243247"
                strokeWidth=".5"
              />
            </pattern>
            <radialGradient id="physical-glow">
              <stop stopColor="#345576" stopOpacity=".2" />
              <stop offset="1" stopColor="#0b1420" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="900" height="550" fill="url(#physical-grid)" />
          <ellipse
            cx="450"
            cy="280"
            rx="380"
            ry="240"
            fill="url(#physical-glow)"
          />
          {nodes
            .filter(
              (n) => n.id !== "racks" && n.id !== "gpus" && n.id !== "compute",
            )
            .map((n) => {
              const flow = nodeFlow[n.id] ?? "network";
              return (
                enabled.includes(flow) && (
                  <path
                    key={n.id}
                    d={`M${n.x} ${n.y} Q${center.x} ${n.y} ${center.x} ${center.y}`}
                    className="system-flow"
                    fill="none"
                    stroke={n.accent}
                    strokeWidth={active === n.id ? 2.5 : 1.4}
                    opacity={active === n.id ? 0.9 : 0.45}
                  />
                )
              );
            })}
          <CenterArt level={level} />
          {nodes.map((n) => (
            <g
              key={n.id}
              role="button"
              aria-label={`Inspect ${n.title}`}
              tabIndex={0}
              className={`physical-hotspot ${active === n.id ? "active" : ""}`}
              onClick={() => choose(n)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  choose(n);
                }
              }}
              transform={`translate(${n.x} ${n.y})`}
            >
              <circle
                r="20"
                fill="#0d1826"
                stroke={n.accent}
                strokeWidth="1.5"
              />
              <circle r="5" fill={n.accent} />
              <text y="39" textAnchor="middle" fill="#d3dfef" fontSize="13">
                {n.title}
              </text>
            </g>
          ))}
        </svg>
        <div className="flow-toolbar">
          <span>Flows</span>
          {flows
            .filter((f) =>
              level >= 4
                ? f.id === "network"
                : level === 2
                  ? f.id !== "heat"
                  : true,
            )
            .map((f) => (
              <button
                key={f.id}
                aria-pressed={enabled.includes(f.id)}
                onClick={() =>
                  setEnabled(
                    enabled.includes(f.id)
                      ? enabled.filter((id) => id !== f.id)
                      : [...enabled, f.id],
                  )
                }
              >
                <f.icon size={14} style={{ color: f.color }} />
                {f.label}
              </button>
            ))}
          <button
            onClick={() => setPlaying(!playing)}
            aria-label={
              playing ? "Pause flow animation" : "Play flow animation"
            }
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </div>
      {level === 4 && (
        <section
          className="cluster-scheduler"
          aria-label="Request assignment experiment"
        >
          <div>
            <h2>Assign the next request</h2>
            <p>
              Illustrative scheduling: a model fits on one accelerator replica,
              or is split across eight accelerators.
            </p>
          </div>
          <label>
            Model placement
            <select
              value={strategy}
              onChange={(e) =>
                setStrategy(e.target.value as "replica" | "sharded")
              }
            >
              <option value="replica">Independent replicas</option>
              <option value="sharded">One sharded model</option>
            </select>
          </label>
          <button
            className="secondary-button"
            onClick={() => setRequest((n) => n + 1)}
          >
            Dispatch next request
          </button>
          <div className="scheduler-slots">
            {Array.from({ length: 8 }, (_, i) => (
              <div
                key={i}
                className={
                  assignment.accelerators.includes(i) ? "assigned" : ""
                }
              >
                <Cpu size={19} />
                <span>GPU {i + 1}</span>
                <small>
                  {assignment.accelerators.includes(i)
                    ? `Request ${request + 1}`
                    : "Available"}
                </small>
              </div>
            ))}
          </div>
          <p role="status">
            {strategy === "replica"
              ? `Request ${request + 1} is assigned to GPU ${assignment.accelerators[0] + 1}. Replicas improve throughput for independent requests.`
              : `Request ${request + 1} uses all eight shards. Each GPU holds part of the model and exchanges intermediate results.`}{" "}
            Real scheduling also considers batching, memory and latency.
          </p>
        </section>
      )}
      <div className="physical-footer">
        <div>
          <span className="eyebrow">
            {selected ? "Selected component" : "Inspect the system"}
          </span>
          <h2>{selected?.title ?? "Everything is connected."}</h2>
          <p>
            <TermText
              text={
                selected
                  ? technical
                    ? selected.technical
                    : selected.description
                  : "Select a glowing node to discover its role, engineering trade-offs and related concepts. This is a conceptual system, not an actual operator facility."
              }
              technical={technical}
              onInspect={onInspect}
              onNavigate={onNavigate}
            />
          </p>
        </div>
        <button
          className="primary-button"
          onClick={() => onNavigate(selected?.nextLevel ?? next)}
        >
          <ArrowDownRight size={18} />
          Enter {LEVEL_LABELS[(selected?.nextLevel ?? next) - 1]}
        </button>
      </div>
      <div className="component-directory">
        {nodes.map((n) => (
          <button
            key={n.id}
            onClick={() => choose(n)}
            aria-pressed={active === n.id}
          >
            <span style={{ background: n.accent }} />
            {n.title}
            <ChevronRight size={14} />
          </button>
        ))}
      </div>
      <p className="diagram-note">
        Topology and scale are illustrative.{" "}
        {
          relationships.filter((e) =>
            nodes.some((n) => n.id === e.from || n.id === e.to),
          ).length
        }{" "}
        relationships connect this level to the ecosystem graph.
      </p>
    </section>
  );
}
