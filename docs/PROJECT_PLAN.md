# Locus — Project Plan and Current Status

**Status reviewed:** 2026-12-13. Locus is already deployed at its custom domain; the remaining work is production verification, release readiness, and the next product augmentation.

## What is live

- The production site is [locus.jesicat.online](https://locus.jesicat.online). It returned HTTP 200 on 2026-12-04.
- Vercel reports a READY production deployment sourced from `Jesi-Jemison/locus`, branch `main`, commit `ee2e8d887754a1228bf738be965057f14d0c48b3`. The GitHub default branch head matched that commit during this review.
- The current app includes the locality map, area profiles, business-list tools, overlay studio, downloads and five visual themes.
- The live review confirmed the map, locality search, theme switching, a Newtown SAL profile and the Sydney - City and Inner South SA4 profile.
- The live review found horizontal overflow at a 390 px mobile viewport on the profile view. Details and remaining checks are in [DECISIONS.md](DECISIONS.md).

## Phase 1 — Deployment and core-flow verification

- [x] Confirm Vercel production deployment and custom domain.
- [x] Confirm the production source repository, branch and deployed commit.
- [x] Smoke-check the live map, locality search, theme selector and Census profile flow.
- [x] Verify GitHub-to-Vercel automatic deployment with a controlled merge: PR #3 merged to `main` and produced READY production commit `50711540976ac671027aa8445153bd2217513858` on the custom domain.
- [ ] Retest workbook downloads on production. Preview checks passed: NSW workbook 11,251,365 bytes; Australia workbook 27,024,583 bytes with SHA-256 matching the download manifest.
- [ ] Complete a browser network trace for business-list uploads. The file handler reads the selected file locally, but runtime network behaviour and session cleanup remain unverified.

## Phase 2 — Release readiness

- [x] Fix the mobile profile horizontal overflow at 390 px; preview verification confirms the table scrolls within its own container.
- [ ] Review other small-screen layouts.
- [ ] Check keyboard access, screen-reader labels, contrast and fallback states.
- [ ] Review initial-load and map-data performance on desktop and mobile.
- [ ] Complete the source and licence gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md), especially AEC terms and notices, Mosaic/Helix redistribution rights and vintages, ABS DataPack licensing evidence, exact NSW layer terms, workbook source sheets, and local third-party licence notices.
- [ ] Record rollback steps and a simple production-path monitoring procedure.

## Next product augmentation

After the release-readiness fixes and verification, build an **area comparison** view for two to four selectable localities or SA4s. Show comparable Census 2021 measures with source labels, denominators, percentages where meaningful, graphs, a table and CSV download. Preserve the 2021 data vintage and explain measures that are partial or multi-response.

After comparison, the next larger data addition is an opt-in business directory overlay, starting with a sourced and reviewed Sydney contractor/developer dataset. Keep each organization record source-labelled and date-stamped, and support filtering and spreadsheet export.

## Definition of done for the current readiness pass

Core production paths work on desktop and mobile; downloads and upload handling are verified; accessibility and performance issues are addressed; source attribution and redistribution rights are documented; and rollback steps are usable. The site is already live, so this checklist is a readiness pass for updates and broader promotion, not a plan to launch the domain. Source/licence evidence, accessibility/performance review, production download retest, upload network trace, and rollback/monitoring documentation remain open.

## Scope boundary

This document records the current product and work sequence. It does not authorize changing production data or site code as part of documentation-only reconciliation.
