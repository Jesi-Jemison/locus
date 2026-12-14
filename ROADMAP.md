# Locus roadmap

**Current baseline:** public static site at locus.jesicat.online. The 4 December review documented a production deployment and checked map, locality search, themes and Census profiles. Preserve [project plan](docs/PROJECT_PLAN.md), [scope](docs/PROJECT_SCOPE.md), [architecture](docs/ARCHITECTURE.md), [decisions](docs/DECISIONS.md) and [asset inventory](docs/ASSET_INVENTORY.md).

| Milestone | Priority / status | Deliverables and acceptance evidence |
| --- | --- | --- |
| 1. Close release readiness | P0 · in progress | Mobile profile overflow fixed and verified at 390px; NSW and Australia workbook downloads verified in preview, including the Australia manifest SHA-256. Still inspect other narrow widths, accessibility and load performance; complete an upload network trace. |
| 2. Data and deployment verification | P0 · partly verified | A controlled merge to `main` triggered a READY production deployment on `locus.jesicat.online` at `50711540976ac671027aa8445153bd2217513858`; workbook download checks passed on preview. Source and redistribution evidence, production download retest, and rollback/monitoring notes remain open. |
| 3. Area comparison | P1 · proposed next augmentation | Compare two to four localities/SA4s using comparable Census 2021 measures, source vintage, denominators and caveats. Include graph, table and CSV export; label partial distributions and prevent misleading percentages. |
| 4. Ecosystem integrations | P2 · gated | Use Locus as reference geography for other apps only through a documented, versioned interface. Do not duplicate Census datasets or expose user-uploaded business lists. |
| 5. Maintenance | P2 · planned | Keep geography vintage, attribution, asset licences, privacy notices and performance limits current. |

**Immediate next action:** finish the upload privacy trace, accessibility/performance review, production download retest, and source/licence gates. Then document rollback and monitoring before starting area comparison.

## Shared places catalogue

1. Sydney pilot complete in the shared database. The versioned snapshot contains two CC0 Wikidata places with canonical IDs and source evidence.
2. Next, prepare a bounded Greater Sydney Overture extract. Check the release field licences, notices, exact filter counts, conflicts and Supabase usage before importing. Assess NSW heritage and government layers separately.
3. Publish reviewed regional snapshots and verify each consuming app's reference handling. Assess a scoped query service if snapshots are insufficient.
4. Evaluate licensed regional PMTiles and MapLibre using existing hosting or the future home server. Verify egress and attribution before enablement.

See the [catalogue runbook](docs/PLACES.md). Additional recurring API budget is AUD $0.
