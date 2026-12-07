# Locus roadmap

**Current baseline:** public static site at locus.jesicat.online. The 4 December review documented a production deployment and checked map, locality search, themes and Census profiles. Preserve [project plan](docs/PROJECT_PLAN.md), [scope](docs/PROJECT_SCOPE.md), [architecture](docs/ARCHITECTURE.md), [decisions](docs/DECISIONS.md) and [asset inventory](docs/ASSET_INVENTORY.md).

| Milestone | Priority / status | Deliverables and acceptance evidence |
| --- | --- | --- |
| 1. Close release readiness | P0 · partly verified | Fix the known horizontal overflow at 390px profile view; inspect other narrow widths, keyboard navigation, contrast, labels and load performance. Verify browser-session handling for uploaded business lists and workbook downloads. |
| 2. Data and deployment verification | P0 · open | Reconcile data/software sources and licences, workbook digest and reconstructed files. Verify GitHub-to-Vercel deployment trigger and rollback; a deployment record alone is insufficient evidence. |
| 3. Area comparison | P1 · proposed next augmentation | Compare two to four localities/SA4s using comparable Census 2021 measures, source vintage, denominators and caveats. Include graph, table and CSV export; label partial distributions and prevent misleading percentages. |
| 4. Ecosystem integrations | P2 · gated | Use Locus as reference geography for other apps only through a documented, versioned interface. Do not duplicate Census datasets or expose user-uploaded business lists. |
| 5. Maintenance | P2 · planned | Keep geography vintage, attribution, asset licences, privacy notices and performance limits current. |

**Immediate next action:** close the mobile overflow and data/download/privacy checks before adding comparison features. Production domain and reviewed screens are evidenced in the existing 4 December notes; remaining properties require fresh verification.
