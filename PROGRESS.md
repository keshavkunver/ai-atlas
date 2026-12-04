# Progress

Updated December 3, 2026. Primary checkout: `ai-atlas`, branch `main`. Local-only implementation; no remote repository or external deployment.

## Completed features

- Canvas-first responsive shell, beginner/technical explanations, global concept/location search, contextual source inspector, onboarding, about dialog, fullscreen controls, and error recovery.
- Bundled Natural Earth map, 14 curated public regional references, three meaningful layers, source classifications, clustering, search/operator filters, pan/zoom/reset, keyboard markers and accessible directory.
- Seven semantic levels with direct hash links, lower-level rail, Atlas/back navigation and restoration of prior inspected context.
- Representative regional dependency diagram, isometric data center, GPU cluster/host components and conceptual accelerator. Inspectable components and independently toggleable applicable flows.
- Cluster assignment experiment comparing eight independent replicas with a single sharded model.
- Full 21-stage representative text prompt journey with input presets, manual/automatic playback, speed, timeline, restart, local educational responses and semantic jumps.
- Transformer/mathematics laboratory: illustrative splitting and character count, inspectable stages, context budget, precision/KV storage estimates, editable decimal matrices, interactive calculated causal attention, toy cosine similarities, temperature/top-k/top-p and replayable seeded sampling.
- Explicit-boundary impact simulator with configurable demand and intensity factors, periods, presets, energy/load/token/water/carbon outputs, flow breakdown, formulas and scenario sensitivity.
- Training/inference step comparison, inspectable role supply chain, searchable connected glossary.
- README with actual screenshots, MIT license, provenance, architecture, numerical methodology and decision records. Shared AGENTS.md and CLAUDE.md continuity instructions.

## Validation performed

- `npm test`: **35 tests passed** across 7 unit suites.
- `npm run test:e2e`: **5 browser scenarios passed** against development and production servers. Includes world interactions, semantic levels, explanations, playback, input recalculation, reference modes, search, About dialog, normalized links, blocked external-network requests and responsive layouts.
- Visual screenshots reviewed at 1440×900, 1280×800, 768×1024 and 390×844; extra mobile laboratory/impact/reference captures are in docs/screenshots.
- `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, and `git diff --check`: passed.
- `npm audit --audit-level=moderate`: **0 reported vulnerabilities** after patching Vitest.
- Review findings fixed: invalid world/model deep-link combinations, dependency edge direction, flow categorization, numerical overflow, nonreproducible sampling, decimal-input validity, unnamed icon navigation, and mobile inspector obstruction.

## Known limitations / pending tasks

- SVG schematics, not a 3D digital twin; data-center topology and cluster scheduling are explicitly conceptual.
- Curated geography is non-exhaustive and only includes cloud/fabrication/equipment layers. Exact facilities, capacities, power, water and utilization remain unknown; no cable/power/water-stress routes inferred.
- Toy tokens/vectors/logits; no production tokenizer or model runtime. The context budget is simplified, and per-feature controls reset when leaving a view.
- Operational resource scenarios exclude embodied impacts, seasonal/marginal behavior and hardware capacity sizing. Sensitivity is not a statistical confidence interval.
- Full journey covers text generation only. Image, RAG/tool-agent and on-device journeys, richer licensed datasets, live ingestion, historical trends, advanced environmental modeling and comprehensive evaluation lab remain roadmap.

## Recommended next steps

1. Review the app locally and choose which educational area deserves more depth.
2. Add a licensed production tokenizer and richer sourced datasets only after defining provenance and performance constraints.
3. Expand distinct workload journeys and context allocation controls.
4. Configure a real author/repository URL when ready; publishing/deployment still requires explicit authorization.

## Production-readiness audit — December 3, 2026

Independent exploratory QA and automated accessibility testing found open launch-hardening work. The earlier passing implementation checks remain valid but did not cover these defects. Current recommendation: private beta; hold public launch until the report's gates are met.

- Open defects: skip link resets the exhibit; browser/app history diverges and browser Back drops selected context; tiny nonzero environmental results display as zero; About dismissal loses keyboard focus.
- Accessibility: confirmed shared-text contrast and interactive SVG semantics issues; undersized targets need correction/review.
- Release gaps: CI, production-targeted/cross-browser browser tests, hosted header policy, identity/sharing assets, privacy-preserving error visibility and rollback verification.
- Fresh audit checks: 35 unit tests, TypeScript and ESLint passed; dependency audit reported 0 vulnerabilities. No application code changed during this audit.
- Detailed reproduction, evidence and acceptance gates: [production-readiness assessment](docs/qa/2026-12-03-production-readiness.md).

## Data credibility and mini explanations assessment — December 3, 2026

- Checked official AWS/Google/TSMC/ASML references for all 14 mapped geographic associations. Those sources support listing/presence or city association, not precise map coordinates, capacities, consumption or actual AI request routes.
- Reviewed NVIDIA's official filing to distinguish the company/design role from third-party fabrication. Proposed short definitions distinguish companies, hardware, facilities and metrics.
- Identified a provenance gap: record-level badges and hardcoded dates need claim-level evidence/locators; current URL/coordinate tests do not establish factual correctness. Simulator inputs remain explicit assumptions.
- Proposed a shared sourced term registry powering inline accessible popovers, the glossary, global search and inspector. No application implementation or data reclassification performed.
- Detailed evidence, interaction contracts and next steps: [verification and explanations proposal](docs/proposals/2026-12-03-data-verification-and-term-explanations.md).
