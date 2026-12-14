# Locus — Architecture Notes

**Reviewed:** 2026-12-14

## Production architecture

- Static website hosted on Vercel at [locus.jesicat.online](https://locus.jesicat.online).
- Vercel serves the committed `dist/` folder; `vercel.json` has no build command and sets `outputDirectory: dist`.
- Vercel reported a READY production deployment on the custom domain. At 14:26 its main-branch source was `c9716052839e384dfb3744add31cb2d708977511`; subsequent docs-only commits are expected to redeploy through the same path.
- The complete mapping assets, demographic data, vendor scripts and downloads live under `dist/`; preserve their relative paths.
- The app includes Explore, Area profiles, Business lists, Overlay studio and Data & downloads, with five visual themes.
- Browser review confirmed map, locality search, theme switching, and locality/SA4 Census profile flows. PR #3 fixed the 390 px profile table overflow; the preview check confirmed the table scrolls within its panel.

## Data and browser handling

- Area profiles present 2021 Census measures separately from newer map geographies and include source and denominator notes.
- A synthetic one-row CSV loaded in the live Business lists UI. The upload handler reads selected files locally, but the browser inspection API did not expose network/resource entries; runtime network and session-cleanup behavior remain unverified.
- Never commit credentials or visitor-uploaded datasets.
- Version geographic reference data with source, vintage and licence notes.
- Keep source and reuse information in the site notice page and downloadable methodology files.

## Deployment and recovery

- The public custom domain is already configured and live.
- A controlled merge of PR #3 to `main` triggered a READY production deployment, confirming the GitHub-to-Vercel path.
- Document rollback steps and production path monitoring before broader promotion.

## Next verification

1. Inspect other narrow layouts; the 390 px profile overflow is fixed.
2. Production NSW and Australia workbook downloads passed on 14 Dec; retest after future changes.
3. Complete upload handling verification through browser network/runtime observation.
4. Check keyboard access, screen-reader labels, contrast, fallback behaviour and loading performance.
5. Close the source/licence gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).

## Next product augmentation

Merged PR #4 added a separate shared Places schema/importer and two-record Sydney snapshot; its PR reports database checks on the existing Jesicat Platform. The connected Supabase account currently exposes only Quiver, so reconcile access before further database work. This catalogue does not provide end-user login.

After the readiness checks, add an area comparison view for two to four selected localities or SA4s, with comparable Census 2021 measures, source labels, denominators, graphs, table view and CSV export. Keep vintage and partial/multi-response caveats visible.

## Scope boundary

These notes describe the deployed architecture and verification plan. They do not authorize changing production data, application code or deployment settings.

## Shared places

The separate [Locus places catalogue](PLACES.md) has a merged migration and a two-record Sydney pilot, reported verified by PR #4 on the existing Jesicat Platform Supabase project. The connected Supabase list did not expose that project during the 14 Dec review; verify authorized access before changes. The catalogue runs separately from the static geography/Census app. A bounded, operator-run import preserves provider IDs and licences. Reviewed v1 snapshots carry stable Locus UUIDs for Elsewhere and other JesicatOS apps. The existing static geography and Census application remains on its current deployment path. Private notes, visits, collections and photographs stay with their owning apps.
