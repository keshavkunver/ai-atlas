# AI Atlas — shared development instructions

Read this file, PROGRESS.md, and docs/ai/CURRENT_PLAN.md before changes. Workspace rules in ../AGENTS.md apply when available. CLAUDE.md imports this file; keep one source of truth.

## Product and constraints

An educational, local-first AI infrastructure explorer. No authentication, paid services, keys, database, real model calls, or fabricated operational statistics. Never publish or deploy without explicit user authorization. All synthetic diagrams and scenarios must be labeled. Cloud-region coordinates are approximate region/city references, never exact facility locations.

## Architecture

Next.js App Router, React, strict TypeScript. The application shell owns navigation, explanation mode, shared inspector, and semantic level. Feature modules expose default components consuming FeatureProps from src/types/atlas.ts. Pure numerical logic lives in src/lib; content and provenance are separate from rendering. Sources, field-level claims and shared term definitions live in src/data/knowledge; the glossary must reuse that registry. TermText is only for plain authored prose, never inside buttons, links, form labels or interactive SVGs. Bundled SVG geography and interactive architecture diagrams provide an offline, accessible fallback without WebGL. Keep browser-only code in client components.

## Conventions

Use descriptive names, typed public interfaces, functional React components, semantic HTML, accessible labels, visible focus and reduced-motion support. CSS tokens in src/app/globals.css. Dark scientific canvas; blue information, amber power, cyan cooling, purple compute, green renewables. No dead controls or unfinished active navigation.

## Development

Node 22.12+ (or 24 LTS); npm install; npm run dev (port 3005). Do not change pinned ports. npm test, npm run typecheck, npm run lint, npm run build; npm run test:e2e for browser flows. Run npm run data:check when editing content/evidence; npm run data:links is an explicit network check that reports blocked sources separately. Editorial field reviews live in src/data/reviews/: preserve literal reviewedText snapshots, evidence locators and explicit verdicts. Re-research changed assertions rather than regenerating snapshots from live content. Never advance a review date automatically or infer factual support from HTTP availability. Tests must cover formulas, invalid inputs, graph relationships and navigation. Never share node_modules between worktrees.

## Collaboration

Use independent `codex/*` or `claude/*` branches/worktrees for simultaneous tasks. Preserve other's changes. Primary agent integrates commits. Update PROGRESS.md and docs/ai/CURRENT_PLAN.md after material work; record architecture rationale in docs/engineering-decisions.md. Do not claim tests ran without evidence. Do not put credentials in docs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
