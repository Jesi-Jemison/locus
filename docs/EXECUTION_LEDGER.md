# Locus execution ledger

**Updated:** 14 December 2026, 15:08 Australia/Sydney  
**Current phase:** Phase 1 partly complete; Phase 2 comparison implementation in PR #6  
**Production source:** `e800ac5f00b696ac0e56e022442ff7222eedb994` (READY)

## Verified repository and deployment state

- Repository [Jesi-Jemison/locus](https://github.com/Jesi-Jemison/locus) is public, default branch `main`.
- No open PRs were present at the start of this run. Branches included `main`, two merged/stale feature branches, and the prior Places branch.
- PR #4 is merged: shared Places catalogue, bounded importer, two-record Sydney snapshot. Its description reports migration/import/RLS/grant and fixture checks passed on the Jesicat Platform.
- PR #5 is merged at `acfaef649288c6406c703aafe1719114482c0bfd`; live production page reads “Public atlas”. Latest production deployment is READY at `e800ac5f00b696ac0e56e022442ff7222eedb994`.
- Production workbook downloads passed on 14 Dec: NSW 11,251,365 bytes; Australia 27,024,583 bytes, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597` matches manifest.
- Production map displayed 15,358 localities; Census profile index loaded 15,352 SAL records and 107 SA4 records, and the default ABS Census 2021 profile loaded.
- A synthetic valid CSV appeared as one pending Business Lists record. No real user data was used.

## Phase 1 status — not complete

Completed: state/deployment recheck, PR #5 public-label correction and live verification, prior production workbook checks, production map and demographic-profile smoke checks, synthetic CSV UI test, roadmap/status reconciliation.

Still blocked or outstanding:

1. The browser interface available in this session does not expose a network/resource trace or the browser DevTools network panel. CSV upload privacy, request behavior and tab/session cleanup therefore remain unverified. Do not treat source inspection or the visible “not uploaded” copy as proof.
2. Only 390 px responsive profile-table behavior was previously preview-verified. This run's browser API did not expose viewport resize, so other widths and keyboard/screen-reader/contrast checks remain open.
3. No repeatable performance measurement was available through the current browser interface.
4. Source and redistribution gates remain in `docs/ASSET_INVENTORY.md`: AEC derivative notice and acceptance evidence; Mosaic/Helix terms and vintage; ABS DataPack product terms; exact NSW layer terms; workbook source sheets; bundled vendor notices.
5. Supabase connection exposes Quiver (`rvflotbyhkxymmvyhpgo`) but not the shared Jesicat Platform project cited by PR #4. Do not use Quiver; current Platform access is unverified.
6. Rollback/monitoring procedure still needs to be written and exercised.

## Phase 2 status — comparison slice in PR #6

- PR [#6](https://github.com/Jesi-Jemison/locus/pull/6), branch `feature/area-comparison`, adds an integrated Census profile-page comparison for 2–4 SAL localities or SA4s.
- Uses same-geography and Census 2021 measures; shows source/vintage, per-area denominator/universe, perturbation, partial-distribution and multiple-response notes, graphs, full accessible table, and long-form CSV with provenance.
- Latest Vercel preview for head `609b3febe89328f6e7888f52896c32e75e42a4d0` is READY: `https://locus-87ypocikr-jesicat.vercel.app`. GitHub Vercel status is success.
- Manual preview verification: Newtown (NSW) vs Parramatta (NSW) rendered 11 age categories; weekly household income rendered 19 categories; Sydney - City and Inner South vs Sydney - Inner West rendered successfully; four SA4s (adding North Sydney and Hornsby and Northern Beaches) rendered; Australian citizenship marked as a partial distribution and did not invent omitted groups. Clear selection resets the table and status. The CSV control was enabled and clicked, but the browser interface did not expose the downloaded file for byte/content inspection.
- Feature remains unmerged and not production-tested. No formal test/build harness was found in the repository tree. The accessible-table and chart content was checked through the preview DOM; a dedicated keyboard/screen-reader audit remains outstanding.
- The existing data/profile selector, maps, downloads, five themes and relative static paths are preserved. Area comparison has its own selector on the existing profiles page; it does not yet highlight comparison areas on the national map.

## Scope and release blockers

- End-user authentication is separate new scope; Places catalogue is not login. No approved identity provider or account isolation plan verified.
- Area comparison is implemented in PR #6; the future demolisher/developer/civil-contractor directory remains unstarted and must be source-labelled, rights-checked, dated and described as incomplete where coverage is partial.
- The requested T+4/T+6/T+8/T+12 automation runs are not active; automation lookup found no Locus task IDs.
- Locus is not V1 beta-ready. Do not infer release readiness from a READY preview or production deployment.

## Next steps

1. Review and resolve PR #6 code/interaction findings, including CSV file content and accessibility at narrow widths.
2. Merge only after the preview diff and checks are acceptable, then verify the comparison on production.
3. Continue independent Phase 1 rights, monitoring/rollback and accessibility work. Use a browser with network tracing for upload privacy.
4. Resume the business-directory layer after comparison is merged and data source/licence criteria are defined.
5. Update this ledger with deployment SHA, run evidence and blockers after each verified change.