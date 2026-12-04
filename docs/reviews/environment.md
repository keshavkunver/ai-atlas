# Environmental accounting review — December 3, 2026

Reviewed the simulator's arithmetic, input assumptions and reporting boundaries against DOE/FEMP's 2024 design guide (sections 8.1 and 8.3), The Green Grid's original WUE white paper (equations 1–4), and EPA's eGRID usage guide (steps 1 and 3). URLs, locators and 14 frozen field/preset snapshots are in `src/data/reviews/environment.ts`.

The arithmetic already applied facility overhead once. Corrected the output label from operational emissions to electricity-related emissions: onsite fuels and other operational sources are not modeled. Qualified PUE as a matching-period energy ratio applied here to an assumed electricity-only scenario. Clarified that the simulator's chosen cooling consumption intensity is not automatically interchangeable with published site/source WUE, which may use different water accounting boundaries. Average grid factors cannot establish the marginal effect of an individual request.

All three preset input sets remain illustrative assumptions; no published company averages or per-request measurements were imported. Token counts do not automatically modify the independent energy assumption. Annual totals assume constant demand and intensity. Source access establishes support for definitions and accounting boundaries, not validation of a provider footprint.

Source content was inspected through primary web documents. A USGS terminology page could not be reliably retrieved during this review and is not treated as supporting reviewed evidence. No source documents were bundled.
