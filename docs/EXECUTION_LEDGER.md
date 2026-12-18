# Locus execution ledger

**Updated:** 18 December 2026, 11:34 Australia/Sydney  
**Phase 1:** operational rehearsal complete; database access verified through the dashboard; source/licence and deferred handover gates remain  
**Phase 2:** area comparison merged and production smoke-tested  
**Production source:** `dbfe1999de065020e51924feaadf3fa6a1114e05` (Vercel READY)

## Verified repository and deployment state

- Repository [Jesi-Jemison/locus](https://github.com/Jesi-Jemison/locus) is public, default branch `main`.
- PR #4 merged: shared Places catalogue, bounded importer and two-record Sydney snapshot. The PR reports migration/import/RLS/grant and fixture checks passed on the Jesicat Platform.
- PR #5 merged at `acfaef649288c6406c703aafe1719114482c0bfd`; live production reads “Public atlas”.
- PR [#6](https://github.com/Jesi-Jemison/locus/pull/6) merged as `2e223cfc383195a23925f5fb3a72be69ac722625`; Vercel deployment is READY and includes alias `locus.jesicat.online`.
- Production map loaded 15,358 localities. The ABS Census 2021 index loaded 15,352 SAL and 107 SA4 records; the default profile loaded.
- Production workbook downloads passed on 14 Dec: NSW 11,251,365 bytes; Australia 27,024,583 bytes, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597` matches the manifest.
- A synthetic valid CSV appeared as one pending Business Lists record. No real user data was used.

## Phase 1 status — release gates still open

Completed: deployment and production-domain checks; rollback and monitoring rehearsal; read-only Platform database inspection; live map, profile, theme and download smoke checks; demographic comparison flow and independent CSV export inspection.

Latest review — 18 December 2026, 11:34 Australia/Sydney:

- Production remains READY at commit `dbfe1999de065020e51924feaadf3fa6a1114e05`, alias `locus.jesicat.online`.
- The live profile page rendered 15,352 Census localities and 107 SA4s, selected Newtown (NSW), and showed Census 2021 charts and source notes. A Newtown–Coogee comparison produced charts and a semantic table for the same 11 age categories.
- The downloaded comparison CSV was independently parsed: 22 data rows (11 categories × 2 areas), 16,203 bytes, with both areas, metric, geography, source table/URL, denominator and boundary-vintage fields present on every row.
- Responsive viewport review: no horizontal overflow at 360, 375, 390, 414, 768, 1024 or 1440 px. The Business Lists and Overlay Studio pages overflow by 8 px at 320 px. A CSS correction is being proposed in the current PR; production status is pending preview/deployment verification.
- Label check: all visible form controls reviewed had accessible labels. Profile charts and comparison tables expose area/measure names and source context in the accessibility tree. Full keyboard, screen-reader, contrast, reduced-motion and error-state review is still open.
- Upload code review found local file parsing and no application upload endpoint or browser storage calls. A synthetic CSV was accepted by the live UI in the earlier rehearsal. The available browser tooling still could not provide a network trace or verify all session/tab-close paths; privacy is not yet certified.
- Performance timings remain unmeasured. The browser inspection surface does not expose the Performance API; Web Analytics was not enabled, so no tracking change was made.
- The comparison CSV has now been independently inspected; that gate is closed.
- Platform DB remains read-only verified through the Jesicat Platform dashboard: private `locus.places`, RLS enabled, 2 pilot rows, no policies. The connected Supabase plugin exposes Quiver under another organization and denies access to the Platform project; do not use Quiver.
- Data redistribution remains a release blocker. The repository does not contain source-workbook licence records for Mosaic/Helix/SEIFA fields, AEC acceptance evidence/full derivative-product notice, ABS DataPack product README, exact NSW layer licence confirmation, or all bundled vendor notices. The referenced local `locus.xlsx` could not be located in the available user folders. Do not assert permission from general provider terms alone.

Phase 1 is not complete and the site is not ready to be described as a rights-cleared public beta.

## Phase 2 status — area comparison shipped

- PR #6 adds comparison to the existing profile page for 2–4 same-type SAL localities or SA4s.
- Uses common Census 2021 measures and retains each measure's source/vintage, denominator and universe, perturbation caveats, multiple-response and partial-distribution notes, and missing values.
- Includes charts, a semantic table containing all categories and long-form CSV with geography, count, share, denominator and provenance fields.
- Vercel preview passed manual checks for Newtown vs Parramatta, household income, two and four Sydney SA4s, and the partial citizenship note.
- Production deployment and alias are READY. Production test rendered Newtown vs Parramatta with 11 age categories and 11 table rows.
- The CSV button is active and invokes the existing CSV-download path, but the browser interface did not expose the downloaded file for independent byte/content inspection.
- No formal package/test harness was present in the repository tree. Vercel status passed.

## Remaining work

1. Close the rights audit in `docs/ASSET_INVENTORY.md`: obtain the source workbook and applicable commercial redistribution permissions/vintages for Mosaic/Helix; record AEC acceptance and prescribed derivative-product notice; retain ABS DataPack licence/readme; confirm the exact NSW locality-layer terms; and include applicable vendor license texts. If records cannot be obtained, remove affected data from public distribution before claiming a cleared public beta.
2. Capture and retain an upload network trace with the synthetic fixture and verify session cleanup after reload and tab close. Existing source review is evidence only, not a runtime privacy certification.
3. Complete the remaining accessibility review: keyboard-only flow, screen reader behavior, contrast, reduced motion, responsive edge cases and error/fallback states. Confirm the proposed 320 px layout correction in a preview.
4. Measure desktop and mobile initial load and map-data performance using an approved measurement method. No analytics/tracking has been enabled.
5. Reconcile the Supabase connector account so authorized inspection can reach Jesicat Platform directly; the dashboard inspection is complete and no database changes are pending.
6. Continue sourced and reuse-cleared demolisher/developer/civil-contractor research separately; do not call a partial list comprehensive.
7. Account integration is separate new scope; the Places catalogue is not authentication. No approved identity provider or isolation plan has been verified.
8. No Locus reminder automations were active at the last checked state.

## Recovery

Read this ledger first, then verify GitHub `main`, the current Vercel deployment and the production alias. Resume source/licence gates; retain privacy, accessibility, performance and CSV checks for the later handover review. Do not claim beta readiness from a successful deployment alone. Never use Quiver for Locus.
