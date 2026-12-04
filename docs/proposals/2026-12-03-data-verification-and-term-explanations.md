# Data verification and contextual explanations

AI Atlas should attach evidence to individual factual claims and explain unfamiliar names/terms where visitors encounter them. The existing glossary, typed source metadata and inspector can support this without adding a model API, database or separate encyclopedia interface.

This proposal was approved and implemented. The following assessment/design records the intended scope; current checks, defect closure and remaining release work are in [knowledge verification](../qa/2026-12-03-knowledge-verification.md).

## Findings from the current source audit

Reviewed December 3, 2026. The scope below is public listing/geographic association, not comprehensive independent verification of operations. Primary company documentation is authoritative for what the company lists, not proof of undisclosed equipment, AI workloads or consumption.

| Current app entries                                                                      | Evidence checked                                                                                                                                                        | Supported scope                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AWS Northern Virginia, Oregon, Frankfurt, Singapore, Tokyo, Sydney, São Paulo, Cape Town | [AWS Regions documentation](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), Available AWS Regions table                             | All eight listed region names; corresponding codes us-east-1, us-west-2, eu-central-1, ap-southeast-1, ap-northeast-1, ap-southeast-2, sa-east-1, af-south-1.                          |
| Google Iowa, Belgium, Mumbai                                                             | [Compute Engine regions and zones](https://docs.cloud.google.com/compute/docs/regions-zones), location table                                                            | Council Bluffs/us-central1, St. Ghislain/europe-west1 and Mumbai/asia-south1 associations. This technical table is more precise evidence than the current generic marketing-page link. |
| TSMC Hsinchu and Tainan                                                                  | [TSMC Fabs](https://www.tsmc.com/english/aboutTSMC/TSMC_Fabs), named fab sections                                                                                       | Fab listings in both cities. No specific AI accelerator production line or output is inferred.                                                                                         |
| ASML Veldhoven                                                                           | [ASML locations](https://www.asml.com/en/company/about-asml/locations) and [Veldhoven site description](https://www.asml.com/en/company/about-asml/locations/veldhoven) | Headquarters association and R&D/manufacturing role. Equipment manufacturing is distinct from operating a semiconductor foundry.                                                       |
| NVIDIA's role, for a proposed company explainer                                          | [NVIDIA fiscal 2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm), Our Businesses and Manufacturing sections         | NVIDIA develops computing hardware/software and uses a fabless/contract manufacturing strategy. Avoid implying it fabricates all its chips itself.                                     |

All 14 mapped geographic associations have public support at the stated scope. Their rounded coordinates remain illustrative. Facility capacity, power, cooling, water and actual request location remain unknown. The 14 points are a curated selection, not global totals, coverage estimates or a density sample.

### Gaps identified before implementation

- `inspectLocation()` attaches the same hardcoded verification date and broad badge to every listing. Source metadata does not currently identify the exact assertion or supporting table row.
- `MapLocation` holds one source URL; it cannot distinguish evidence for region name, equipment role and approximate positioning.
- The world tests verify identifiers, URL syntax, coordinate bounds and behavior. They do not verify whether source text supports the claim.
- Most glossary and model explanations are authored summaries without direct claim-level references. Their correctness should be reviewed independently of the illustrative visual representation.
- The impact presets are intentionally arbitrary scenarios. Their request energy, PUE, water and carbon factors cannot be called factual measurements just because the formulas are correct.
- No complete audit of every educational sentence, numerical assumption or external link was performed here. The map presence audit is a useful first slice, not blanket certification.

## Claim-level verification proposal

Keep sources and claims separate. A source is a document; a claim is a statement it may or may not support. Classification and review status should also remain separate: a published estimate can be accurately cited and still be an estimate.

A proposed `Claim` record would include:

| Field                              | Purpose                                                                                                              |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Stable ID and subject/entity ID    | Identify the assertion across map, inspector and glossary.                                                           |
| Statement or typed value plus unit | Record what is actually being asserted.                                                                              |
| Classification                     | Official listing, reported observation, published estimate, illustrative example, user assumption or derived result. |
| Verification status                | Supported, partially supported, unreviewed, conflicting or stale.                                                    |
| Evidence references                | Source ID plus table row, section or page locator; short permitted excerpt where useful.                             |
| Boundary and scope                 | Geography, measurement period, hardware/model/workload and accounting boundary as relevant.                          |
| Reviewed date and review interval  | Distinguish source retrieval, publication and human/content review. Unknown publication dates stay unknown.          |
| Limitations and derivation         | Explain approximation or identify formula/input claim IDs for calculated outputs.                                    |

For Northern Virginia, the region-name claim can be supported by AWS's `us-east-1` table row; the map position is separately classified illustrative; power/water remain unknown. A single verified badge must not imply every field has been checked.

Suggested inspector presentation:

```text
US East · N. Virginia
Cloud region

Region listing       Supported by AWS documentation
Map marker           Approximate regional reference
Capacity / water     Unknown
Reviewed             December 3, 2026

View evidence and limitations
```

### Verification workflow

1. Inventory claims in geography, physical diagrams, hardware, transformer explanations, glossary and simulator presets. Assign IDs and separate observations from assumptions.
2. Prefer official technical documentation/manufacturer filings for company roles and hardware; original papers for algorithms; public statistical/research sources for environmental estimates. Avoid using a corporate homepage as evidence for unrelated technical details.
3. Record the exact locator and validate that the source supports the narrow assertion. Use a second independent source for disputed or high-impact claims when available.
4. Review definitions and units. A cloud region is not one building; a company is not a chip; an annual fleet average is not one facility or request.
5. Add deterministic CI checks for missing evidence, invalid units, impossible coordinates, future review dates, dangling source references and unsupported classification changes. Add a periodic link/review-age report. Link availability cannot establish factual correctness.
6. Treat source-page changes and stale dates as review triggers. Never auto-update the reviewed date or promote a claim to supported merely because scraping succeeded.
7. Keep all runtime content bundled and reviewed. Source gathering can happen during maintenance; users should not need a live scraping service or model call to open an explanation.

Initial review policy proposal: geography/company presence before release and at least quarterly; published estimates on every update to their source period/methodology; stable mathematical definitions when edited. Review cadence is a maintenance proposal, not a scheduled automation created by this assessment.

## Environmental data needs special treatment

The existing formulas can be tested exactly. The input factors need a separate evidence review with compatible boundaries. A published case study should specify model, workload/token sizes, hardware, utilization, IT versus facility energy, geography, reporting period and method before becoming a selectable sourced preset.

For methodology references, [Lawrence Berkeley National Laboratory's data-center work](https://eta.lbl.gov/data-centers) and its [2024 report record](https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report) provide relevant research; check for newer reports before adopting a figure. The [IEA Energy and AI report](https://www.iea.org/reports/energy-and-ai) and subsequent [Key Questions report](https://www.iea.org/reports/key-questions-on-energy-and-ai) are potential macro-scale references. Their national/global data must not be converted into a universal per-prompt footprint.

Those environmental references are candidates for a subsequent numeric evidence audit; no numerical values from them are adopted here. Some document access was limited in this research pass. Retain explicit scenario labels and unknowns rather than fill gaps with an unsupported average. Keep operational/embodied, consumption/withdrawal and direct/upstream boundaries visible.

## Mini explanation integration proposal

### Recommended approach

Promote the existing glossary into one shared term registry and add company entries. Reuse it for inline explanation triggers, glossary cards, global search and the inspector. This avoids duplicate definitions that drift apart.

Alternatives considered:

- Glossary-only links are simple but make visitors leave their current task to understand one word.
- Hover-only tooltips are compact but insufficient for touch and are unsuitable when the content contains source or navigation links.
- A small click/tap/keyboard popover with optional inspector detail preserves context and supports the required interactions. This is the recommended approach.

Suggested record: `id`, canonical term, aliases, kind (company/facility/hardware/model concept/metric), short definition, beginner detail, technical detail, why it matters, misconception, related term IDs, relevant semantic level and claim/source IDs.

Use a reusable explicit `TermDefinition` trigger in authored prose. Do not run global string replacement over rendered HTML. Avoid triggers nested inside buttons, links, inputs or interactive SVG hotspots; an adjacent information control can serve those locations.

### What the visitor would see

```text
... requests reach a data center [definition] ...

┌ Data center · Facility ────────────────┐
│ A facility that houses computers,     │
│ networking, power and cooling systems.│
│                                      │
│ Why it matters: AI computation needs  │
│ physical equipment and support.       │
│ Source   More detail   Explore inside │
└──────────────────────────────────────┘
```

The initial explanation should be one or two plain-language sentences, around 20–35 words. Keep deeper technical material optional. The source link and related level use the same reviewed data as the inspector.

### Initial editorial examples

These editorial examples record the proposal. The implemented shared term registry is now the source of truth for rendered definitions.

| Term and kind            | Short explanation                                                                                                                  | Important distinction                                                                                                                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NVIDIA — company         | A company that designs GPUs and accelerated-computing hardware and software used for tasks including AI.                           | A company is not a processor; its chip fabrication relies on manufacturing partners. Source: NVIDIA Form 10-K above.                                                                             |
| Data center — facility   | A facility that houses computers, networking, power and cooling systems.                                                           | It supports many kinds of computing, not only AI. Engineering reference: [U.S. DOE data-center guidance](https://www.energy.gov/cmei/femp/energy-efficiency-data-centers).                       |
| GPU — hardware           | A processor that can carry out many calculations in parallel, making it useful for parts of AI training and inference.             | GPU describes a processor category; NVIDIA is one supplier. Reference: [NVIDIA accelerator-server component guide](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html). |
| Cloud region — geography | A provider-defined geographic area where cloud services run across one or more service zones, according to that provider's design. | A regional marker does not identify one facility or a specific request route. Use provider-specific definitions when giving zone counts.                                                         |
| TSMC — company           | A semiconductor foundry that manufactures chips for other companies.                                                               | Chip manufacturing is different from designing a model or operating a cloud service. Reference: [TSMC company overview](https://www.tsmc.com/english/aboutTSMC).                                 |
| ASML — company           | A company that supplies lithography equipment used in chip manufacturing.                                                          | It supplies manufacturing tools rather than serving as the foundry making a customer's chip. Reference: [ASML company overview](https://www.asml.com/en/company/about-asml).                     |

Add token, inference, PUE and WUE to complete the first ten terms. Explain acronyms on their first meaningful occurrence. Later expand to AWS, Google Cloud, Azure, AMD, transformer, HBM and KV cache as their specific contexts require. Do not add rankings, market shares or vendor capacity numbers to otherwise stable definitions without a separate sourced claim.

### Interaction and accessibility contract

- A focusable, named button opens the explanation with Enter, Space or tap. Hover can optionally preview it but must not be the sole access method.
- Use an accessible popover/dialog pattern appropriate to interactive contents; do not place actionable links inside a plain `role="tooltip"`.
- Escape and a close control dismiss it and return focus to the trigger. Opening it must not alter the route, selected object or playback step.
- Keep one explanation open at a time, ensure screen-edge positioning and avoid obscuring important mobile controls. A small sheet is acceptable on narrow screens.
- Beginner mode shows the short explanation first. Technical mode can expose the technical layer, but both retain the plain-language definition.
- The optional **Explore inside** action changes semantic level only when selected. The optional **More detail** action opens the existing inspector deliberately.
- Avoid visual noise: annotate the first relevant occurrence in a passage, rather than every repeated acronym. If triggers are hidden in an expert preference, keep glossary/search access available.

## Suggested implementation order

1. Fix the already confirmed navigation/focus defects before reusing those patterns for explanations.
2. Introduce claim/source IDs and explicit coordinate precision for the 14 map entries; add narrow evidence locators and provider region IDs. Keep application behavior otherwise stable.
3. Migrate the existing glossary into the shared registry and add the initial company entries with reviewed references.
4. Build the accessible explanation component and integrate first in inspector prose, journey explanations and simulator labels. Keep interactive SVG controls separate.
5. Add evidence and interaction regression tests, then expand to other contexts after checking readability.

Acceptance tests should cover sourced-versus-illustrative display, missing/invalid evidence references, review dates, alias lookup, single-source definitions, keyboard/touch open-close and focus restoration, viewport clipping, unchanged exploration/playback state, and no nested interactive controls. Published benchmark presets need independent source/boundary tests before their classification changes.

No new external service is required. Existing production QA, cross-browser and accessibility gates still apply. A larger dataset or a more impressive statistic is not a substitute for evidence that supports the exact displayed statement.
