# AI Atlas production readiness assessment

AI Atlas is suitable for a private beta, but I recommend holding a public launch until the navigation and accessibility defects below are fixed and a repeatable production release check exists. The current architecture is adequate: this work does not require a database, authentication, paid APIs, or a new rendering stack.

Audit date: December 3, 2026. Application commit: `1a82250`. Tested against the local production server on port 3005. This original audit changed documentation only. A subsequent implementation fixed QA-01 through QA-04; current closure and remaining release work are recorded in [knowledge verification](2026-12-03-knowledge-verification.md). The reproduction table below preserves the original failures. No external deployment or repository publication was performed.

## Original confirmed exploratory defects

Priorities describe this project's release triage, rather than claiming a crash or security exploit. P1 blocks the recommended public launch; P2 is a targeted defect to resolve in the same hardening pass.

| ID    | Priority | Reproduction and actual behavior                                                                                                                                                                                         | Expected behavior and regression test                                                                                                                                                         | Location                                                         |
| ----- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| QA-01 | P1       | Open `/#impact/1`, press Tab, then Enter on **Skip to exploration**. The fragment becomes `#main-canvas` and the exhibit resets to World Explorer.                                                                       | Keep Impact active, preserve its URL/state, and focus the main canvas. Test every mode with keyboard-only skip navigation.                                                                    | `src/components/AtlasShell.tsx:387`; `src/stores/explorer.ts:63` |
| QA-02 | P2       | World → Level 2 → Level 3 → browser Back reaches Level 2. The app's **Back in exploration** then stays at Level 2. Browser Back also loses an inspected regional location.                                               | Browser/app Back and Forward should use consistent snapshots and restore the selected source. Test mixed controls, direct entry, refresh and duplicate navigation.                            | `src/stores/explorer.ts:63–100`                                  |
| QA-03 | P2       | Impact: active users = 1, requests/user/day = 1; retain defaults. Environmental outputs show literal `0` although facility energy is 0.0006 kWh, carbon 0.00018 kg, direct water 0.00025 L, and upstream water 0.0006 L. | Nonzero values must remain visibly nonzero using appropriate units, significant digits, or a labeled threshold. Test zero separately from positive values below 0.005 in each displayed unit. | `src/features/impact/ImpactSimulator.tsx:36`                     |
| QA-04 | P2       | Open **About the project**, then press Escape. On desktop and mobile, focus becomes BODY instead of returning to the opener.                                                                                             | Restore focus to the trigger on Escape, close button and backdrop dismissal. Test both About entry points.                                                                                    | `src/components/AtlasShell.tsx:244–255`                          |

The QA agent used its own production Chromium context. It also exercised first-use mobile onboarding, 1440/768/390 widths, map empty search/operator filtering/clusters, synthetic touch-pointer pan, decimal/negative/empty/extreme matrix inputs, impact input boundaries, seeded sampling, journey completion/replay/reduced-motion behavior, global search, and reference exhibits. No horizontal page overflow, page exceptions or console errors were observed in those flows. Synthetic touch is not a real-device gesture test.

## Automated accessibility findings

A separate axe-core audit covered eight desktop views and the mobile World Explorer. Results are saved in [the JSON evidence](2026-12-03-axe-results.json). Repeated shell findings across views are not separate unique bugs.

| Finding                   | Evidence                                                                                                                                                                                                         | Required follow-up                                                                                                                                              |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text contrast             | Desktop world has 7 flagged nodes; most other desktop views have 6, largely shared shell metadata. Examples: local status 3.94:1 and status bar 4.07:1 against a required 4.5:1 for the tested normal-size text. | Raise contrast and review tiny labels at actual size and 200% zoom. Keep scientific visual hierarchy without depending on low contrast.                         |
| Interactive SVG semantics | Data-center SVG has `role="img"` with focusable button descendants; axe reports `nested-interactive`.                                                                                                            | Use accessible grouping/controls appropriate for interactive diagrams, retaining the HTML component directory. Check levels 2–5 and screen-reader announcement. |
| Target size               | Desktop **Explore seven levels** button measures approximately 113×15 px. Mobile layer checkboxes also trigger target-size findings.                                                                             | Increase effective target/spacing; manually adjudicate checkbox labels because native labels extend the clickable area. Verify touch behavior on a real phone.  |
| Manual-review items       | Several SVG contrast and ARIA findings are marked incomplete by axe, not confirmed violations.                                                                                                                   | Inspect the SVGs and accessible names with a screen reader; do not treat an incomplete result as a pass or a proven failure.                                    |

Recommended gate: fix confirmed serious findings, assess all incomplete items, and rerun accessibility checks on each module, the inspector and About dialog. Automated checks alone are not WCAG conformance certification.

