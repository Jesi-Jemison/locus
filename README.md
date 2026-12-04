# Locus

An interactive Australian geography and demographic atlas. Explore localities, inspect 2021 Census area profiles, use overlays and business-list tools, and download reference workbooks.

## Live site and deployment

The public production site is [locus.jesicat.online](https://locus.jesicat.online). It is served by Vercel. On 2026-12-04, the production endpoint returned HTTP 200. Vercel deployment metadata identified this repository, branch `main`, and commit `ee2e8d887754a1228bf738be965057f14d0c48b3`, matching the GitHub default branch head at the time of review.

The site is a static bundle. `vercel.json` points Vercel at `dist`; no build command or environment variable is required by the current configuration. The deployment's source metadata does not by itself confirm that every push to `main` automatically deploys. Verify that behaviour before relying on it for releases.

## Files and data

`dist/` is the complete deployable site, including map layers, demographic data, vendor scripts and downloads. Keep its folder structure intact because the browser loads assets through relative paths. Bundled data and source/method notes are in `dist/downloads/`.

The interface says visitor-uploaded business lists are processed in the browser session. Runtime network/privacy behaviour still needs a live verification before that claim is treated as confirmed.

## Current readiness

The live review confirmed the map, locality search, theme switching, and locality and SA4 Census profile flows. It found horizontal overflow in the mobile profile view at a 390 px viewport. Production downloads, upload network behaviour, accessibility and automatic deployment triggers still need verification. See [the current project plan](docs/PROJECT_PLAN.md), [decisions and open questions](docs/DECISIONS.md), and the [source/licence audit](docs/ASSET_INVENTORY.md).

## Data and reuse terms

Locus is intended for non-commercial use only. No blanket licence is granted by this repository; third-party data and software terms still apply. Read [the source and attribution notices](dist/notices.html) before reusing data or software. Data methods and source caveats are described in the downloadable files.
