# AI Atlas

**Explore the invisible infrastructure powering artificial intelligence.**

A local-first scientific exhibit connecting the physical AI ecosystem to the mathematics behind a generated token. Open directly into an interactive atlas, follow a representative prompt journey, and move through seven levels of semantic zoom. No account, model API, paid service, or API key is needed.

![World Explorer — actual application screenshot](docs/screenshots/world-desktop.png)

## Explore

- **World Explorer:** bundled Natural Earth geography, 14 curated public cloud/fabrication/equipment references, marker clustering, pan/zoom, search, operator filters, independent layers, accessible location directory, and source inspection.
- **Seven connected levels:** planet → representative region → isometric data center → accelerator cluster → conceptual GPU → decoder-only transformer → mathematics. Inspect dependencies, switch flows, use breadcrumbs/back controls and jump levels.
- **Follow a Prompt:** editable prompt, 21 representative stages, play/pause, stepping, restart, speed, timeline, semantic jumps, and simulated response streaming. All responses come from clearly disclosed local educational examples.
- **Model laboratory:** illustrative token splitting, inspectable transformer stages, context budget, KV-cache and precision memory estimates, editable matrices, calculated causal attention with adjustable queries, toy embedding similarity, and temperature/top-k/top-p sampling with a reproducible seed.
- **Resources & Impact:** scenario presets, configurable demand, daily/annual periods, energy boundary, PUE, WUE, grid water and carbon assumptions. Changes update energy, load, tokens, operational water and carbon, a flow breakdown and labeled sensitivity range.
- **Connected reference exhibits:** step-through training/inference comparison, an inspectable supply dependency graph, and a searchable glossary with visualization links.
- Beginner/technical explanations, a shared contextual inspector, hash deep links, reduced-motion support, keyboard navigation, responsive layouts, and per-view error recovery.

![Representative data-center architecture](docs/screenshots/data-center.png)
![Prompt journey](docs/screenshots/prompt-journey.png)

## Run locally

Use Node.js **22.12+** (or 24 LTS) and npm. The lockfile pins the tested dependency tree.

```bash
npm ci
npm run dev
```

Open **http://localhost:3005**. This project's assigned port is 3005; other workspace applications use different ports. Optional environment variables are documented in `.env.example`; neither is required. The GitHub link appears only when a real repository URL is configured.

## Verify

```bash
npm test                  # numerical, graph, navigation, scheduling and state tests
npm run typecheck         # strict TypeScript
npm run lint              # ESLint + Next.js/React rules
npm run build             # production compilation and prerendering
npm run test:e2e          # Chromium browser flows and four viewport screenshots
npm run format:check
```

For browser tests, install Chromium once if it is absent:

```bash
npx playwright install chromium
```

Playwright starts the development server, or reuses the server on port 3005. It checks map controls, markers and filters, semantic levels, prompt playback, input recalculation, explanation modes, reference navigation, and layout at 1440×900, 1280×800, 768×1024 and 390×844. Screenshots in this README are generated from the application, not mockups. Mobile screenshot: [390×844](docs/screenshots/world-mobile.png).

## Architecture

Next.js App Router, React, strict TypeScript, Zustand, d3-geo, topojson-client, Lucide, CSS custom properties, Vitest, and Playwright. No server API or persistence service. Feature modules are dynamically imported; only the current visualization mounts.

```mermaid
flowchart TD
    Shell[Application shell] --> State[Zustand navigation and inspector state]
    State --> World[World Explorer / local Natural Earth geography]
    State --> Physical[Regional / facility / cluster / GPU diagrams]
    State --> Journey[Prompt journey reducer]
    State --> Lab[Transformer and math laboratory]
    State --> Impact[Resource scenario simulator]
    State --> Reference[Training / supply chain / glossary]
    Graph[Typed entity and relationship graph] --> Physical
    Graph --> Search[Cross-ecosystem search and inspection]
    Search --> State
    Math[Pure numerical functions] --> Lab
    Accounting[Pure accounting functions] --> Impact
```

Semantic zoom changes the representation, rather than enlarging the same image. Geographical zoom is independent. `#world/3` opens the representative data center, `#model/7` opens mathematics, and `#journey/1` opens Follow a Prompt. Invalid or mismatched deep links normalize to supported views. Back navigation restores the previously inspected object.

`src/types/atlas.ts` defines shared feature, inspection, source and classification contracts. `src/data/ecosystem.ts` defines educational entities and directed relationships; `src/data/geography/` contains the curated public reference catalog and public-domain cartography. Pure calculations live in `src/lib/` and are tested without React.

See [architecture](docs/architecture.md), [sources](docs/data-sources.md), [simulation methodology](docs/simulation-methodology.md), and [engineering decisions](docs/engineering-decisions.md).

## Methodology and integrity

Public sources establish that a region or company facility role exists; map positions are approximate city/region references, never verified facility coordinates. There are no fabricated capacity or utilization figures. Illustrative architecture, toy model calculations, published references and user-configured scenarios carry separate classifications. Assumptions are visible in the interface.

For an IT-bounded request factor: IT kWh = requests × Wh/request ÷ 1,000; facility kWh = IT kWh × PUE. For a facility-bounded factor, facility energy is supplied directly and IT energy is recovered by dividing by PUE. Direct water uses liters per IT kWh; upstream electricity water and carbon use facility kWh. Period is applied once. Token count does not secretly change an independently supplied per-request energy factor.

## Deploy

This repository is **not published or deployed by this implementation**. When ready, import it into Vercel as a standard Next.js project with build command `npm run build`; no runtime secrets are needed. Alternatively:

```bash
npm ci
npm run build
npm start
```

A Node-capable host can serve the production app on port 3005. Geography and educational datasets are bundled; there is no tile server dependency. Public citations open external sources only when requested by the visitor.

## Trade-offs and limitations

- Reliable interactive SVG replaces full 3D/WebGL. It is a schematic teaching tool, not a digital twin. Hardware layouts and scheduling examples are conceptual.
- Geography is a curated, non-exhaustive reference set with three meaningful layers. Power grids, water stress, cable routes and company-specific consumption are not inferred or fabricated.
- Word/punctuation splitting is illustrative, not a production BPE tokenizer. Embeddings, attention inputs, logits and responses are toy examples, not model outputs. Architectural stages are simplified; the app does not train a language model.
- The cluster assignment experiment demonstrates replicas versus sharding, not a production scheduler. The context budget is a simplified input/output allocation.
- Environmental calculations cover operational electricity, direct cooling consumption and upstream electricity water/carbon. They exclude embodied impacts, location-specific weather, marginal grid behavior, hardware capacity sizing and lifecycle assessment. Sensitivity bands are user-chosen scenarios, not statistical confidence intervals.
- Only text generation has a full journey. Image generation, RAG/tool agents, on-device journeys, historical trends, live ingestion, full evaluation lab, provider benchmarks and real tracing remain future work.

## Cross-agent continuity

Read [AGENTS.md](AGENTS.md), [PROGRESS.md](PROGRESS.md), and [current plan](docs/ai/CURRENT_PLAN.md) before work. `CLAUDE.md` imports the shared instructions. Architectural decisions and rationale belong in `docs/engineering-decisions.md`; preserve existing agent work and use isolated worktrees for simultaneous tasks.

## License and attribution

Application code and authored educational content: [MIT](LICENSE). Natural Earth cartography is public domain, bundled via world-atlas; see [geography attribution](src/data/geography/README.md). Public documentation is linked as reference, not copied as a dataset. No provider affiliation is implied.
