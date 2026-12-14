# Locus execution ledger

**Updated:** 14 December 2026, 14:45 Australia/Sydney  
**Execution phase:** Phase 1 foundations/readiness  
**T0:** approximately 14 December 2026, 13:58 Australia/Sydney

## Current verified state

- Repository: [Jesi-Jemison/locus](https://github.com/Jesi-Jemison/locus), public; default branch `main`.
- PR #4 merged: `4644710fcbd7459436172fa355eb1692bfd30d13`, shared Places catalogue, bounded importer and two-record Sydney snapshot. The PR reports migration/import/RLS/grant and fixture checks passed on Jesicat Platform.
- PR #5 merged: `acfaef649288c6406c703aafe1719114482c0bfd`, fixes the stale public-facing “Private workspace” label.
- Production alias [locus.jesicat.online](https://locus.jesicat.online) points to the PR #5 deployment; Vercel state READY. Live browser check on 14 Dec confirmed the label reads “Public atlas”.
- PR #3 remains the responsive profile-table fix (`50711540976ac671027aa8445153bd2217513858`); its preview was verified at 390 px.
- Production downloads on 14 Dec: NSW workbook 11,251,365 bytes; Australia workbook 27,024,583 bytes, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597` matches the manifest.
- A synthetic template-valid CSV appeared as one pending Business Lists record. No real user data was used.
- The connected Supabase account exposes only Quiver (`rvflotbyhkxymmvyhpgo`). Do not use it for Locus. PR #4's Platform database assertions are not independently verifiable through the current connection.
- The atlas is a static app built from `dist/`; area comparison is the next feature in the roadmap.

## Work completed in this run

- Created the seven project-specific phase/recovery prompts, execution index and persistent ledger in this pack, plus a ZIP download.
- Reconciled repository docs and roadmap with evidence from PR #4, production workbook downloads, privacy-check limitations and scope for account integration.
- Merged PR #5 to correct the stale “Private workspace” label. Production deployment is READY and the live label is verified as “Public atlas”. This is a small copy fix; it does not implement area comparison or account integration.
- Phase 1 verified production downloads and synthetic CSV UI flow. Upload network trace and data/session cleanup remain unverified because the browser inspection tools exposed no network/resource panel.
- Scheduling is **not active**. Earlier attempts rendered approval cards, but automation lookup found no Locus task IDs or active schedules at 14:45. Do not treat the requested T+4/T+6/T+8/T+12 runs as scheduled until IDs and times are verified.

## Outstanding work and blockers

1. Verify whether CSV contents leave the browser and whether temporary data is cleared after reload/tab close. Use a browser environment with a network trace; do not use real data.
2. Test mobile widths beyond 390 px, keyboard and screen-reader operation, contrast, reduced motion, error states and performance.
3. Close source and redistribution gates in `docs/ASSET_INVENTORY.md`: AEC derivative notice/acceptance; Mosaic/Helix rights and vintage; ABS DataPack terms; exact NSW layer terms; workbook source notices; third-party license texts.
4. Reconcile authorized access to the shared Jesicat Platform Supabase project. Do not substitute Quiver.
5. End-user account integration is new scope; the Places catalogue is not login/authentication. Confirm the approved identity provider, tenancy and data isolation approach before implementation.
6. Implement locality/SA4 area comparison with source labels, denominators, graphs, accessible table and CSV export. This feature remains outstanding.
7. Establish rollback, monitoring, support and release handover steps. Version 1.0 live beta is not ready or claimed.
8. Scheduler: approval/activation path is unresolved. If schedules are not enabled, use the phase prompts manually and record that the autonomous schedule was not created.

## Next executable steps

1. Start Phase 2 from `02_PHASE_2_CORE_DEVELOPMENT.md` after verifying current `main`, branches, PRs and Vercel state.
2. Continue independent accessibility and rights checks while seeking a browser with network inspection for the upload privacy gate.
3. Build area comparison as a focused feature branch/PR with tests and provenance; do not describe it as complete until verified.
4. Update this ledger with exact evidence after each phase; never infer completion from a roadmap or deployment status alone.

## Recovery instructions

Read this ledger and the execution index first. Recheck GitHub `main`, PRs, branches and production alias before editing. Do not use Quiver. Resume the safest outstanding work, preserve active changes, and record each gate with evidence, owner/action needed and checkpoint. Keep the public site operational while account integration is unresolved; do not claim beta readiness until all release gates are closed.