## Release engineering gaps

These are launch preparation tasks, not evidence that an attacker exploited the app.

- **CI (subsequently configured):** the original audit found no `.github/workflows`. A knowledge workflow is now committed; remote execution is pending. The release requires a clean `npm ci` workflow with a pinned supported Node runtime, typecheck, lint, unit tests, build and production browser checks. Preserve reports/traces as CI artifacts.
- **Production browser harness (subsequently added):** the original config started `npm run dev` and accepted any existing server. An explicit production mode and no-reuse CI setting are now committed and the 16-scenario suite passed against production. Add new-session onboarding tests: the current suite always pre-dismisses onboarding.
- **Browser coverage:** existing automated tests use Chromium only. Add Firefox/WebKit coverage for release-critical paths, plus real iOS Safari/Android Chrome touch smoke tests. Add manual keyboard and screen-reader checks.
- **HTTP policy:** local production HTML has no explicit CSP, frame protection, nosniff or Referrer-Policy. Define a policy compatible with the app's inline styling and Next.js boot scripts, test it on preview, and verify hosted headers. Avoid introducing a nonce strategy that silently sacrifices prerendering without a deliberate trade-off. HTTPS/HSTS must be checked at the actual hosting boundary.
- **Public identity and sharing:** there is no configured remote repository/domain; favicon, robots and sitemap requests return 404. Layout metadata includes only title/description, with no canonical/OG/Twitter configuration. Add a real icon and generated sharing image; configure canonical/robots/sitemap against the chosen domain. Preview deployments should not be indexed. A missing robots file alone does not mean search engines cannot index the app.
- **Runtime operations:** error boundaries recover locally but no error reporting/alerting or deployment runbook is configured. Establish a privacy-preserving way to identify releases and capture uncaught failures/chunk-load errors without collecting prompt text; document rollback and a post-deploy smoke test.
- **Source maintenance:** keep the approximate-location and illustrative-data boundaries. Define who checks public source links and verification dates before each content release. Future data layers require licensing and provenance review.

## Current quality evidence

Fresh checks in this audit: 35 unit tests passed, TypeScript passed, ESLint passed, dependency audit reported zero vulnerabilities. The five existing browser scenarios and production build passed in the implementation session; independent exploration above tested the running production build. Existing green tests did not cover the four newly found defects.

One isolated 390×844 Chromium startup measurement with 4× CPU slowdown and simulated 150 ms latency / 1.6 Mbps download produced approximately 1.38 s LCP, 0 observed CLS and 219 KB transferred JavaScript (672 KB decoded). This is one local lab observation, not a hosted performance guarantee or field INP measurement. No performance rewrite is justified by this sample. Establish repeatable preview budgets and measure after hosting.

## Recommended sequence and acceptance gates

### 1. Focused application hardening

Fix QA-01 through QA-04 and the confirmed accessibility findings. Keep the current modules and shared contracts; avoid unrelated visual redesigns. Every functional defect should gain a failing regression test before its fix. Use consistent browser history snapshots, an in-page skip action that does not mutate route state, explicit dialog focus restoration, and truthful small-value formatting.

**Exit:** tests reproduce the original defects and then pass; all existing tests stay green; automated accessibility checks have no unreviewed serious/critical violations; keyboard navigation, modal dismissal, 200% zoom and mobile inspection are usable.

### 2. Repeatable release and hosting preparation

Add CI, Node runtime pinning, a production test-server mode, cross-browser tests, compatible security headers, icon/sharing metadata and a short deployment/rollback runbook. Configure privacy-preserving error visibility. A GitHub remote, public identity/domain and hosting account remain user-controlled deployment inputs.

**Exit:** a fresh checkout builds/tests automatically, browser tests target the exact built release, the preview has correct headers and metadata, and the release can be rolled back to a known version.

### 3. Preview acceptance and public release

After deployment authorization, create a preview and test real HTTPS delivery, deep links, asset caching/chunk loading, mobile touch, keyboard/screen reader behavior and simulated slower connections. Confirm direct source links and content classifications. Run the release smoke suite against the preview before promoting it.

**Exit:** no open P1 defects; P2 items above resolved or explicitly accepted; passing CI; browser/accessibility evidence attached; source/metadata review complete; documented rollback available; public deployment explicitly authorized.

## Scope that can remain after launch

A full 3D globe, more regions, live data, a production tokenizer, additional workload journeys and a comprehensive Evaluation Lab are product enhancements, not prerequisites for publishing the current clearly labeled educational exhibit. The existing SVG approach and local calculations can support production once the defects and release gates above are addressed.
