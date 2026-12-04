# Data sources and provenance

The application never retrieves live infrastructure data. The catalog is curated and last checked during implementation on December 3, 2026. Public listings establish region/facility roles, not capacities or exact physical addresses. The source adapter carries this boundary into each location's inspector.

| Reference                                                                                                                            | Used for                                               | Classification and limitations                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) through [world-atlas](https://github.com/topojson/world-atlas) | Locally bundled 1:110m country geometry                | Public-domain cartography; approximate borders, not political claims. See src/data/geography/README.md for asset provenance. |
| [AWS regions and availability zones](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/)                             | Selected region names                                  | Verified public region listings. Approximate regional coordinates are illustrative, not facility coordinates.                |
| [Google Cloud locations](https://cloud.google.com/about/locations)                                                                   | Selected cloud region names                            | Verified public listing; no implied physical facility architecture or resource figures.                                      |
| [TSMC fabs](https://www.tsmc.com/english/aboutTSMC/TSMC_Fabs)                                                                        | Selected fabrication-city references                   | Public manufacturer listing; approximate city placement and unknown capacity.                                                |
| [ASML locations](https://www.asml.com/en/company/about-asml/locations)                                                               | Veldhoven equipment/R&D reference                      | Equipment company role is distinct from a semiconductor foundry or cloud region.                                             |
| [U.S. DOE data center efficiency](https://www.energy.gov/cmei/femp/energy-efficiency-data-centers)                                   | Background for representative engineering concepts     | Public technical reference; not an operational dataset or site measurement.                                                  |
| [NVIDIA DGX H100/H200 guide](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html)                            | Background for accelerator-server component categories | Public hardware documentation; conceptual diagrams do not reproduce vendor layouts or claim capacity.                        |
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762)                                                                        | Mathematical background for attention                  | Original transformer research; the exhibit simplifies a decoder-only model and uses no trained weights.                      |

Public pages are references only. Their prose, images and proprietary diagrams have not been bundled. Application-authored toy examples and physical diagrams are MIT-licensed. No imported submarine cable, water-stress or grid data is used; unavailable layers are omitted.

## Classifications

- **Verified public data:** a checkable public listing or reference; not a guarantee of current operational status.
- **Published estimate:** supported by a named publication; currently no capacity/footprint estimate is used.
- **Illustrative example:** authored diagram, rounded map position, toy numerical vector or representative route.
- **User-configured simulation:** computed from adjustable assumptions, not a measured footprint.
- **Unknown:** capacity, cooling, power and water for mapped operator locations, unless a future source substantiates a value.

Update verification dates only after actually checking the source. Keep exact facility coordinates and proprietary configurations out of approximate regional catalogs. New dataset ingestion must record licensing and scope before rendering.

## Claim-level implementation

The bundled source registry is `src/data/knowledge/sources.ts`; `claims.ts` records 42 geographic assertions across 14 locations. Presence claims have a named source locator, December 3 review date and 90-day review interval. Approximate marker positions are illustrative and not subject to factual facility-location certification. Operating values remain unknown. The inspector exposes these independently with expandable evidence details.

The shared term registry preserves all 26 original glossary definitions and adds NVIDIA, TSMC, ASML and cloud region. These are simplified authored explanations with conceptual primary references. A source being registered is not a completed independent review of every definition; explanation badges do not claim such certification. Source scope is visible in cards and inspector details.

Maintenance commands: `npm run data:check` validates registry structure and current review ages; `npm run data:links` reports HTTP availability to `test-results/source-links.json`. A confirmed 404/410 is a missing document. A 403, timeout or network failure requires manual review and does not establish that the underlying claim is false. No command changes review dates or promotes verification status. On this implementation pass: 20 URLs checked, 19 successful, TSMC 403, no 404/410.
