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

- `npm test`: **59 tests passed**, with the opt-in link-availability test skipped by default and run separately.
- `npm run test:e2e`: **16 browser scenarios passed** against development and production servers. Includes world interactions, semantic levels, explanations, playback, input recalculation, reference modes, search, About dialog, normalized links, blocked external-network requests and responsive layouts.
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

- The four original defects were reproduced and subsequently fixed during the evidence/explanations implementation: skip navigation, mixed history/context, small nonzero values and About focus. New regressions cover each.
- Accessibility: shared contrast/target styling and physical SVG semantics were improved. The new targeted audit has no automated violations; incomplete SVG checks, real-device and screen-reader review remain.
- Remaining release gaps: remote CI execution, cross-browser/manual acceptance, hosted header policy, identity/sharing assets, privacy-preserving error visibility and rollback verification. CI configuration and a production test-server mode are now committed.
- Fresh audit checks: 35 unit tests, TypeScript and ESLint passed; dependency audit reported 0 vulnerabilities. No application code changed during this audit.
- Detailed reproduction, evidence and acceptance gates: [production-readiness assessment](docs/qa/2026-12-03-production-readiness.md).

## Data credibility and mini explanations assessment — December 3, 2026

- Checked official AWS/Google/TSMC/ASML references for all 14 mapped geographic associations. Those sources support listing/presence or city association, not precise map coordinates, capacities, consumption or actual AI request routes.
- Reviewed NVIDIA's official filing to distinguish the company/design role from third-party fabrication. Proposed short definitions distinguish companies, hardware, facilities and metrics.
- Identified a provenance gap: record-level badges and hardcoded dates need claim-level evidence/locators; current URL/coordinate tests do not establish factual correctness. Simulator inputs remain explicit assumptions.
- The assessment produced the approved shared-registry proposal; the implementation below now powers accessible definitions, the glossary, search and inspector.
- Detailed evidence, interaction contracts and next steps: [verification and explanations proposal](docs/proposals/2026-12-03-data-verification-and-term-explanations.md).

## Implemented evidence and mini explanations — December 3, 2026

- Added 42 per-field claims for 14 mapped associations: supported public listing with source locator/review date, illustrative marker position, and unknown operational values. Mixed records no longer receive a blanket verified badge.
- Added a 30-term shared registry, preserving the original 26 glossary definitions and adding NVIDIA, TSMC, ASML and cloud region. Contextual explanations distinguish companies, facilities, hardware and metrics and include references, scope, related views and misconception notes.
- Integrated explicit prose annotations and quick definitions into physical/model/journey/inspector views; PUE/WUE have accessible explanations alongside simulator controls. The world view also offers introductory definitions. Opening a definition preserves exploration and journey state; navigation is explicit.
- Added registry integrity/freshness and optional HTTP-link commands plus a GitHub Actions workflow. Review dates are never refreshed automatically. Link audit: 20 URLs, 19 successful, TSMC 403 manual review, no 404/410.
- Fixed all four original functional QA findings as dependencies of this work, including truthful precision for small nonzero impact results.
- Verified 59 unit tests, 12 data-validation checks, 16 browser scenarios against production, TypeScript, lint, formatting and build. Targeted automated accessibility checks show no violations in checked states; manual/cross-browser release checks remain.
- Verification evidence and remaining limits: [knowledge verification](docs/qa/2026-12-03-knowledge-verification.md).
- Root integrated all three isolated workers; no outstanding worker implementation remains. Public deployment is still unauthorized.

## Factual research and corrections — December 3, 2026

Three isolated subagents researched terminology, infrastructure and model behavior; root reviewed environmental accounting and integrated the evidence ledger. Updated educational prose where evidence required correction or qualification. Preset numbers, coordinates, journey timing and relationship diagrams remain illustrative; operational location values remain unknown.

Static field-level snapshots in `src/data/reviews/` record exact reviewed wording, primary-source locators, dates, reviewer and scope. The inspector and term explanations show matching editorial verdicts. Changed wording cannot inherit a verdict. `data:check` now includes factual-review regressions. These are agent-assisted editorial reviews, not independent certification.

Detailed domain coverage and unresolved claims: [review plan](docs/reviews/FACT_CHECK_PLAN.md), [terms](docs/reviews/terms.md), [infrastructure](docs/reviews/infrastructure.md), [environment](docs/reviews/environment.md), and [model](docs/reviews/model.md). Earlier notes about preserving original definitions describe the preceding implementation; this review intentionally corrects those definitions where necessary.

Final validation is recorded in docs/qa/2026-12-04-factual-review.md. Public launch gates from the production assessment remain open; no external deployment was performed.

Final integration verified December 4: 425 frozen field snapshots; 79 unit tests and 17 production browser scenarios passed, alongside TypeScript, ESLint, formatting, build and whitespace checks. All three factual worker commits are integrated; no outstanding worker implementation. The opt-in network link sweep was not rerun across the expanded registry.

## Portfolio presentation — December 5, 2026

User authorized making the GitHub repository public and updating its presentation. Rewrote README around the project's educational purpose, exploration paths and engineering decisions, retaining practical setup, evidence limits, attribution and development instructions. Removed obsolete claims that the repository had no remote or had not been published. Repository is now public; description and topics were updated. README link/image validation, documentation formatting and 79 unit tests passed (one optional network test skipped). This does not deploy the app.
