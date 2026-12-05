# AI Atlas

An interactive guide to what happens behind an AI prompt, from data centers and chips to the math that produces the next token.

![AI Atlas world explorer](docs/screenshots/world-desktop.png)

## Why I built it

AI is easy to experience through a chat box. The rest of the system is harder to see. A response depends on model weights and matrix operations, but also on servers, networking, electricity, cooling and a supply chain that spans countries.

I built AI Atlas to connect those pieces in one place. The goal is to make it possible to start with a simple question, follow your curiosity, and gradually get into the technical details. You can move from a world map into a representative data center, inspect an accelerator, then work through the calculations behind attention and token selection.

It is also a way to explore how software can explain a complicated subject. The interface combines diagrams, small experiments and short explanations so you can change something and see what happens.

## Take a look around

- **Explore the physical system.** Browse public cloud regions and company locations, then move through seven levels: planet, region, data center, cluster, accelerator, transformer and mathematics.
- **Follow a prompt.** Step through a representative text-generation request, from sending the input to streaming a response. The playback uses local educational examples.
- **Try the math.** Edit matrices, inspect causal attention, compare toy embeddings and experiment with temperature, top-k and top-p sampling.
- **Change the assumptions.** Adjust demand, request energy and environmental factors to see how resource estimates change. Inputs and accounting boundaries are visible.
- **Look up unfamiliar terms.** Open short explanations of NVIDIA, data centers, tokens, KV caches and other concepts without leaving the current view.

There is no account to create or API key to supply. The app runs locally without a model service, and its geography and educational data are bundled.

![Representative data-center view](docs/screenshots/data-center.png)

![Prompt journey playback](docs/screenshots/prompt-journey.png)

## What I focused on

**Keeping the different scales connected.** Moving from a map to a chip should change what you can understand. Each level has its own representation, with shared search, inspection and navigation. Deep links and browser history preserve your place.

**Making the calculations inspectable.** Matrix multiplication, attention, sampling, memory estimates and resource accounting live in pure TypeScript functions, separate from the interface. Small examples let you inspect the inputs and follow the result.

**Being clear about what the app knows.** A public region listing does not reveal a facility's capacity, water use or the route taken by a real request. The app distinguishes sourced statements, approximate map positions, illustrative diagrams and user-selected assumptions. Field-level review records retain the exact wording and source sections that were checked; tests flag reviewed wording when it changes.

**Making exploration accessible.** The interface includes keyboard navigation, focus restoration, reduced-motion support, beginner and technical explanations, and responsive layouts. Browser tests cover four viewport sizes. Manual screen-reader and broader device testing remain part of the release work.

## Built with

Next.js App Router, React, TypeScript and Zustand. Maps use d3-geo, topojson-client and bundled Natural Earth cartography. Diagrams use SVG, with CSS custom properties for styling. Vitest covers application logic and calculations; Playwright covers browser interactions.

There is no backend API, database or external model dependency. Feature views load on demand, and only the active visualization mounts.

```text
src/
  components/       Shared shell, inspector and explanations
  features/         World, physical system, journey, model lab and resources
  data/             Entities, geography, definitions, sources and review records
  lib/              Calculations, navigation and journey logic
  types/            Shared contracts
```

More detail: [architecture](docs/architecture.md) · [engineering decisions](docs/engineering-decisions.md) · [simulation methodology](docs/simulation-methodology.md)

## Run locally

Use Node.js **22.12+** or **24 LTS**, and npm.

```bash
git clone https://github.com/keshavkunver/ai-atlas.git
cd ai-atlas
npm ci
npm run dev
```

Open [localhost:3005](http://localhost:3005). No environment variables are required. Optional author and repository-link settings are documented in [.env.example](.env.example).

To run a production build locally:

```bash
npm run build
npm start
```

A live app deployment is separate from this source repository.

## Check the work

```bash
npm test                  # Calculations, state, navigation and reviewed content
npm run data:check        # Evidence integrity, review snapshots and freshness
npm run typecheck
npm run lint
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e          # Browser interactions and responsive layouts
```

After building, use `ATLAS_PRODUCTION_TESTS=1 npm run test:e2e` to test a production server. Playwright uses port 3005 and can reuse an existing server; check that it belongs to this project before running the tests. CI requires its own test server.

The completed factual-review integration passed 79 unit tests, 32 data checks and 17 production browser scenarios. See the [verification report](docs/qa/2026-12-04-factual-review.md) for the tested scope and remaining release work. GitHub Actions runs integrity and build checks; scheduled and manual runs also check source links. `npm run data:links` runs that optional network check locally. A working link does not establish that a claim is true.

## Sources and limits

This is an educational model of the ecosystem. Map positions are approximate city or region references. Hardware layouts, scheduling examples, embeddings and model responses are illustrative. The tokenizer is a teaching example, and the app does not train or call a language model.

Resource estimates depend on the factors you choose. They cover assumed electricity use, cooling-water consumption and electricity-related water and emissions. They do not establish a provider's per-request footprint or a full lifecycle assessment. Changing token counts alone does not change the independently supplied energy-per-request factor.

The editorial review covers 425 fields across terminology, infrastructure, model behavior and environmental accounting. It was assisted by agents and is not independent expert certification. Unknown operational values and unresolved claims remain labeled. See [sources](docs/data-sources.md), [review scope](docs/reviews/FACT_CHECK_PLAN.md) and the in-app evidence disclosures.

## Development notes

Codex and Claude Code both contributed to development. [AGENTS.md](AGENTS.md) is the shared source of project instructions; [PROGRESS.md](PROGRESS.md) and the [current plan](docs/ai/CURRENT_PLAN.md) record completed work, validation and next steps.

## License

[MIT](LICENSE) for application code and authored content. Natural Earth cartography is public domain; see [geography attribution](src/data/geography/README.md). Reference documents are linked rather than bundled. This project is not affiliated with the providers it describes.
