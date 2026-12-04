# Evidence and term explanations verification

The approved evidence/explanations proposal is implemented. The application now has 42 field-level geographic claims, 30 shared terms, accessible click/tap/keyboard definitions, source-aware search/inspection, and registry maintenance checks. No external publication or deployment was performed.

## Verified behavior

- 59 unit tests passed. One HTTP-availability test is opt-in and skipped in the default suite; its explicit run passed separately.
- `npm run data:check`: 12 registry/freshness tests passed.
- TypeScript, ESLint, formatting and production build passed.
- 16 Playwright scenarios passed against the updated production server, including all original exhibits, mixed browser/app history and restored source context, keyboard skip navigation, About focus, definition focus/close/backdrop behavior, related-level navigation, retained journey progress, field-level evidence and nonzero small-result formatting.
- Definition cards were checked at 1440×900, 1280×800, 768×1024 and 390×844. Actual screenshots are in docs/screenshots/definition-nvidia-1440.png, definition-nvidia-390.png, evidence-1440.png and evidence-390.png; existing exhibit screenshots were refreshed from production.
- A targeted axe-core check found no automated WCAG-tagged violations in six checked states: desktop world, data center, NVIDIA definition, selected location evidence, mobile NVIDIA definition and mobile PUE definition. [Raw results](2026-12-03-knowledge-accessibility-results.json) retain incomplete SVG/ARIA/contrast items for manual review. This is not exhaustive screen-reader or cross-browser certification.

## Source availability

The explicit link check covered 20 unique URLs: 19 successful responses; TSMC fab listings returned 403; no source returned 404/410. The 403 is recorded for manual access review and does not overturn the earlier reviewed public listing. HTTP availability is separate from claim correctness. The maintenance command writes a JSON report to test-results/source-links.json, and the scheduled/manual CI workflow preserves it as an artifact.

The registry rejects missing evidence/locators, invalid source URLs, dangling IDs, ambiguous aliases, future dates, missing/expired geographic review intervals and stale claims. It does not scrape text into automatically verified facts or update review dates. New factual assertions still require human source review.

## Prior defect closure and remaining release work

QA-01 through QA-04 from the production-readiness assessment are fixed and covered by regressions: skip navigation, divergent history, small impacts rounded to zero and About focus restoration. Shared contrast/target styling and interactive physical SVG grouping were also improved. Browser history preserves Next.js state and bounded app snapshots.

The committed knowledge workflow runs clean-checkout data/unit/type/lint/build checks and production Chromium scenarios on change/manual runs; weekly runs validate evidence freshness and source availability. It has not executed remotely because there is no configured remote. Public hosting headers, domain/canonical/share assets, hosted monitoring/rollback verification, Firefox/WebKit and real-device/screen-reader acceptance remain release work. No new model API, database or paid runtime service was added.
