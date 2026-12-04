# Locus — Decisions and Open Questions

**Reviewed:** 2026-12-04

## Confirmed current state

- Project: Locus, an Australian geography and demographic atlas.
- Public GitHub repository: `Jesi-Jemison/locus`, default branch `main`.
- Public production URL: [locus.jesicat.online](https://locus.jesicat.online). It returned HTTP 200 during this review.
- Vercel reports a READY production deployment sourced from this repository, branch `main`, commit `ee2e8d887754a1228bf738be965057f14d0c48b3`. That SHA matched the repository's default branch head at review time.
- The live app includes Explore, Area profiles, Business lists, Overlay studio and Data & downloads, plus Clean, Galaxy, Synthwave, Gothic Garden and Modern Atlas themes.
- A live smoke review confirmed the map, locality search, theme switching, a Newtown locality profile and the Sydney - City and Inner South SA4 profile.
- The mobile profile view has horizontal overflow at a 390 px viewport.
- The interface says uploaded business lists are kept in the browser session. This remains a product claim until runtime network behaviour is verified.
- The UI still displays “Private workspace” while the site is reachable publicly. Correct the wording or access model in a separate site change.

## Still to verify

- [ ] Whether Vercel automatically deploys every update to `main`. Deployment metadata shows the repository and commit but does not prove the integration trigger is configured.
- [ ] Current production workbook downloads, including the national workbook reconstruction and digest.
- [ ] Upload and overlay handling at runtime, including network requests and session cleanup.
- [ ] Mobile layouts beyond the profile view; keyboard, screen-reader labels, contrast and fallback states.
- [ ] Current source and redistribution gates listed in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).
- [ ] Rollback steps and a production-path monitoring procedure.

## Next product augmentation

Once the readiness fixes and checks are complete, the next product feature is area comparison for two to four localities or SA4s, using comparable Census 2021 measures with source labels, denominators, graphs, table view and CSV export. Keep vintages visible and explain partial and multi-response measures.

## Decisions

Preserve the current static bundle and its relative paths. Record new scope before changing public data or production code. The public site is already live; domain migration is no longer a future task. No evidence from this review confirms a separate former Sites deployment remains available, so older references to it should not be relied on.
