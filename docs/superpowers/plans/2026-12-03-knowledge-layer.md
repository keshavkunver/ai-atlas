# Evidence and term explanations implementation plan

> For agentic workers: use isolated worktrees and the shared contracts below. Execute with regression tests before behavior changes.

**Goal:** Implement the approved data-verification and contextual-explanations proposal while preserving current exhibits.
**Architecture:** Bundled sources, per-claim evidence and a shared term registry adapt to existing Inspection/FeatureProps. Explicit TermText is used only in prose; accessible popovers do not mutate navigation. Browser history snapshots provide one coherent back/forward context.
**Tech stack:** Existing Next.js/React/TypeScript/Zustand/Vitest/Playwright; native dialog for accessible popovers, no external runtime services or new dependencies.
**Spec:** docs/proposals/2026-12-03-data-verification-and-term-explanations.md (user authorized implementation).

## Constraints and review focus

- No publication, deployment, fabricated measurements or universal request footprints.
- All 14 map entries retain approximate positions and unknown operational values.
- Company names and technical categories have distinct term kinds; sources support exact assertions.
- Trigger controls must work with touch/keyboard, preserve route/object/playback, return focus and remain usable at 390px/200% zoom.
- Source structure/link presence is not factual certification. Review dates reflect the completed December 3 source assessment, never auto-refresh.
- Invalid/missing evidence, future dates, stale sources, source locators, small nonzero values and mixed browser/app history receive tests.

## Contracts and ownership

Root establishes src/types/knowledge.ts and optional Inspection.claims contract before dispatch. Term: id, term, aliases, kind, definition, technical, why, misconception?, level, relatedTermIds, sources. Claim: id, subjectId, label, statement, classification, verification, evidence (sourceId+locator), reviewedDate?, reviewAfterDays?, unit?, scope?, limitations?. Source registry is Record<string,Source> with stable IDs and actual reviewed URLs.

- Knowledge worker: src/data/knowledge/\*_, src/data/geography/infrastructure.ts, glossary migration in src/features/reference/content.ts, tests/knowledge_. Export sources, claims, terms, getTerm, searchTerms, termToInspection, validateKnowledge, getClaimStatus and geographic claims in adapters. Core source IDs: aws-regions, google-regions, tsmc-fabs, asml-veldhoven, nvidia-10k, doe-datacenters, nvidia-dgx, transformer-paper. Additional sources require primary-reference verification.
- Explanation worker: src/components/knowledge/\*_ and tests/term-text_. Export TermDefinition({termId,children?,onInspect?,onNavigate?,technical?}), TermText({text,...FeatureProps}) and ClaimEvidence({claims:Claim[]}). Type imports only from knowledge/types and registry public API. Component controls rendered only in plain prose, never nested buttons/SVG.
- Navigation worker: src/stores/explorer.ts, src/lib/navigation.ts, tests/store*, tests/navigation*, tests/e2e/navigation.spec.ts. Reconcile native/app history, restore inspected source, normalize modes, no code changes to shell. App back must use browser snapshots when present and fall back to semantic parent for direct entry. Preserve rest of store API.
- Root integrator: shell search/glossary/inspector integration, skip/focus fixes, prose and simulator-label integrations, small-value precision, data check CLI/workflow, documentation, combined QA and all remaining files.

## Tasks and checks

- [x] Knowledge: write failing tests for field-specific classifications, absent evidence, unsupported source IDs, stale/future review dates, aliases, location source locators and shared definitions; implement registries and map adapters; test.
- [x] Explanations: write term-segmentation tests (aliases, word boundaries, first occurrence, no substring corruption); build explicitly rendered prose annotations and native modal popover/sheet with focus restoration; browser-test integration.
- [x] Navigation: reproduce mixed Back/context failures with tests; reconcile snapshots; test direct entry, forward, duplicate route, selection and reload. Root skip action focuses main without changing hash. About returns focus to trigger.
- [x] Integration: replace isolated glossary source with shared registry, add global term search and sourced inspector definitions, show claim-level evidence on mapped records. Add clear assumption labels to simulator.
- [x] Maintenance: add npm data:check structural/age check and explicit manual link-check command with machine-readable output. CI validates registry and reports stale evidence; it never stamps verification dates or auto-certifies text.
- [x] Verify: unit suite, typecheck, lint, format, data checks, build, production Playwright flows, keyboard/modal/popover focus, context preservation, four viewport screenshots and targeted accessibility audit. Document remaining release gaps separately from this feature.
