# AI Atlas implementation plan

## Goal and specification

Build the supplied AI Atlas brief, prioritizing all P0 features. Original specification: docs/product-brief.md. No external deployment or repository publication.

## Architecture and contracts

Next.js App Router with strict TS; src/types/atlas.ts defines FeatureProps, Inspection, Source, Level and Mode. Feature components are client components accepting {technical,onInspect,onNavigate}; they report objects to the shared inspector. Seven semantic levels are distinct from geographical zoom. Main shell uses URL state for shareable mode/level and persistent explanation preference.

## Design

Canvas-first scientific atlas: #080e17 background, #0e1927 panels, #243447 borders, #72b4ff network, #a898ff computation, #edb96b power. System sans with monospace only for numerical annotations. Persistent slim left navigation, map-dominant center, contextual right inspector, lower semantic level rail. Mobile navigation scrolls and inspector becomes a drawer. Local SVG globe/map is preferred to network-dependent tiles and a heavy 3D stack.

## Ownership / tasks

- Integrator (primary checkout): scaffolding; shell; state/navigation and graph tests; region/data-center/cluster/GPU SVGs; documentation; e2e and QA.
- Geography agent (isolated worktree): src/features/world/**; src/data/geography/**; tests/world\*; scoped styles.
- Lab agent (isolated worktree): src/features/lab/**; src/features/impact/**; src/lib/math.ts and impact.ts; tests/math* and impact*.
- Journey agent (isolated worktree): src/features/journey/**; src/features/reference/**; src/lib/journey.ts; tests/journey\*.

## Validation plan

Unit tests first for numerical functions and state transitions. Verify typed graph referential integrity and valid navigation. Run all unit tests, strict TS, ESLint and Next production build. Browser tests: world selection/zoom/filter, breadcrumbs, journey playback, mathematical inputs, impact updates, technical toggle, all modes, 4 viewport sizes. Capture actual screenshots for README.

## Risks / decisions

Bundled Natural Earth geography avoids map token or tile failure; approximate city-region points explicitly do not identify facilities. Use published documentation links when verified; otherwise label illustrative and record unknowns. Only text journey is required initially; richer workloads and evaluation lab remain roadmap.

## Status

Implementation and integration complete; see final state below. This was a new repository with no pre-existing user changes.

## Final state — December 3, 2026

All three worker branches were integrated into main; the integrator completed the shared shell, physical diagrams, scheduling, navigation/context, documentation, screenshots and QA. No worker owns outstanding changes. PROGRESS.md is the current feature/limitation ledger; docs/engineering-decisions.md records rationale.

Verified: 35 unit tests, 5 Playwright scenarios (including offline/external-network-blocked operation and 4 viewport sizes), strict TypeScript, ESLint, formatting, production build, whitespace checks and npm audit (0 vulnerabilities). The same 5 browser scenarios also pass against the production server on localhost:3005. Actual screenshots are in docs/screenshots. No remote publication or deployment performed.

Scope remains a reliable P0 educational experience with selected functional P1 reference exhibits. Expanded datasets, additional workload architectures, production tokenizer, full evaluation lab and advanced environmental/lifecycle modeling are explicitly deferred. No blockers prevent local use.

## Production-readiness audit — December 3, 2026

User requested an independent exploratory QA agent and a production-readiness assessment. The QA agent owns read-only browser exploration in its own browser context; the primary agent owns release/configuration review, automated accessibility checks and this report. No application changes or external publication are part of this audit. Findings distinguish confirmed release blockers, recommended hardening and documented product scope. Existing implementation validation above is historical evidence, not a claim that exploratory QA found no defects.

Audit complete: docs/qa/2026-12-03-production-readiness.md records four confirmed exploratory defects, automated accessibility evidence and ordered release gates. App code is unchanged; no agent has outstanding implementation work. The next proposed task is a focused hardening pass with regression tests, followed by CI and preview preparation. Public release remains unauthorized.

## Data verification and contextual explanations assessment — December 3, 2026

Current user request: assess factual verification and integration of short explanations for companies and technical terms. Primary agent owns claim/source audit and an implementation proposal; no application changes or deployment are implied by this assessment. Reviewing the 14 map entries against official AWS/Google/TSMC/ASML listings, separating illustrative coordinates and scenarios from factual presence claims, and designing a shared term registry that reuses the glossary and inspector. Prior QA findings remain open.

Assessment complete: docs/proposals/2026-12-03-data-verification-and-term-explanations.md records primary-source support for the 14 geographic associations, factual-scope limits, a claim-level verification model and an accessible term-explanation proposal. Code is unchanged. Next implementation should address the open QA navigation/focus issues before introducing popovers, then add shared claim/term registries and targeted tests. No new external runtime service is proposed.

## Active implementation — evidence and contextual explanations

User approved the proposal. Implementation contract/ownership: docs/superpowers/plans/2026-12-03-knowledge-layer.md. Root integrates in primary checkout; isolated workers own knowledge data, explanation components and navigation respectively. Preserve existing modules and simulator assumptions. No external publication authorized. Validation and closure will be recorded here and in PROGRESS.md.

## Evidence/explanations implementation complete — December 3, 2026

All worker branches integrated. The live implementation uses 42 field-specific claims and 30 shared terms; the glossary/search/inspector and explicit prose annotations reuse the registry. Source scope, locators, review dates and stale status are visible. Three isolated workers owned knowledge, components and navigation; root completed integration, maintenance checks, precision/focus/skip fixes and QA. No worker has pending edits.

Validation: 59 unit tests passed (one opt-in link test skipped by default and explicitly passed separately), 12 data checks, 16 production browser scenarios, strict TypeScript, ESLint, formatting, build and whitespace checks. Link audit: 20 URLs, 19 successful, TSMC 403/manual review, no 404/410. Targeted axe audit: no automated violations in six checked states; incomplete SVG review remains. See docs/qa/2026-12-03-knowledge-verification.md.

The approved plan tasks are complete. Prior assessment/QA notes above are historical; this section and PROGRESS.md describe current status. Remaining launch work is hosted policy/metadata/operations, remote CI execution and cross-browser/real-device/screen-reader acceptance. Public deployment is still unauthorized. Production preview runs on port 3005.

## Factual review complete — December 4, 2026

User-authorized research and corrections are complete. All three isolated worker commits are integrated (b3523d1,49d4a41,9c43ef6). Root completed environmental boundaries, centralized sources, frozen review aggregation, exact-text review disclosures and regression checks. The 425 field snapshots retain explicit illustrative/assumption/unresolved verdicts; 14 unknown operational records and 2 insufficiently supported supply fields remain unresolved. No numerical algorithm or preset factors changed. Evidence dates remain December 3, when sources were inspected.

Validation: 79 unit tests passed (one opt-in network test skipped), 17 production browser scenarios, TypeScript, ESLint, formatting, optimized build and whitespace checks. Details: docs/qa/2026-12-04-factual-review.md; domain scope/evidence: docs/reviews/FACT_CHECK_PLAN.md. The expanded source registry has not had a fresh bulk link sweep. Prior active sections are historical; no worker has outstanding implementation work. Public deployment remains unauthorized. Remaining launch gates are hosted policy/metadata/operations, remote CI and manual cross-browser/device/screen-reader acceptance.

## Portfolio presentation — December 5, 2026

Root owns README and repository metadata updates. User explicitly authorized public GitHub visibility. The presentation leads with connecting a prompt's model behavior to physical infrastructure and uses existing capabilities as evidence; no personal history, measured outcomes or live deployment is invented. Documentation-only change complete: local links/images and formatting checked; 79 unit tests passed (one optional network test skipped). GitHub visibility, description and topics updated; root is pushing the documentation commit. Earlier statements about no external publication authorization are superseded for the GitHub source repository only.
