# Factual content review plan

User authorized subagents to identify claims, research primary evidence and update content as needed. This is a local editorial/code correction task, not external publication.

## Review contract

`FactReview` in src/types/knowledge.ts records one field-level static reviewedText snapshot, contentPath, subjectId, field, verdict, source ID/locator, date, reviewer and scope/notes. Snapshots must be literal reviewed strings, never computed from current app content at runtime: content edits must invalidate old review coverage. Verifications concern exact assertions, not whole vendor facilities or model predictions. Evidence is paraphrased with exact section/table locators; do not copy whole copyrighted pages. Review date is December 3, 2026 only after actual review.

Export isolated source maps and static ledgers from src/data/reviews/{terms,infrastructure,model,environment}.ts. Source IDs use review-terms-_, review-infra-_, review-model-_, review-environment-_ prefixes to avoid collisions. Sources are typed Source objects; new references must be researched and their actual accessible contents inspected. Root integrates these maps into the shared source registry and connects reviewed coverage to the inspector. Unsupported or inaccessible evidence must be recorded; HTTP availability is not factual support.

## Ownership

- Terms worker, isolated worktree: src/data/knowledge/terms.ts; src/data/reviews/terms.ts; docs/reviews/terms.md; tests/facts-terms\*. Review definition, technical, why, misconception fields for all30 terms. Existing source registry is root-owned; import new sources from own review module.
- Infrastructure worker, isolated worktree: src/data/ecosystem.ts; src/data/geography/infrastructure.ts; src/data/knowledge/claims.ts; src/features/reference/content.ts (supply section only; preserve training/inference arrays and glossary export); src/data/reviews/infrastructure.ts; docs/reviews/infrastructure.md; tests/facts-infra\*. Review fourteen geography associations, entity prose and directed relationships/supply roles.
- Model worker, isolated worktree: src/lib/journey.ts; src/lib/math.ts; src/features/journey/PromptJourney.tsx; src/features/lab/ModelLab.tsx; src/features/reference/ReferenceExplorer.tsx; src/data/reviews/model.ts; docs/reviews/model.md; tests/facts-model\*. Review21 stages, local responses, transformer/math explanations, training/inference. Read reference content but request exact training/inference array changes for root to apply rather than edit the infrastructure-owned file.
- Root integrator: environmental factors/formulas and remaining shell/overview prose, shared source registry, ledger aggregation/current-text validation, source UI, integration tests, source/date conflict resolution, continuity docs and final build/browser QA.

Workers use isolated codex/\* worktrees, independently install dependencies, commit owned files and send hashes. Nobody edits another worktree. Document original versus corrected claims in docs only; app/data content should contain the corrected statement. Preserve function APIs and existing functionality unless a researched defect warrants a tested correction. No new datasets or measured scenario factors without compatible units/boundaries/licensing.

## Validation

Write meaningful regression tests for correctness changes. Root verifies no review coverage is counted for mismatched live text, all cited source IDs/locators exist, factual verdicts have evidence, and unresolved/illustrative/assumption records remain distinguishable. Coverage means an editorial review, not independent certification. Sweep old claims repo-wide after corrections, excluding historical docs, and assess metadata/image copies if affected. Run unit/data checks, typecheck, lint, formatting, build and production browser suite; report tested scope and remaining source/manual-review limitations.

## Completion

Completed December 4, 2026. All three worker commits integrated; 425 static field snapshots across four domains. Evidence inspection dates remain December 3. See ../qa/2026-12-04-factual-review.md for final checks and remaining limitations. Domain source scope and unresolved records remain authoritative; this is not blanket certification.
