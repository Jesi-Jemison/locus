# Locus roadmap

**Current baseline:** public static site at locus.jesicat.online. The 4 December review documented a production deployment and checked map, locality search, themes and Census profiles. Preserve [project plan](docs/PROJECT_PLAN.md), [scope](docs/PROJECT_SCOPE.md), [architecture](docs/ARCHITECTURE.md), [decisions](docs/DECISIONS.md) and [asset inventory](docs/ASSET_INVENTORY.md).

| Milestone | Priority / status | Deliverables and acceptance evidence |
| --- | --- | --- |
| 1. Close release readiness | P0 · in progress | Mobile profile overflow fixed and preview-verified at 390px; PR #5 corrected the stale public label and production now reads “Public atlas”; NSW and Australia workbook downloads verified including manifest digest. Still inspect other narrow widths, accessibility and load performance; complete upload privacy/network and session-cleanup checks. |
| 2. Data and deployment verification | P0 · partly verified | Controlled merge-to-production path verified; PR #4's shared Places migration/import and RLS/grant checks are recorded in its PR. Production workbook download sizes and digest passed on 14 Dec. Source redistribution evidence, Places database access reconciliation, and rollback/monitoring notes remain open. |
| 3. Area comparison | P1 · implementation in PR #6; Vercel preview READY | Preview supports 2–4 same-type SAL/SA4 areas, comparable 2021 measures, source/vintage, denominators, caveats, graphs, table and CSV action. Manual locality/SA4 flows passed; downloaded CSV file inspection and production verification remain. |
| 4. Ecosystem integrations | P2 · gated | Use Locus as reference geography for other apps only through a documented, versioned interface. Do not duplicate Census datasets or expose user-uploaded business lists. |
| 5. Maintenance | P2 · planned | Keep geography vintage, attribution, asset licences, privacy notices and performance limits current. |

**Immediate next action:** review PR #6, verify CSV file contents, and merge only after review; then confirm comparison in production. Continue upload privacy, accessibility/performance, source/licence and rollback/monitoring gates independently. Reconcile access to the shared Places database.

## Shared places catalogue

1. Sydney pilot complete in the shared database. The versioned snapshot contains two CC0 Wikidata places with canonical IDs and source evidence.
2. Next, prepare a bounded Greater Sydney Overture extract. Check the release field licences, notices, exact filter counts, conflicts and Supabase usage before importing. Assess NSW heritage and government layers separately.
3. Publish reviewed regional snapshots and verify each consuming app's reference handling. Assess a scoped query service if snapshots are insufficient.
4. Evaluate licensed regional PMTiles and MapLibre using existing hosting or the future home server. Verify egress and attribution before enablement.

See the [catalogue runbook](docs/PLACES.md). Additional recurring API budget is AUD $0.
