# Locus asset inventory and source/licence audit

**Repository and source audit reviewed:** 2026-11-23  
**Production follow-up:** 2026-12-04  
**Repository:** `Jesi-Jemison/locus`  
**Review scope:** committed file inventory, deployment manifest, browser source references, documented source/vintage notes, and publicly available source-provider terms. The binary master workbooks and their embedded Sources sheets could not be read through the connected GitHub file interface. The 2026-11-23 repository audit did not include a live browser or Vercel preview test; a separate production browser follow-up is recorded below.

## Repository and deployment shape

- The repo is a static site. `vercel.json` sets `framework: null`, no build command, and `outputDirectory: dist`.
- The site entry is `dist/index.html`, with `app.js`, `profiles.js`, `theme.js`, stylesheet files, vendored Leaflet and SheetJS, and browser-loaded assets using relative paths.
- The recursive Git tree contains **79 files** (**142,110,386 bytes**). `dist/` contains **73 files** (**142,103,391 bytes**).
- `dist/data/` contains **49 files** (**102,568,083 bytes**), including compressed locality/geography layers, demographic records, and recommendations.
- `dist/downloads/` contains **13 files** (**38,295,882 bytes**): source/method notes, provenance and validation files, business and overlay templates, the NSW workbook, and a split national workbook.

## Download behaviour confirmed from code and manifest

- The Australia master workbook is assembled in the browser from four sequential `.bin` chunks listed in `dist/downloads/national-download.json`. The manifest declares `Australia_Master_Geographic_Reference.xlsx`, **27,024,583 bytes**, SHA-256 `053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597`.
- The click handler checks that the reconstructed workbook has the expected byte length before creating the browser download. A checksum comparison is not performed in the observed handler.
- The NSW workbook is a direct relative-path download, **11,251,365 bytes**.
- `index.html` describes uploaded business and overlay files as processed in the browser tab and not uploaded. This is confirmed by the visible copy and client-side file inputs; it still needs network/runtime verification before the privacy claim is treated as proven.

## Source and vintage audit

