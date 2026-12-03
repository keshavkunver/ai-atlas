# Architecture

## Application boundary

The only route is a prerendered Next.js App Router page. The interactive shell is a client component. Hash locations encode mode and semantic level; malformed hashes fall back to the world and incompatible world/model combinations normalize. This keeps public hosting simple and navigation shareable without server APIs.

Zustand owns the explanation preference, mode, level, selected inspection, panel visibility, onboarding and a bounded semantic back stack. The history preserves the inspected source when moving deeper. Optional preferences use localStorage defensively; storage failures do not block exploration. Per-feature controls remain local and reset when a module unmounts; this is a deliberate limitation, not durable session persistence.

## Feature contract

Every feature receives `FeatureProps`: `technical`, `onInspect(Inspection)`, and `onNavigate(Level)`. Geography reports city/region references; the physical views read the typed ecosystem graph; laboratory/journey/impact create clearly classified educational inspection objects. The shell renders one consistent source and methodology panel. The laboratory also accepts `initialTab`; the shell keys it by level.

The main modules are dynamically imported and wrapped in a view-level React error boundary. Their numerical logic is pure and separately testable. There is no global animation loop. Journey timers clean up on state changes/unmount and pause when the page becomes hidden. CSS respects reduced-motion settings. The map bundles geometry and has an accessible location directory.

## Entity graph and semantic zoom

`Entity` extends `Inspection` with a level, kind, drawing coordinates and flow accent. `Relationship` is directed: for example `racks --powered by--> pdu --powered by--> substation`. Referential-integrity tests reject dangling edges and duplicate identifiers. Educational graph coordinates describe diagram layout, not geographic measurements.

The public geography catalog has a separate `MapLocation` type and provenance adapter. Global search combines educational concepts and public locations without importing the geographic geometry. Actual world projection and clustering run only in the world feature.

Semantic levels 1–5 render geography/physical diagrams; 6–7 render the transformer and math lab. The lower rail provides direct jumps; the toolbar and back stack provide context. Geographical pan/zoom changes map framing only.

## Source metadata

`Source` supports source name/URL, publication and verification dates, scope, unit, classification, methodology, limitations and license. Dates are optional and are not invented. `Inspection` distinguishes verified public listings from illustrative architectures and user-configured scenarios. No application label claims live data.

## Extensibility

Add a source-validated location to the geography catalog or a new educational entity and valid relationships to the graph. New features should implement the shared contract and keep deterministic calculations in `src/lib`. A future evaluation lab can use the same module boundary and provenance types; it should not present toy metrics as production benchmark scores.
