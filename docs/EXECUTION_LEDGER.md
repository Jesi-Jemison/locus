# Locus execution ledger

**Updated:** 14 December 2026, 15:46 Australia/Sydney  
**Phase 1:** operational rehearsal complete; database access verified through the dashboard; source/licence and deferred handover gates remain  
**Phase 2:** area comparison merged and production smoke-tested  
**Production source:** `2e223cfc383195a23925f5fb3a72be69ac722625` (Vercel READY)

## Verified repository and deployment state

- Repository [Jesi-Jemison/locus](https://github.com/Jesi-Jemison/locus) is public, default branch `main`.
- PR #4 merged: shared Places catalogue, bounded importer and two-record Sydney snapshot. The PR reports migration/import/RLS/grant and fixture checks passed on the Jesicat Platform.
- PR #5 merged at `acfaef649288c6406c703aafe1719114482c0bfd`; live production reads “Public atlas”.
- PR [#6](https://github.com/Jesi-Jemison/locus/pull/6) merged as `2e223cfc383195a23925f5fb3a72be69ac722625`; Vercel deployment is READY and includes alias `locus.jesicat.online`.
- Production map loaded 15,358 localities. The ABS Census 2021 index loaded 15,352 SAL and 107 SA4 records; the default profile loaded.
- Production workbook downloads passed on 14 Dec: NSW 11,251,365 bytes; Australia 27,024,583 bytes, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597` matches the manifest.
- A synthetic valid CSV appeared as one pending Business Lists record. No real user data was used.

## Phase 1 status — partly complete

Completed: repository/deployment recheck, public-label fix and live verification, production map/profile smoke checks, prior download checks, synthetic CSV UI test, project docs reconciliation.

Outstanding blockers:

1. **Upload privacy:** the browser connection did not expose network/resource traces or DevTools Network. Whether file bytes leave the browser and whether session data is cleared on reload/tab close remain unverified.
2. **Responsive/accessibility:** the earlier 390 px profile-table fix is verified. Other widths, keyboard/screen-reader use, contrast, reduced motion and error states are not fully checked; this run's browser API did not provide viewport resizing.
3. **Performance:** no repeatable desktop/mobile measurements were available through the browser interface.
4. **Source rights:** see `docs/ASSET_INVENTORY.md` for unresolved AEC derivative notice/acceptance, Mosaic/Helix rights/vintage, ABS DataPack product terms, exact NSW layer terms, workbook source sheets and vendor notices.
5. **Supabase access reconciliation:** the Supabase dashboard shows Jesicat Platform (`ajznuoleavjrvzyfucvs`) under Jesicat Industries. Read-only SQL verified the `locus.places` table in private schema `locus`, RLS enabled, and 2 rows. There are no RLS policies on this table. No database writes were made. The Supabase connector exposes only Quiver (`rvflotbyhkxymmvyhpgo`) in Shirewood Forest Archers; `get_project` for Platform returns permission denied. Use the dashboard for authorized Platform inspection and never substitute Quiver. The plugin account/connection mismatch remains an integration limitation.
6. **Operations (complete):** rollback/monitoring runbook is in `docs/OPERATIONS.md`. A production rehearsal moved `locus.jesicat.online` from deployment `dpl_8pAHa9CNSwYEf6jxZFCwiL6jb2uT` to the adjacent docs-only deployment `dpl_BCu6YbAqKMfYf2JKCap2Y7osSk8o`, then promoted the original deployment back. During rollback the alias mapped to the target and the domain returned HTTP 200 with the Locus title, Public atlas label and comparison markup. After restoration the alias mapped back to `dpl_8pAHa9CNSwYEf6jxZFCwiL6jb2uT`; root returned HTTP 200 and browser verification loaded the Newtown 2021 profile and comparison view. `app.js`, `profiles.js`, `comparison.js` and the national download manifest returned HTTP 200. No database changes were made.

The rollback/monitoring and dashboard-access checks requested for this pass are complete. Phase 1 is still not complete: source redistribution evidence remains unresolved, and privacy, accessibility/responsive, performance and CSV-capture checks are deferred to the later handover review. Locus is not V1 beta-ready.

## Phase 2 status — area comparison shipped

- PR #6 adds comparison to the existing profile page for 2–4 same-type SAL localities or SA4s.
- Uses common Census 2021 measures and retains each measure's source/vintage, denominator and universe, perturbation caveats, multiple-response and partial-distribution notes, and missing values.
- Includes charts, a semantic table containing all categories and long-form CSV with geography, count, share, denominator and provenance fields.
- Vercel preview passed manual checks for Newtown vs Parramatta, household income, two and four Sydney SA4s, and the partial citizenship note.
- Production deployment and alias are READY. Production test rendered Newtown vs Parramatta with 11 age categories and 11 table rows.
- The CSV button is active and invokes the existing CSV-download path, but the browser interface did not expose the downloaded file for independent byte/content inspection.
- No formal package/test harness was present in the repository tree. Vercel status passed.

## Remaining work

1. Close source/licence evidence in `docs/ASSET_INVENTORY.md` before beta.
2. At the later handover check, inspect upload privacy/session cleanup with network tracing; complete accessibility, keyboard, screen-reader, responsive-width and performance reviews; capture the comparison CSV for independent content inspection.
3. The Supabase connector account mismatch remains an integration limitation; the correct Platform project was verified in the dashboard and no database changes were needed.
4. Continue organization-directory research only with sourced, dated, reuse-cleared records; do not call any partial list comprehensive.
5. Account integration is separate new scope; the Places catalogue is not authentication. No approved identity provider or isolation plan has been verified.
6. The requested T+4/T+6/T+8/T+12 automations are not active; lookup returned no Locus task IDs.

## Recovery

Read this ledger first, then verify GitHub `main`, the current Vercel deployment and the production alias. Resume source/licence gates; retain privacy, accessibility, performance and CSV checks for the later handover review. Do not claim beta readiness from a successful deployment alone. Never use Quiver for Locus.