| Source family | What the repository says or shows | Audit result |
| --- | --- | --- |
| ABS ASGS Edition 4 (2026) boundaries and allocations | Australia master methodology identifies SAL Edition 4 (2026), common-mesh-block relationships, and spatial cross-vintage intersections. | **Source and broad terms confirmed.** ABS’s Edition 4 boundary page says CC BY 4.0 applies unless otherwise noted. This is a modern geography vintage; preserve the distinct 2021 Census vintage in demographic profiles. |
| ABS 2021 Census General Community Profile | SAL and SA4 source URLs, download URLs, source checksums and 2026-11-05 access date are recorded. The data manifest identifies 2021 / ASGS Edition 3. The validation report records 15,459 profiles, 2,148,801 unique published cells verified, 0 mismatches and 0 unverified references. | **Provenance is documented and internal validation is strong.** The ABS general copyright page licenses most ABS website material CC BY 4.0, subject to exceptions. The DataPacks page itself does not identify the product-specific licence in its visible text, so the original DataPack README/licensing file still needs to be retained and reconciled to the claim in the Locus methodology. Keep attribution, source, Census year and boundary vintage with each profile. |
| NSW Spatial Services Suburb/locality layer | NSW master methodology identifies 4,607 locality polygons and the feature layer URL used for source material. The matching Data.NSW resource record currently reports its licence as “License Not Specified.” Spatial Services’ general copyright page says its material is CC BY 4.0 unless otherwise stated and requests the attribution shown below. | **Provisionally reusable, exact item terms need confirmation.** The general provider policy supports CC BY 4.0, but the exact resource record is silent. The map attribution now links to the source-notices page, which includes the NSW Spatial Services credit. Confirm the layer’s item terms before redistribution. |
| NSW Electoral Commission 2021 district boundaries | The NSW methodology says intersections use NSWEC 2021 redistribution polygons. | **General terms found; workbook-level notice remains unverified.** NSWEC’s site copyright says covered material is CC BY 4.0 and requires attribution, a licence link and indication of changes; exclusions may require permission. The site’s visible source-link list does not link the NSWEC page, and the map attribution string does not include NSWEC. Check the workbook source row and any exclusions, then include the required notice where the derived data is distributed. |
| Australian Electoral Commission federal boundaries | Australia methodology describes federal divisions and the site links to AEC boundary downloads. The map attribution now links to the source-notices page. That page includes the AEC copyright credit and a summary of the conditions. | **Release blocker.** AEC’s download licence permits creating and distributing derivative products subject to its conditions. For a digital derivative product, it requires the AEC copyright statement and a fuller notice describing the incorporation, permission and accuracy disclaimer; it also requires retaining notices and supplying the derivative/distribution information if requested. The AEC page is a summary and links to the required terms; it does not yet reproduce the full prescribed derivative-product notice. The workbook notice and evidence that the downloader accepted the AEC terms were not accessible in this audit. Confirm those items and the exact federal boundary edition/date before release. |
| Supplied Locus segmentation / SEIFA context | Australia methodology says Mosaic labels and Helix persona/group values came from a supplied `locus.xlsx`; it says commercial segmentation and SEIFA years are unknown. The public bundle includes `dist/data/locus.json.gz`. | **Release blocker until rights and vintage are evidenced.** The public repo contains outputs derived from a supplied workbook, but the repo contains no licence/permission record for the Mosaic/Helix fields and does not identify their vintage. ABS SEIFA may be separately reusable under ABS terms, but it must not be conflated with the commercial segments. Obtain evidence covering public redistribution of the supplied data and identify each vintage, or remove those fields from the public bundle. |
| OpenStreetMap basemap | `app.js` uses the standard HTTPS `tile.openstreetmap.org` URL and Leaflet attribution includes a clickable OpenStreetMap copyright link. No prefetch/offline tile code was found in the reviewed path. | **Source attribution appears compliant in code.** OSM data is ODbL; the tile server is subject to a separate use policy. Runtime verification still needs to confirm the attribution remains visible and that browser requests follow the tile policy. |
| Bundled software | `dist/vendor/leaflet.js` identifies Leaflet 1.9.4. `dist/vendor/xlsx.js` identifies SheetJS. The repository contains no root licence or third-party notices file; the README says no licence is granted by the repository. | **A third-party notice page is now present in the site and links the upstream terms.** Leaflet 1.9.4 uses BSD-2-Clause; SheetJS Community Edition uses Apache 2.0. The repository still lacks local copies of the licence texts. Confirm the bundled SheetJS build is Community Edition and include the required licence texts/notices before distributing the bundle. |

### Required credits and evidence

