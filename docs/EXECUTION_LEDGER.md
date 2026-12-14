# Locus execution ledger

**Updated:** 14 December 2026, 14:36 Australia/Sydney
**Execution phase:** Phase 1 foundations/readiness (active in this chat)  
**T0:** approximately 14 December 2026, 13:58 Australia/Sydney

## Current verified state
- Repository: https://github.com/Jesi-Jemison/locus; public; default branch main.
- PR #4 merged 14 Dec: 4644710fcbd7459436172fa355eb1692bfd30d13 (“Add the shared Locus places catalogue and Sydney pilot”). Latest verified production source before this session's documentation updates was c9716052839e384dfb3744add31cb2d708977511, READY on the custom domain; later documentation-only commits are expected to trigger Vercel.
- Vercel production alias: https://locus.jesicat.online; last verified source commit b7b0074d850c0e5246df9ed52066aa9e5f1e218c; deployment state READY.
- Merged application fix: PR #3, commit 50711540976ac671027aa8445153bd2217513858, fixed 390 px profile table overflow; preview layout verified.
- Branches: main plus merged/stale fix/mobile-profile-table-overflow and sprint/shared-places branches; no open PRs at last check.
- Production download test on 14 Dec: NSW 11,251,365 bytes; Australia 27,024,583 bytes, SHA-256 matches manifest (053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597).
- Shared Places: PR #4 adds migration 20261214025833, bounded importer and two-record Sydney Wikidata snapshot. The PR description reports migration/import/RLS/grant and fixture tests passed on the existing Jesicat Platform. The current connected Supabase list exposes only Quiver (rvflotbyhkxymmvyhpgo); it is not Locus and must not be used. Access to the Platform project needs reconciliation.
- Locus is a static app from dist/; roadmap's next feature is area comparison.

## This run
- Created seven project-specific prompts under locus-autonomous-release-pack/ and ZIP.
- Scheduling: exact timezone-anchored runs at T+4h, T+6h, T+8h and T+12h were submitted with suggested-create mode. The app rendered approval cards, but no active Locus automations were returned by task lookup. Not scheduled/active yet; no task IDs. Direct active creation rejected DTSTART; start-time omission had no future run. Do not claim automation is active. The user must accept the schedule cards; then recheck IDs/times/status.
- Phase 1 checks completed this run: production Australia workbook downloaded at 27,024,583 bytes with SHA-256 053BCBF3D4E4EAA0A3295A9FE3372D42101BBDBD388D4DBD20C4E99D6F5FD597 (manifest match); production NSW workbook downloaded at 11,251,365 bytes. A template-valid synthetic CSV loaded as 1 pending business record in the production UI. No real data was used.
- Upload network trace remains incomplete: browser inspection API did not expose performance/resource entries or a network panel. The on-page privacy statement and local arrayBuffer() code path are not runtime proof.
- No database schema or project changes made in this session; PR #4's previously merged catalogue migration/import is reported in its PR.
- No app code changes made in this session; documentation and execution-pack work only.

## Outstanding and blockers
1. Upload privacy: a full network trace and session-cleanup verification remain open. The browser inspection API did not expose resource/network entries; browser-side arrayBuffer() parsing is not runtime proof.
2. Accessibility/performance/multiple mobile widths.
4. Source/redistribution gates from docs/ASSET_INVENTORY.md: AEC derivative notice and acceptance evidence; Mosaic/Helix rights and vintage; ABS DataPack product terms; exact NSW layer terms; workbook notices; third-party license texts.
5. End-user account integration is newly introduced by the execution-pack objective; the shared Places catalogue is not authentication. No approved shared identity provider/sign-in flow has been verified. The PR-reported Jesicat Platform Supabase project is not visible in the connected project list; Quiver is unrelated. No paid resource may be created without cost confirmation and required organization decision.

## Release state
- Implemented and merged: five themes, national map/profiles/overlays/downloads as in current product, plus the mobile overflow fix.
- Tested: preview mobile fix; production NSW and Australia workbook downloads, including manifest digest; live synthetic upload row.
- Deployed: latest verified docs-only commit b7b0074d850c0e5246df9ed52066aa9e5f1e218c is READY on production. Verify the new ledger commit deployment after this update.
- Not yet operationally verified: upload network/privacy behavior; account integration; accessibility/performance; source rights; rollback/monitoring.
- Version 1.0 live beta: not ready / not claimed.

## Recovery instructions
Read this ledger, current GitHub state, Vercel alias/deployment and prompt pack index before new work. Do not use Quiver. Continue the safest outstanding P0 check, log environment and exact evidence, commit meaningful changes only after scoped verification, and update this ledger in the same session. If a task requires user interaction or access unavailable here, keep independent work moving and record the precise action required.