"use client";
import { EditorialEvidence } from "./knowledge/EditorialEvidence";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Box,
  Check,
  ChevronRight,
  CircleHelp,
  Cpu,
  ExternalLink,
  Globe2,
  Layers3,
  Maximize,
  Menu,
  Network,
  PanelRightClose,
  PanelRightOpen,
  Route,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { ecosystem } from "@/data/ecosystem";
import { viewOverview } from "@/data/view-overviews";
import { locations, inspectLocation } from "@/data/geography/infrastructure";
import { useExplorer } from "@/stores/explorer";
import { LEVEL_LABELS, type Mode, type Inspection } from "@/types/atlas";
import { projectConfig } from "@/lib/config";
import PhysicalExplorer from "./PhysicalExplorer";
import { searchTerms, termToInspection } from "@/data/knowledge";
import { TermText } from "./knowledge/TermText";
import { ClaimEvidence } from "./knowledge/ClaimEvidence";
const Loading = () => (
  <div className="loading-view">
    <Globe2 size={34} />
    <p>Opening this part of the atlas…</p>
  </div>
);
const WorldExplorer = dynamic(() => import("@/features/world/WorldExplorer"), {
  loading: Loading,
  ssr: false,
});
const ModelLab = dynamic(() => import("@/features/lab/ModelLab"), {
  loading: Loading,
  ssr: false,
});
const ImpactSimulator = dynamic(
  () => import("@/features/impact/ImpactSimulator"),
  { loading: Loading, ssr: false },
);
const PromptJourney = dynamic(
  () => import("@/features/journey/PromptJourney"),
  { loading: Loading, ssr: false },
);
const ReferenceExplorer = dynamic(
  () => import("@/features/reference/ReferenceExplorer"),
  { loading: Loading, ssr: false },
);
const navigation: {
  mode: Mode;
  label: string;
  icon: typeof Globe2;
  description: string;
}[] = [
  {
    mode: "world",
    label: "World Explorer",
    icon: Globe2,
    description: "The physical ecosystem",
  },
  {
    mode: "journey",
    label: "Follow a Prompt",
    icon: Route,
    description: "A request, end to end",
  },
  {
    mode: "model",
    label: "Inside the Model",
    icon: Cpu,
    description: "The intelligence layer",
  },
  {
    mode: "impact",
    label: "Resources & Impact",
    icon: Zap,
    description: "The cost of computation",
  },
  {
    mode: "training",
    label: "Training vs. Inference",
    icon: Activity,
    description: "Learning and generating",
  },
  {
    mode: "supply",
    label: "AI Supply Chain",
    icon: Network,
    description: "From materials to models",
  },
  {
    mode: "glossary",
    label: "Glossary",
    icon: BookOpen,
    description: "Build your vocabulary",
  },
];
class ViewBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="loading-view">
        <h2>This visualization could not open.</h2>
        <p>Other parts of the atlas are still available.</p>
        <button
          className="secondary-button"
          onClick={() => this.setState({ failed: false })}
        >
          Retry visualization
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
function Inspector({ item }: { item: Inspection }) {
  const s = useExplorer();
  return (
    <aside className="inspector" aria-label="Contextual information">
      <div className="inspector-top">
        <span>
          <SlidersHorizontal size={14} /> Field notes
        </span>
        <button
          onClick={s.toggleInspector}
          aria-label="Close information panel"
        >
          <PanelRightClose size={17} />
        </button>
      </div>
      <div className="inspector-body">
        <div className="inspector-symbol">
          <Box size={28} />
        </div>
        <span className="eyebrow">{item.subtitle}</span>
        <h2>{item.title}</h2>
        <span className="classification">
          {item.classification === "Verified public data" && !item.claims ? (
            <Check size={12} />
          ) : (
            <BookOpen size={12} />
          )}
          {item.claims
            ? "Mixed evidence"
            : item.id.startsWith("term-")
              ? "Sourced explanation"
              : item.classification}
        </span>
        <p className="inspector-description">
          <TermText
            text={s.technical ? item.technical : item.description}
            technical={s.technical}
            onInspect={s.inspect}
            onNavigate={s.dive}
          />
        </p>
        <EditorialEvidence
          subjectId={item.id}
          fields={{
            [item.id.startsWith("term-") ? "definition" : "description"]:
              item.description,
            technical: item.technical,
            why: item.why,
          }}
        />
        {item.claims && <ClaimEvidence claims={item.claims} />}
        {item.metrics && (
          <dl className="inspector-metrics">
            {item.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <section>
          <h3>Why it matters</h3>
          <p>
            <TermText
              text={item.why}
              technical={s.technical}
              onInspect={s.inspect}
              onNavigate={s.dive}
            />
          </p>
        </section>
        {!s.technical && (
          <details>
            <summary>Technical details</summary>
            <p>
              <TermText
                text={item.technical}
                technical={s.technical}
                onInspect={s.inspect}
                onNavigate={s.dive}
              />
            </p>
          </details>
        )}
        {item.nextLevel && (
          <button
            className="inspector-dive"
            onClick={() => s.dive(item.nextLevel!)}
          >
            <Layers3 size={18} />
            <span>
              Explore deeper<small>{LEVEL_LABELS[item.nextLevel - 1]}</small>
            </span>
            <ChevronRight size={16} />
          </button>
        )}
        {item.related && item.related.length > 0 && (
          <section>
            <h3>Connected concepts</h3>
            {item.related.map((r, i) => (
              <button
                className="text-link"
                key={i}
                onClick={() => s.dive(r.level)}
              >
                {r.label}
                <ChevronRight size={13} />
              </button>
            ))}
          </section>
        )}
        <section className="source-section">
          <h3>Sources & methodology</h3>
          {item.sources.length === 0 && (
            <p>
              Locally authored educational example. Values are illustrative or
              user-configured; no measured provider data is used.
            </p>
          )}
          {item.sources.map((source, i) => (
            <details key={i}>
              <summary>{source.name}</summary>
              {source.scope && (
                <p>
                  <strong>Evidence scope: </strong>
                  {source.scope}
                </p>
              )}
              <p>{source.methodology}</p>
              <p>{source.limitations}</p>
              {source.verifiedDate && (
                <small>Reviewed {source.verifiedDate}</small>
              )}
              {source.license && <small>License: {source.license}</small>}
              {source.url && (
                <a href={source.url} target="_blank" rel="noreferrer">
                  Read source
                  <ExternalLink size={12} />
                </a>
              )}
            </details>
          ))}
        </section>
      </div>
      <div className="inspector-foot">
        <CircleHelp size={14} />
        Curiosity is the only prerequisite.
      </div>
    </aside>
  );
}
function About({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    opener.current ??=
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    ref.current?.showModal();
    return () => {
      queueMicrotask(() => {
        if (opener.current?.isConnected) opener.current.focus();
      });
    };
  }, []);
  return (
    <dialog
      className="about-dialog"
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-head">
        <span className="eyebrow">About the project</span>
        <button aria-label="Close about" onClick={close}>
          <X size={20} />
        </button>
      </div>
      <Globe2 size={40} className="about-globe" />
      <h2>
        Make the invisible
        <br />
        understandable.
      </h2>
      <p>
        AI Atlas is an open-source educational exhibit connecting software to
        the physical and mathematical systems beneath it.
      </p>
      <h3>One ecosystem. Seven perspectives.</h3>
      <p>
        A typed entity graph connects geography, representative facilities,
        accelerators, transformers and mathematical operations. Semantic zoom
        changes the explanation and representation as you move deeper.
      </p>
      <h3>Small models, honest boundaries.</h3>
      <p>
        Bundled geography works offline. Hardware diagrams are representative.
        Numerical experiments use toy inputs and transparent formulas. The
        prompt journey is a local simulation, not a provider trace or a model
        response.
      </p>
      <h3>Engineering trade-offs</h3>
      <p>
        Next.js and TypeScript provide a modular foundation. SVG makes every
        level explorable without a GPU or map service. Public source listings
        are curated, not exhaustive. Operational resource accounting excludes
        embodied impacts.
      </p>
      <p className="muted">
        Future work: richer licensed datasets, multiple workload architectures,
        and an AI Evaluation Lab. Author and repository details are
        configurable.
      </p>
      <button className="primary-button" onClick={close}>
        Continue exploring
      </button>
    </dialog>
  );
}
export default function AtlasShell() {
  const s = useExplorer();
  const [about, setAbout] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [fullError, setFullError] = useState("");
  const searchBox = useRef<HTMLInputElement>(null);
  useEffect(() => {
    useExplorer.getState().initialize();
    const sync = () => useExplorer.getState().syncHash();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    const keys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchBox.current?.focus();
      }
      if (e.key === "Escape") {
        setSearch("");
        setMenu(false);
      }
    };
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  const props = {
    technical: s.technical,
    onInspect: s.inspect,
    onNavigate: s.dive,
  };
  const current = navigation.find((n) => n.mode === s.mode)!;
  const selected =
    s.selected ??
    viewOverview(s.mode) ??
    ecosystem.find((n) => n.level === s.level) ??
    ecosystem[0];
  const results = search.trim()
    ? [
        ...searchTerms(search.trim()).map((term) => ({
          item: termToInspection(term),
          level: term.level,
          label: term.kind,
          navigate: false,
        })),
        ...ecosystem
          .filter((n) =>
            `${n.title} ${n.description}`
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map((n) => ({
            item: n,
            level: n.level,
            label: LEVEL_LABELS[n.level - 1],
            navigate: true,
          })),
        ...locations
          .filter((n) =>
            `${n.name} ${n.city} ${n.operator}`
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map((n) => ({
            item: inspectLocation(n),
            level: 1 as const,
            label: n.city,
            navigate: true,
          })),
      ].slice(0, 7)
    : [];
  const go = (mode: Mode) => {
    s.go(mode, mode === "model" ? 6 : 1);
    setMenu(false);
  };
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        await document.documentElement.requestFullscreen();
      else setFullError("Fullscreen is unavailable in this browser.");
    } catch {
      setFullError("Fullscreen is unavailable in this browser.");
    }
  }
  return (
    <div className={`atlas-app ${s.inspectorOpen ? "inspector-visible" : ""}`}>
      <a
        className="skip-link"
        href="#main-canvas"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main-canvas")?.focus();
        }}
      >
        Skip to exploration
      </a>
      <header className="topbar">
        <div className="brand">
          <button
            className="mobile-menu icon-button"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <Menu size={20} />
          </button>
          <button
            className="brand-home"
            aria-label="AI Atlas home"
            onClick={() => go("world")}
          >
            <span className="brand-mark">
              <Globe2 size={26} />
            </span>
            <span>
              AI <strong>Atlas</strong>
              <small>AN EXPLORATION OF INTELLIGENCE</small>
            </span>
          </button>
        </div>
        <div className="global-search">
          <Search size={16} />
          <input
            ref={searchBox}
            aria-label="Search the ecosystem"
            placeholder="Search the ecosystem…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <kbd>⌘ K</kbd>
          {search.trim() && (
            <div className="search-results">
              {results.length ? (
                results.map(({ item: n, level, label, navigate }) => (
                  <button
                    key={`${navigate ? "entity" : "term"}-${n.id}`}
                    onClick={() => {
                      if (navigate) s.dive(level);
                      s.inspect(n);
                      setSearch("");
                    }}
                  >
                    <span>
                      {n.title}
                      <small>{label}</small>
                    </span>
                    <ChevronRight size={14} />
                  </button>
                ))
              ) : (
                <p>No concepts found. Try “memory” or “water”.</p>
              )}
            </div>
          )}
        </div>
        <div className="topbar-actions">
          <label className="mode-select">
            <span className="sr-only">Exploration mode</span>
            <select value={s.mode} onChange={(e) => go(e.target.value as Mode)}>
              {navigation.map((n) => (
                <option key={n.mode} value={n.mode}>
                  {n.label}
                </option>
              ))}
            </select>
          </label>
          <button
            className={`explanation-toggle ${s.technical ? "technical" : ""}`}
            onClick={s.toggleTechnical}
            aria-label={`Switch to ${s.technical ? "beginner" : "technical"} mode`}
          >
            <span className={!s.technical ? "selected" : ""}>Beginner</span>
            <span className={s.technical ? "selected" : ""}>Technical</span>
          </button>
          <button
            className="icon-button about-button"
            aria-label="About the project"
            onClick={() => setAbout(true)}
          >
            <CircleHelp size={19} />
          </button>
          {projectConfig.githubUrl && (
            <a
              href={projectConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              GitHub
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </header>
      <nav
        className={`sidebar ${menu ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-label">Explore the ecosystem</div>
        {navigation.map((n) => (
          <button
            key={n.mode}
            aria-label={n.label}
            className={`nav-item ${s.mode === n.mode ? "active" : ""}`}
            aria-current={s.mode === n.mode ? "page" : undefined}
            onClick={() => go(n.mode)}
          >
            <n.icon size={19} />
            <span>
              {n.label}
              <small>{n.description}</small>
            </span>
            {s.mode === n.mode && <ChevronRight size={14} />}
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="sidebar-exhibit">
            <Layers3 size={20} />
            <h3>Look a little deeper.</h3>
            <p>From the planet to the math behind a single token.</p>
            <button onClick={() => s.dive(2)}>
              Explore seven levels
              <ChevronRight size={14} />
            </button>
          </div>
          <button className="sidebar-about" onClick={() => setAbout(true)}>
            <CircleHelp size={15} />
            About this project
          </button>
          <span className="local-status">
            <span />
            Local-first. Open to curiosity.
          </span>
        </div>
      </nav>
      <div className="workspace">
        <div className="canvas-toolbar">
          <div className="breadcrumbs">
            <button onClick={s.back} aria-label="Back in exploration">
              <ArrowLeft size={16} />
            </button>
            <button onClick={() => go("world")}>Atlas</button>
            <ChevronRight size={12} />
            <span>{current.label}</span>
            {s.mode === "world" && s.level > 1 && (
              <>
                <ChevronRight size={12} />
                <span>{LEVEL_LABELS[s.level - 1]}</span>
              </>
            )}
          </div>
          <div>
            <button
              aria-label="Toggle information panel"
              aria-expanded={s.inspectorOpen}
              onClick={s.toggleInspector}
            >
              {s.inspectorOpen ? (
                <PanelRightClose size={17} />
              ) : (
                <PanelRightOpen size={17} />
              )}
            </button>
            <button aria-label="Toggle fullscreen" onClick={fullscreen}>
              <Maximize size={16} />
            </button>
          </div>
        </div>
        {fullError && (
          <div role="status" className="fullscreen-notice">
            {fullError}
            <button
              onClick={() => setFullError("")}
              aria-label="Dismiss fullscreen notice"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <main id="main-canvas" tabIndex={-1} className="main-canvas">
          <ViewBoundary key={`${s.mode}-${s.level}`}>
            {s.mode === "world" ? (
              s.level === 1 ? (
                <WorldExplorer {...props} />
              ) : (
                <PhysicalExplorer key={s.level} level={s.level} {...props} />
              )
            ) : s.mode === "journey" ? (
              <PromptJourney {...props} />
            ) : s.mode === "model" ? (
              <ModelLab
                key={s.level}
                initialTab={s.level === 7 ? "math" : "transformer"}
                {...props}
              />
            ) : s.mode === "impact" ? (
              <ImpactSimulator {...props} />
            ) : (
              <ReferenceExplorer view={s.mode} {...props} />
            )}
          </ViewBoundary>
        </main>
        <footer
          className="semantic-rail"
          aria-label="Semantic exploration levels"
        >
          <div className="rail-label">
            <Layers3 size={16} />
            <span>
              Explore deeper<small>Semantic zoom</small>
            </span>
          </div>
          <div className="level-buttons">
            {LEVEL_LABELS.map((name, i) => (
              <button
                key={name}
                onClick={() => s.dive((i + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7)}
                className={
                  s.level === i + 1 &&
                  (s.mode === "world" || s.mode === "model")
                    ? "active"
                    : ""
                }
                aria-label={`Level ${i + 1}: ${name}`}
              >
                <span>{i + 1}</span>
                {name}
                {i < 6 && <ChevronRight size={10} />}
              </button>
            ))}
          </div>
        </footer>
      </div>
      {s.inspectorOpen && <Inspector item={selected} />}
      <div className="app-status">
        <span>AI ATLAS / EDUCATIONAL EXPLORER</span>
        <span>Public references + clearly labeled simulations</span>
        <span>
          <span className="status-dot" />
          No API keys needed
        </span>
      </div>
      {s.onboarding && s.ready && (
        <div
          className="onboarding"
          role="region"
          aria-label="Welcome to AI Atlas"
        >
          <button
            className="onboarding-close"
            onClick={s.dismissOnboarding}
            aria-label="Dismiss introduction"
          >
            <X size={17} />
          </button>
          <span className="eyebrow">
            <Sparkles size={14} />
            Start with a little curiosity
          </span>
          <h2>There’s a world behind every prompt.</h2>
          <p>
            Select a place on the map, inspect its infrastructure, then use the
            seven levels below to move from the planet to a single calculation.
            Switch explanations at any time.
          </p>
          <div>
            <button
              className="primary-button"
              onClick={() => {
                s.dismissOnboarding();
                go("journey");
              }}
            >
              <Route size={16} />
              Follow an AI prompt
            </button>
            <button className="text-link" onClick={s.dismissOnboarding}>
              Explore the map
            </button>
          </div>
        </div>
      )}
      {about && <About close={() => setAbout(false)} />}
    </div>
  );
}