- **NSW Spatial Services:** `© State of New South Wales (Spatial Services, a business unit of the Department of Customer Service NSW). For current information go to spatial.nsw.gov.au.` Indicate changes where required by the licence.
- **NSW Electoral Commission:** `© State of New South Wales through the NSW Electoral Commission`, link the CC BY 4.0 licence and indicate modifications for covered material.
- **AEC:** follow the current [AEC Data Download Licence](https://www.aec.gov.au/Electorates/gis/GIS_Data_Download_Data_Licence.htm) derivative-product notice for digital products; preserve the actual accepted terms and source version.
- **ABS:** retain “Based on Australian Bureau of Statistics data” (or “Based on ABS data”) for derived material, with a link to the source and the applicable licence. Confirm the DataPack-specific readme for the files actually used.
- **OpenStreetMap:** retain visible “© OpenStreetMap contributors” linked to its copyright/licence page, as the current map code does.

## Release gates from this audit

1. Record exact source rows, source file names, release dates and licences from both embedded workbook Sources sheets. Those sheets could not be inspected using the connected GitHub file reader because it does not return binary workbook contents.
2. Verify and record acceptance of the AEC download licence, exact boundary dataset/date, and the required notices in the public digital product and workbook.
3. Resolve distribution rights and vintages for the supplied Mosaic/Helix material; keep it out of the public bundle unless rights are documented.
4. Confirm the exact NSW Suburb layer’s item-level terms; the site now links to the NSW Spatial Services and NSWEC attributions from the map.
5. The site now has a Leaflet/SheetJS notice and links to their licences; include local copies of the licence texts and verify upstream notices before distribution.
6. Retain the DataPack licensing README/acquisition record and confirm its licence matches the methodology’s CC BY 4.0 statement.
7. In production, test dataset links, the reconstructed national workbook and digest, direct NSW workbook download, live map attribution, and upload privacy/network behaviour.

## Audit disposition

The repository-level source review is complete for the files and provider terms available here. A visible non-commercial-use statement and source/software notice page are present. **Licence sign-off is not complete** because the full AEC derivative-product notice/acceptance record, supplied segmentation rights, DataPack package licence record, exact NSW layer terms, local software licence texts, and workbook source sheets remain unresolved. The site being publicly deployed does not clear these gates.

## Production follow-up — 2026-12-04

The current public site, [locus.jesicat.online](https://locus.jesicat.online), returned HTTP 200. Vercel reported a READY production deployment from `Jesi-Jemison/locus`, branch `main`, commit `ee2e8d887754a1228bf738be965057f14d0c48b3`; that matched the GitHub default branch head at review time.

A live browser review confirmed the map, locality search, all five theme choices, a Newtown SAL profile and the Sydney - City and Inner South SA4 profile. It found horizontal overflow in the profile view at a 390 px viewport. The public page still labels the product “Private workspace.”

The 2026-12-04 review did **not** retest workbook downloads, upload network/privacy behaviour, keyboard/screen-reader accessibility, or GitHub-to-Vercel automatic deployment. These remain open runtime checks. The audit's data redistribution and software notice gates above also remain open; production availability is not licence approval.

## Scope boundary

This checkpoint documents what is in Git, what public source-provider terms say, and the limited production checks listed above. It does not change site code, data, deployment configuration, DNS, or the current published site.

## Verification update — 2026-12-13

- PR #3 fixed the 390 px profile table overflow. On its Vercel preview, the page remained within a 390 px viewport and the wide table scrolled inside its own panel. The merged fix is live on the production alias.
- Preview download checks passed: NSW workbook downloaded at 11,251,365 bytes; reconstructed Australia workbook at 27,024,583 bytes with SHA-256 matching the manifest (053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597). These were preview checks; production download retesting remains open.
- A controlled merge to main produced a READY Vercel production deployment, confirming the GitHub-to-Vercel deployment path.
- A synthetic one-row CSV was loaded in the preview Business lists UI and appeared as one pending record. The file input handler reads the selected file via browser-side arrayBuffer(). A full network trace and session-cleanup check were not completed, so the browser-only privacy statement remains unverified.
- All source/licence gates in the audit above remain open until supporting source notices, terms, permissions, and vintages are recorded. In particular: AEC derivative-product notice and acceptance evidence; Mosaic/Helix redistribution rights and vintage; ABS DataPack product licence; exact NSW layer terms; workbook notices; and bundled third-party licence texts.

## Shared places pilot assets

| Asset | Provenance and rights | Release evidence |
| --- | --- | --- |
| [Sydney Wikidata extract](../data/places/sydney-wikidata.csv) | Manually selected structured label and coordinate facts from Q54489 and Q690242. CC0-1.0. Category and region labels added by Locus. | Import 1, Jesicat Platform. Reviewed 14 December 2026. |
| [Sydney v1 catalogue](../data/places/sydney-v1.json) | Exported canonical UUIDs with source date, provider IDs, licence and attribution. | Two records. Shared database RLS and role denials verified. |


## Verification update — 2026-12-14

- Production Australia workbook download succeeded at 27,024,583 bytes. Its SHA-256 (`053bcbf3d4e4eaa0a3295a9fe3372d42101bbdbd388d4dbd20c4e99d6f5fd597`) matched the manifest.
- Production NSW workbook download succeeded at 11,251,365 bytes.
- A template-valid synthetic CSV loaded in the production Business lists UI as one pending record. No real user or business data was used.
- The available browser inspection API did not expose a network/resource trace. The browser-only upload privacy statement and session cleanup therefore remain unverified.
- Merged PR #4 adds a separate Places catalogue and two-record Sydney Wikidata snapshot, with its PR reporting migration, RLS/grant and fixture checks on the existing Jesicat Platform. The connected Supabase account exposed only Quiver on this review; do not use Quiver for Locus. Reconcile access to the claimed Platform project before further database changes.
- The data licence/reuse gates in this audit remain open until their required notices, terms, permissions, and source vintages are recorded. PR #4's CC0 pilot records do not clear unrelated atlas data rights.
