# Engineering decisions

## 2026-12-03 — Local-first educational application

**Decision:** Next.js App Router, strict TypeScript, local datasets and pure client calculations; no API, key, identity or database dependency.

**Why:** The portfolio exhibit must work without paid services and remain easy to study and deploy. A backend would add operational burden without improving the initial educational experience. Hash navigation lets the prerendered page support direct semantic links.

**Trade-off:** Preferences are browser-local, there is no account synchronization, and public data is curated rather than continuously ingested.

## 2026-12-03 — SVG over a mandatory 3D/WebGL stack

**Decision:** d3-geo and bundled Natural Earth geometry for geography; custom interactive SVG for isometric facilities and hardware.

**Why:** Offline reliability, accessibility and predictable rendering take priority over a fragile globe or expensive 3D scene. The brief explicitly permits polished 2D/isometric fallbacks. Per-feature dynamic imports keep geometry out of other views.

**Trade-off:** This is a schematic scientific exhibit with pan/zoom, not a photorealistic globe or a digital twin. Real 3D camera movement remains a future enhancement.

## 2026-12-03 — Typed graph plus a provenance adapter

**Decision:** Educational entities/relationships form a typed in-memory graph; geographic listings retain a separate catalog and adapt to a common Inspection type. Shared FeatureProps keep modules independent.

**Why:** Educational diagram positions and public geography have different semantics. One inspection contract unifies search, contextual explanations and deeper navigation without pretending they are the same dataset.

**Trade-off:** Some feature-specific toy content is local to its module, rather than every intermediate activation becoming a graph node. A graph database would be unnecessary overhead at this scale.

## 2026-12-03 — Explicit accounting boundary

**Decision:** Accept either IT-bounded or facility-bounded request energy. Recover the alternate quantity using PUE; apply direct WUE to IT kWh and grid factors to facility kWh.

**Why:** This prevents overhead double counting and matches each denominator to its factor. Per-request assumptions remain separate from token reporting. Uncertainty is a labeled scenario parameter.

**Trade-off:** It cannot establish an actual request footprint, climate-specific cooling consumption, hardware capacity or embodied lifecycle impacts.

## 2026-12-03 — Reproducible toy computation

**Decision:** Real small matrix/attention/softmax calculations, visibly illustrative tokens/vectors/logits, and seeded sample selection.

**Why:** Visitors should be able to change inputs and independently verify outputs without external model access. Determinism supports teaching and regression testing.

**Trade-off:** Tokenization is not BPE and toy probabilities are not model predictions. Full tokenizers, trained embeddings and model runtimes can be added only with appropriate asset/licensing and performance review.

## 2026-12-03 — Patched test dependencies

**Decision:** Upgrade Vitest to 4.1.12 after the first install reported advisories; preserve a lockfile and rerun tests.

**Why:** The new application should not start with known vulnerable test tooling. The existing numerical tests work with the patched release.

## 2026-12-03 — Field-level evidence and shared explanations

**Decision:** Separate factual presence, illustrative geography and unknown operations into individual claims; share one source/term registry across map inspection, glossary, search and inline definitions.

**Why:** A whole-record verification badge implied more certainty than public listings establish. Shared definitions prevent drifting copy. Reviewed claim locators make the asserted scope inspectable, while stale reviews fail content validation rather than silently refreshing dates.

**Trade-off:** Source presence, schema validation and HTTP availability cannot certify natural-language truth. A human still reviews evidence against each assertion; all technical summaries are not blanket-certified. Public sources may block automated checks, so link results distinguish missing documents from manual-review cases.

## 2026-12-03 — Native explanation dialogs and browser navigation snapshots

**Decision:** Use an explicit click/tap/keyboard dialog with source and related-view actions, not a hover-only tooltip or global automatic HTML replacement. Keep route/object/playback state unchanged when opening or dismissing an explanation. Reconcile app navigation with browser history snapshots.

**Why:** Interactive source/navigation controls need reliable focus and touch behavior. Native modality constrains focus and lets explanations fit narrow screens. A single history model avoids the previous disagreement between browser Back and the app's own Back button.

**Trade-off:** An explanation temporarily covers part of the visualization. Short first-layer definitions and optional deeper detail keep this bounded. Real screen-reader and cross-browser validation remains part of release readiness.

## Frozen editorial review snapshots (December 3, 2026)

A reference URL and a review date cannot establish that every sentence in an exhibit was reviewed. Domain ledgers therefore store literal reviewed wording independently of live content, with one verdict and scoped evidence locators per field. Exact current-text matching controls visible editorial reviews; tests fail when reviewed fields drift. Assumptions, illustrative diagrams and unresolved records remain distinct from supported factual assertions. This avoids automatically certifying later copy changes and keeps review history portable between Codex and Claude Code. Primary source records are centralized for link/metadata validation, while domain modules own their reviewed snapshots. No external verification service or bundled copyrighted source archive is introduced.
