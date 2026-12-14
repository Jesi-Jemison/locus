# Locus — Architecture Notes

**Reviewed:** 2026-12-13

## Production architecture

- Static website hosted on Vercel at [locus.jesicat.online](https://locus.jesicat.online).
- Vercel serves the committed `dist/` folder; `vercel.json` has no build command and sets `outputDirectory: dist`.
- The production deployment reports repository `Jesi-Jemison/locus`, branch `main`, and READY commit `50711540976ac671027aa8445153bd2217513858`.
- The complete mapping assets, demographic data, vendor scripts and downloads live under `dist/`; preserve their relative paths.
- The app includes Explore, Area profiles, Business lists, Overlay studio and Data & downloads, with five visual themes.
- Browser review confirmed map, locality search, theme switching, and locality/SA4 Census profile flows. PR #3 fixed the 390 px profile table overflow; the preview check confirmed the table scrolls within its panel.

## Data and browser handling

- Area profiles present 2021 Census measures separately from newer map geographies and include source and denominator notes.
- The UI says uploaded business lists are processed in the browser session. Verify the runtime network requests and persistence behaviour before treating this as a confirmed privacy property.
- Never commit credentials or visitor-uploaded datasets.
- Version geographic reference data with source, vintage and licence notes.
- Keep source and reuse information in the site notice page and downloadable methodology files.

## Deployment and recovery

- The public custom domain is already configured and live.
- A controlled merge of PR #3 to `main` triggered a READY production deployment, confirming the GitHub-to-Vercel path.
- Document rollback steps and production path monitoring before broader promotion.

## Next verification

1. Inspect other narrow layouts; the 390 px profile overflow is fixed.
2. Retest workbook downloads in production; preview reconstruction, file size and digest checks passed.
3. Complete upload handling verification through browser network/runtime observation.
4. Check keyboard access, screen-reader labels, contrast, fallback behaviour and loading performance.
5. Close the source/licence gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).

## Next product augmentation

After the readiness checks, add an area comparison view for two to four selected localities or SA4s, with comparable Census 2021 measures, source labels, denominators, graphs, table view and CSV export. Keep vintage and partial/multi-response caveats visible.

## Scope boundary

These notes describe the deployed architecture and verification plan. They do not authorize changing production data, application code or deployment settings.

## Shared places

The separate [Locus places catalogue](PLACES.md) runs on the existing Jesicat Platform Supabase project. A bounded, operator-run import preserves provider IDs and licences. Reviewed v1 snapshots carry stable Locus UUIDs for Elsewhere and other JesicatOS apps. The existing static geography and Census application remains on its current deployment path. Private notes, visits, collections and photographs stay with their owning apps.
