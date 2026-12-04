# Locus — Architecture Notes

**Reviewed:** 2026-12-04

## Production architecture

- Static website hosted on Vercel at [locus.jesicat.online](https://locus.jesicat.online).
- Vercel serves the committed `dist/` folder; `vercel.json` has no build command and sets `outputDirectory: dist`.
- The production deployment reports repository `Jesi-Jemison/locus`, branch `main`, and commit `ee2e8d887754a1228bf738be965057f14d0c48b3`; this matched the GitHub default branch head when checked.
- The complete mapping assets, demographic data, vendor scripts and downloads live under `dist/`; preserve their relative paths.
- The app includes Explore, Area profiles, Business lists, Overlay studio and Data & downloads, with five visual themes.
- Browser review confirmed map, locality search, theme switching, and locality/SA4 Census profile flows. It found horizontal overflow on the mobile profile view at 390 px.

## Data and browser handling

- Area profiles present 2021 Census measures separately from newer map geographies and include source and denominator notes.
- The UI says uploaded business lists are processed in the browser session. Verify the runtime network requests and persistence behaviour before treating this as a confirmed privacy property.
- Never commit credentials or visitor-uploaded datasets.
- Version geographic reference data with source, vintage and licence notes.
- Keep source and reuse information in the site notice page and downloadable methodology files.

## Deployment and recovery

- The public custom domain is already configured and live.
- Vercel deployment metadata links the production artifact to the GitHub repository and commit. Automatic deployments on every push to `main` remain unverified.
- Document rollback steps and production path monitoring before broader promotion.

## Next verification

1. Fix mobile profile overflow and inspect other narrow layouts.
2. Test workbook downloads in production, including national workbook reconstruction and digest.
3. Verify upload handling through browser network/runtime observation.
4. Check keyboard access, screen-reader labels, contrast, fallback behaviour and loading performance.
5. Close the source/licence gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).

## Next product augmentation

After the readiness checks, add an area comparison view for two to four selected localities or SA4s, with comparable Census 2021 measures, source labels, denominators, graphs, table view and CSV export. Keep vintage and partial/multi-response caveats visible.

## Scope boundary

These notes describe the deployed architecture and verification plan. They do not authorize changing production data, application code or deployment settings.
