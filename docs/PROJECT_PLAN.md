# Locus — Project Plan and Current Status

**Status reviewed:** 2026-12-14, 15:08 Australia/Sydney. Locus is deployed at its custom domain. Phase 1 readiness remains partly blocked; a working area-comparison slice is under review in PR #6.

## What is live

- The production site is [locus.jesicat.online](https://locus.jesicat.online). Vercel reports the production deployment READY at commit `e800ac5f00b696ac0e56e022442ff7222eedb994`. The live UI shows “Public atlas”; PR #5 corrected the stale “Private workspace” label.
- The current app includes the locality map, area profiles, business-list tools, overlay studio, downloads and five visual themes.
- The live review confirmed the map, locality search, theme switching, a Newtown SAL profile and the Sydney - City and Inner South SA4 profile.
- PR #3 fixed the 390 px profile-table overflow; preview verification showed the table scrolls inside its panel while the page stays within the viewport.

## Phase 1 — Deployment and core-flow verification

- [x] Confirm Vercel production deployment and custom domain.
- [x] Confirm the production source repository, branch and deployed commit.
- [x] Smoke-check the live map, locality search, theme selector and Census profile flow.
- [x] Verify GitHub-to-Vercel automatic deployment with a controlled merge: PR #3 merged to `main` and produced READY production commit `50711540976ac671027aa8445153bd2217513858` on the custom domain.
- [x] Retest workbook downloads on production: NSW workbook 11,251,365 bytes; Australia workbook 27,024,583 bytes, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597` matching the manifest.
- [x] Correct the stale public visibility label in PR #5 and verify “Public atlas” on production.
- [ ] Complete a browser network trace for business-list uploads and verify session cleanup. A template-valid synthetic CSV appeared as one pending row in the live UI; the browser inspection API did not expose request/resource traces, so runtime privacy remains unverified.

## Phase 2 — Release readiness

- [x] Fix the mobile profile horizontal overflow at 390 px; preview verification confirms the table scrolls within its own container.
- [ ] Review other small-screen layouts. The browser automation interface used for this run did not expose a viewport-resize control.
- [ ] Check keyboard access, screen-reader labels, contrast and fallback states.
- [ ] Review initial-load and map-data performance on desktop and mobile.
- [ ] Complete the source and licence gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md), especially AEC terms and notices, Mosaic/Helix redistribution rights and vintages, ABS DataPack licensing evidence, exact NSW layer terms, workbook source sheets, and local third-party licence notices.
- [ ] Record rollback steps and a simple production-path monitoring procedure.

## Next product augmentation

A first **area comparison** implementation is in PR #6 and its Vercel preview is READY. Manual preview checks confirmed two locality comparisons, two and four SA4 comparisons, age and household-income measures, and the partial Australian citizenship caveat. Table and chart rendered; CSV action is wired but the browser did not expose the downloaded file for content verification. Merge and production verification are still pending.

After comparison, the next larger data addition is an opt-in business directory overlay, starting with a sourced and reviewed Sydney contractor/developer dataset. Keep each organization record source-labelled and date-stamped, and support filtering and spreadsheet export.

## Shared Places catalogue

Merged PR #4 adds the shared Places migration, bounded importer and a two-record Sydney Wikidata snapshot. Its PR describes the database migration, RLS/grant checks and importer fixtures as passing on the existing Jesicat Platform. This is separate from the static geography/Census atlas and from end-user authentication. The current connected Supabase list exposes only Quiver, so verify access to the claimed Platform project before further database changes; never substitute Quiver.

## Definition of done for the current readiness pass

Production workbook downloads and the public visibility label passed on 14 Dec. The current readiness gaps are upload network trace and session cleanup, other mobile layouts, accessibility/performance, source/licence evidence, shared Places database access reconciliation, and rollback/monitoring. Upload privacy remains unverified. PR #6 is preview-verified, not merged or production-tested.

## Scope boundary

This document records the product and current work sequence. The 14 Dec autonomous execution request authorizes safe development and release work; do not bypass security, cost controls, required platform approvals or data-rights gates. The requested automation schedule was not created: no active Locus task IDs were returned.
