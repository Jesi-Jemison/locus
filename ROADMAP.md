# Locus roadmap

**Current baseline:** public static site at locus.jesicat.online. The 4 December review documented a production deployment and checked map, locality search, themes and Census profiles. Preserve [project plan](docs/PROJECT_PLAN.md), [scope](docs/PROJECT_SCOPE.md), [architecture](docs/ARCHITECTURE.md), [decisions](docs/DECISIONS.md) and [asset inventory](docs/ASSET_INVENTORY.md).

| Milestone | Priority / status | Deliverables and acceptance evidence |
| --- | --- | --- |
| 1. Close release readiness | P0 · in progress | Mobile profile overflow fixed and preview-verified at 390px; PR #5 corrected the stale public label and production now reads “Public atlas”; NSW and Australia workbook downloads verified including manifest digest. Still inspect other narrow widths, accessibility and load performance; complete upload privacy/network and session-cleanup checks. |
| 2. Data and deployment verification | P0 · partly verified | Controlled merge-to-production path verified; PR #4's shared Places migration/import and RLS/grant checks are recorded in its PR. Production workbook download sizes and digest passed on 14 Dec. Source redistribution evidence remains open. Jesicat Platform database access was confirmed through its Supabase dashboard; the connected Supabase tool is authenticated to a different account/project. Rollback/monitoring are documented in [the operations runbook](docs/OPERATIONS.md) and the production rehearsal passed on 14 Dec between adjacent documentation-only deployments. |
| 3. Area comparison | P1 · merged and production smoke-verified (PR #6) | Production supports 2–4 same-type SAL/SA4 comparisons using 2021 measures, source/vintage, denominators and caveats; charts and full table passed manual checks. CSV action is wired; the downloaded file was not captured for independent content inspection. |
| 4. Ecosystem integrations | P2 · gated | Use Locus as reference geography for other apps only through a documented, versioned interface. Do not duplicate Census datasets or expose user-uploaded business lists. |
| 5. Maintenance | P2 · planned | Keep geography vintage, attribution, asset licences, privacy notices and performance limits current. |

**Immediate next action:** close source/licence evidence before beta. Retain upload privacy, accessibility/responsive, performance and comparison-CSV checks for the later handover review. Close remaining source/licence evidence before beta.

## Shared places catalogue

1. Sydney pilot complete in the shared database. The versioned snapshot contains two CC0 Wikidata places with canonical IDs and source evidence.
2. Next, prepare a bounded Greater Sydney Overture extract. Check the release field licences, notices, exact filter counts, conflicts and Supabase usage before importing. Assess NSW heritage and government layers separately.
3. Publish reviewed regional snapshots and verify each consuming app's reference handling. Assess a scoped query service if snapshots are insufficient.
4. Evaluate licensed regional PMTiles and MapLibre using existing hosting or the future home server. Verify egress and attribution before enablement.

See the [catalogue runbook](docs/PLACES.md). Additional recurring API budget is AUD $0.
