"use client";
import { useMemo, useRef, useState } from "react";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import geography from "@/data/geography/countries-110m.json";
import {
  clusterLocations,
  filterLocations,
  inspectLocation,
  layerLabels,
  locations,
  type Layer,
  type MapLocation,
} from "@/data/geography/infrastructure";
import type { FeatureProps } from "@/types/atlas";
import "./world.css";
import { TermGuide } from "@/components/knowledge/TermGuide";
const projection = geoNaturalEarth1().scale(162).translate([500, 310]);
const path = geoPath(projection);
const topology = geography as unknown as Topology<{
  countries: GeometryCollection;
}>;
const countries = feature(topology, topology.objects.countries);
const colors = {
  cloud: "#72b4ff",
  fabrication: "#edb96b",
  research: "#b2a0ff",
};
export default function WorldExplorer({
  technical,
  onInspect,
  onNavigate,
}: FeatureProps) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("all");
  const [layers, setLayers] = useState<Record<Layer, boolean>>({
    cloud: true,
    fabrication: true,
    research: true,
  });
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [selected, setSelected] = useState<MapLocation | null>(null);
  const [hover, setHover] = useState("");
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(
    null,
  );
  const svg = useRef<SVGSVGElement>(null);
  const points = useMemo(
    () => filterLocations(query, company, layers),
    [query, company, layers],
  );
  const clusters = useMemo(
    () => clusterLocations(points, projection, view.k),
    [points, view.k],
  );
  function zoom(delta: number) {
    setView((v) => ({ ...v, k: Math.min(5, Math.max(1, v.k * delta)) }));
  }
  function choose(p: MapLocation) {
    setSelected(p);
    onInspect(inspectLocation(p));
  }
  return (
    <section
      className="world-explorer"
      aria-label="World infrastructure explorer"
    >
      <header className="feature-header">
        <div>
          <span className="eyebrow">01 / PLANETARY SYSTEMS</span>
          <h1>The geography of intelligence</h1>
          <p className="muted">
            Explore the physical places behind a digital world.
          </p>
        </div>
        <span className="pill">OFFLINE ATLAS</span>
      </header>
      <div className="world-toolbar">
        <label className="world-search">
          <span>Find a location</span>
          <input
            type="search"
            aria-label="Search map locations"
            placeholder="City, region, or company…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          <span>Operator</span>
          <select
            aria-label="Filter map by company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          >
            <option value="all">All operators</option>
            {[...new Set(locations.map((p) => p.operator))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="world-stage">
        <div className="world-coordinate">
          NATURAL EARTH / 1:110M
          <br />
          <span>APPROXIMATE REGIONAL REFERENCES</span>
        </div>
        <svg
          ref={svg}
          viewBox="0 0 1000 600"
          className={`world-map ${dragging ? "is-dragging" : ""}`}
          aria-label="Interactive world map. Drag to pan; use zoom buttons. Select locations below for keyboard access."
          onPointerDown={(e) => {
            if ((e.target as Element).closest('[role="button"]')) return;
            drag.current = {
              x: e.clientX,
              y: e.clientY,
              vx: view.x,
              vy: view.y,
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const ratio =
              1000 / (svg.current?.getBoundingClientRect().width || 1000);
            setView((v) => ({
              ...v,
              x: drag.current!.vx + (e.clientX - drag.current!.x) * ratio,
              y: drag.current!.vy + (e.clientY - drag.current!.y) * ratio,
            }));
          }}
          onPointerUp={() => {
            drag.current = null;
            setDragging(false);
          }}
          onPointerCancel={() => {
            drag.current = null;
            setDragging(false);
          }}
          onWheel={(e) => {
            if (e.ctrlKey) e.preventDefault();
            zoom(e.deltaY < 0 ? 1.08 : 1 / 1.08);
          }}
        >
          <defs>
            <radialGradient id="world-ocean">
              <stop stopColor="#13293c" />
              <stop offset="1" stopColor="#08121f" />
            </radialGradient>
            <filter id="world-glow">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <rect width="1000" height="600" fill="url(#world-ocean)" />
          <g
            className={
              dragging ? "world-geography dragging" : "world-geography"
            }
            transform={`translate(${500 + view.x} ${300 + view.y}) scale(${view.k}) translate(-500 -300)`}
          >
            <path
              d={path(geoGraticule10()) || ""}
              fill="none"
              stroke="#314556"
              strokeWidth={0.45 / view.k}
              opacity=".55"
            />
            <path
              d={path(countries) || ""}
              fill="#172c3a"
              stroke="#466172"
              strokeWidth={0.65 / view.k}
            />
            {clusters.map((c) => {
              const multi = c.members.length > 1;
              const p = c.members[0];
              const color = multi ? "#c5dbef" : colors[p.layer];
              return (
                <g
                  key={c.members.map((m) => m.id).join("-")}
                  role="button"
                  tabIndex={0}
                  aria-label={
                    multi
                      ? `Zoom into ${c.members.length} locations near ${p.city}`
                      : `Inspect ${p.name}`
                  }
                  className="world-marker"
                  transform={`translate(${c.x} ${c.y}) scale(${1 / view.k})`}
                  onMouseEnter={() =>
                    setHover(
                      multi
                        ? `${c.members.length} locations · click to separate`
                        : p.name,
                    )
                  }
                  onMouseLeave={() => setHover("")}
                  onFocus={() =>
                    setHover(multi ? `${c.members.length} locations` : p.name)
                  }
                  onBlur={() => setHover("")}
                  onClick={() => {
                    if (multi && view.k < 5)
                      setView((v) => ({
                        k: Math.min(5, v.k * 1.9),
                        x: (500 - c.x) * Math.min(5, v.k * 1.9),
                        y: (300 - c.y) * Math.min(5, v.k * 1.9),
                      }));
                    else choose(p);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (multi && view.k < 5)
                        setView({
                          k: 5,
                          x: (500 - c.x) * 5,
                          y: (300 - c.y) * 5,
                        });
                      else choose(p);
                    }
                  }}
                >
                  <title>{c.members.map((m) => m.name).join(", ")}</title>
                  <circle r={multi ? 17 : 14} fill={color} opacity=".12" />
                  <circle
                    r={multi ? 11 : 6}
                    fill={multi ? "#172b3e" : color}
                    stroke={color}
                    strokeWidth="1.5"
                  />
                  {multi ? (
                    <text
                      textAnchor="middle"
                      dy="4"
                      fill="#e6f0fa"
                      fontSize="11"
                    >
                      {c.members.length}
                    </text>
                  ) : p.layer === "fabrication" ? (
                    <path d="M-3 0H3M0-3V3" stroke="#172333" />
                  ) : null}
                  {selected?.id === p.id && (
                    <circle
                      r="19"
                      fill="none"
                      stroke="white"
                      strokeDasharray="2 3"
                    />
                  )}
                </g>
              );
            })}
          </g>
          <text x="36" y="555" className="world-ocean-label">
            PACIFIC OCEAN
          </text>
          <text x="400" y="430" className="world-ocean-label">
            ATLANTIC OCEAN
          </text>
          <text x="720" y="460" className="world-ocean-label">
            INDIAN OCEAN
          </text>
        </svg>
        <div className="world-map-controls">
          <button aria-label="Zoom in map" onClick={() => zoom(1.4)}>
            +
          </button>
          <button aria-label="Zoom out map" onClick={() => zoom(1 / 1.4)}>
            −
          </button>
          <button
            aria-label="Reset map view"
            onClick={() => setView({ x: 0, y: 0, k: 1 })}
          >
            ↺
          </button>
        </div>
        <div className="world-map-status" aria-live="polite">
          {hover ||
            `${points.length} curated locations · ${view.k.toFixed(1)}×`}
        </div>
        <div className="world-layers" aria-label="Map layers">
          {(Object.keys(layerLabels) as Layer[]).map((l) => (
            <label key={l}>
              <input
                type="checkbox"
                checked={layers[l]}
                onChange={(e) =>
                  setLayers({ ...layers, [l]: e.target.checked })
                }
              />
              <i style={{ background: colors[l] }} />
              {layerLabels[l]}
            </label>
          ))}
        </div>
      </div>
      <div className="world-bottom">
        <div>
          <span className="eyebrow">A CONNECTED PHYSICAL SYSTEM</span>
          <p>
            {technical
              ? "Regions expose distributed infrastructure abstractions; fabrication and lithography occupy different supply-chain roles."
              : "A model needs more than code. Its chips, machines, and cloud regions exist in real places."}
          </p>
        </div>
        <button className="primary-button" onClick={() => onNavigate(2)}>
          Explore a representative region <span>↗</span>
        </button>
      </div>
      <TermGuide
        termIds={["data-center", "nvidia", "cloud-region"]}
        technical={technical}
        onInspect={onInspect}
        onNavigate={onNavigate}
      />
      <details className="world-directory">
        <summary>
          Browse {points.length} mapped locations · accessible list
        </summary>
        <div>
          {points.map((p) => (
            <button key={p.id} onClick={() => choose(p)}>
              <i style={{ background: colors[p.layer] }} />
              <span>
                {p.name}
                <small>
                  {p.city} · {layerLabels[p.layer]}
                </small>
              </span>
              <span>↗</span>
            </button>
          ))}
          {points.length === 0 && (
            <p>No locations match. Change your search, operator, or layers.</p>
          )}
        </div>
      </details>
      <p className="world-attribution">
        Curated public listings; not a complete infrastructure inventory.
        City/region coordinates are approximate. Capacity, power, cooling, and
        water are unknown. No physical network routes inferred. Geography:
        Natural Earth, public domain via world-atlas. Borders are cartographic
        references.
      </p>
    </section>
  );
}
