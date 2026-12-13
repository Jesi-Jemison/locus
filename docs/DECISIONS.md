# Locus — Decisions and Open Questions

**Reviewed:** 2026-12-13

## Confirmed current state

- Project: Locus, an Australian geography and demographic atlas.
- Public GitHub repository: `Jesi-Jemison/locus`, default branch `main`.
- Public production URL: [locus.jesicat.online](https://locus.jesicat.online). It returned HTTP 200 during this review.
- Vercel reports a READY production deployment sourced from this repository, branch `main`, commit `50711540976ac671027aa8445153bd2217513858`, and aliases it to `locus.jesicat.online`.
- The live app includes Explore, Area profiles, Business lists, Overlay studio and Data & downloads, plus Clean, Galaxy, Synthwave, Gothic Garden and Modern Atlas themes.
- A live smoke review confirmed the map, locality search, theme switching, a Newtown locality profile and the Sydney - City and Inner South SA4 profile.
- PR #3 fixed the mobile profile table overflow. At 390 px, preview verification showed the page stays within the viewport and the wide table scrolls inside its panel; production now serves the merged fix.
- The interface says uploaded business lists are kept in the browser session. This remains a product claim until runtime network behaviour is verified.
- The UI still displays “Private workspace” while the site is reachable publicly. Correct the wording or access model in a separate site change.

## Still to verify

- [x] Controlled GitHub-to-Vercel deployment: merging PR #3 to `main` produced the READY production deployment above.
- [ ] Retest workbook downloads on production. Preview downloads passed: NSW workbook 11,251,365 bytes; Australia workbook 27,024,583 bytes and SHA-256 matched the manifest.
- [ ] Upload and overlay handling at runtime, including a complete network trace and session cleanup. Client code reads selected files in the browser, but runtime privacy is not yet established.
- [ ] Mobile layouts beyond the fixed profile view; keyboard access, screen-reader labels, contrast, fallback states and load performance.
- [ ] Current source and redistribution gates listed in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).
- [ ] Rollback steps and a production-path monitoring procedure.

The exact open source/licence gates are listed in [ASSET_INVENTORY.md](ASSET_INVENTORY.md), including AEC derivative notices and acceptance evidence, Mosaic/Helix redistribution rights and vintages, ABS DataPack licence evidence, exact NSW layer terms, workbook notices and local third-party licence texts.

## Next product augmentation

Once the readiness fixes and checks are complete, the next product feature is area comparison for two to four localities or SA4s, using comparable Census 2021 measures with source labels, denominators, graphs, table view and CSV export. Keep vintages visible and explain partial and multi-response measures.

## Decisions

Preserve the current static bundle and its relative paths. Record new scope before changing public data or production code. The public site is already live; domain migration is no longer a future task. No evidence from this review confirms a separate former Sites deployment remains available, so older references to it should not be relied on.
