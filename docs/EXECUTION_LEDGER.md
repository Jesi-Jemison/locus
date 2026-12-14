# Locus execution ledger

**Updated:** 14 December 2026, 14:15 Australia/Sydney
**Execution phase:** Phase 1 foundations/readiness (active in this chat)  
**T0:** approximately 14 December 2026, 13:58 Australia/Sydney

## Current verified state
- Repository: https://github.com/Jesi-Jemison/locus; public; default branch main.
- Current known main commit: 224d565ad86c8e93ebc2998bccb46a91877c518f (13 Dec, “Record current release verification evidence”).
- Vercel production alias: https://locus.jesicat.online; latest known source commit above; deployment state READY.
- Merged application fix: PR #3, commit 50711540976ac671027aa8445153bd2217513858, fixed 390 px profile table overflow; preview layout verified.
- Branches: main, stale fix/mobile-profile-table-overflow; no open PRs at last check.
- Preview downloads: NSW 11,251,365 bytes; Australia 27,024,583 bytes, SHA-256 matches manifest (053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597). Production retest remains open.
- Supabase: only Quiver project (rvflotbyhkxymmvyhpgo) found. It is not Locus and must not be used for Locus.
- Locus is a static app from dist/; roadmap's next feature is area comparison.

## This run
- Created seven project-specific prompts under locus-autonomous-release-pack/ and ZIP.
- Scheduling: exact timezone-anchored runs at T+4h, T+6h, T+8h and T+12h were submitted with suggested-create mode. The app rendered approval cards, but no active Locus automations were returned by the task lookup. Not scheduled/active yet; no task IDs. Direct active creation rejected DTSTART; start-time omission had no future run. Do not claim automation is active. If the user accepts the cards, recheck IDs/times/status.
- Phase 1 checks completed this run: production Australia workbook downloaded at 27,024,583 bytes with SHA-256 053BCBF3D4E4EAA0A3295A9FE3372D42101BBDBD388D4DBD20C4E99D6F5FD597 (manifest match); production NSW workbook downloaded at 11,251,365 bytes. A template-valid synthetic CSV loaded as 1 pending business record in the production UI. No real data was used.
- Upload network trace remains incomplete: browser inspection API did not expose performance/resource entries or a network panel. The on-page privacy statement and local arrayBuffer() code path are not runtime proof.
- No database schema or project changes made.
- No app code changes made; this session made a docs-only ledger commit.

## Outstanding and blockers
1. Production retest of NSW and Australia workbook downloads and reconstructed file digest.
2. Upload privacy: synthetic CSV UI path was exercised previously; browser-side arrayBuffer() parsing is visible in code, but full network trace and session-cleanup verification remain open.
3. Accessibility/performance/multiple mobile widths.
4. Source/redistribution gates from docs/ASSET_INVENTORY.md: AEC derivative notice and acceptance evidence; Mosaic/Helix rights and vintage; ABS DataPack product terms; exact NSW layer terms; workbook notices; third-party license texts.
5. Account integration is newly introduced by the execution-pack objective. No Locus auth/DB or approved shared JesicatOS/Hyper provider has been verified. Quiver is unrelated. No paid resource may be created without cost confirmation and required organization decision.

## Release state
- Implemented and merged: five themes, national map/profiles/overlays/downloads as in current product, plus the mobile overflow fix.
- Tested: preview mobile fix and preview downloads.
- Deployed: latest known main commit is READY on Locus production.
- Not yet operationally verified: production workbook downloads; upload network/privacy behavior; account integration.
- Version 1.0 live beta: not ready / not claimed.

## Recovery instructions
Read this ledger, current GitHub state, Vercel alias/deployment and prompt pack index before new work. Do not use Quiver. Continue the safest outstanding P0 check, log environment and exact evidence, commit meaningful changes only after scoped verification, and update this ledger in the same session. If a task requires user interaction or access unavailable here, keep independent work moving and record the precise action required.