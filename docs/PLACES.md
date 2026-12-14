# Locus place catalogue

Locus owns reusable public place identities, coordinates and source evidence. Elsewhere, Mosh Moth, Go Anywhere, Walk Your World, Host, IRL and Bullet can store the canonical Locus UUID beside their own records. Personal collections, notes, ratings, visits, media and plans stay in the app that owns them.

## Sydney pilot

Jesicat Platform migration `20261214025833 locus_places` created a private `locus` schema on 14 December 2026. Import 1 contains two reviewed community-sourced records. The [publisher snapshot](../data/places/sydney-v1.json) contains the database-assigned UUIDs. See [Royal Botanic Gardens](https://www.wikidata.org/wiki/Q54489), [Museum of Contemporary Art Australia](https://www.wikidata.org/wiki/Q690242) and [Wikidata structured data licensing](https://www.wikidata.org/wiki/Wikidata:Licensing). Categories and Sydney area labels are editorial. Coordinates identify places and may differ from entrances. Source date is the review date for this curated extract, and confidence is unknown.

| Source | Import policy |
| --- | --- |
| Overture Places | Next regional data source. Filter the release in DuckDB before importing. Separate source/licence sets and carry original field provenance and notices. Places release licences can include CDLA-Permissive-2.0 and Apache-2.0. The pilot does not ingest or redistribute Overture. [Places guide](https://docs.overturemaps.org/guides/places/) |
| OpenStreetMap | Downloaded regional extracts only. Before approval, review ODbL obligations and keep the OSM-derived dataset separate pending review of any database combination. [Copyright and licence](https://www.openstreetmap.org/copyright) |
| Wikidata | Curated structured facts or filtered downloads. Keep QIDs and attribution. Exclude images and article text, which have separate terms. No live SPARQL requests from apps. [Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing) |
| Australian Government, NSW heritage and cultural datasets | Verify release-specific licence, attribution and any geographic sensitivity before an import. Prefer official downloadable distributions. |
| Venue, destination, manual and user-owned | Review documented permission before sharing facts. Keep personal content and restricted exports outside Locus. |

Additional recurring API spend is AUD $0. Refresh is operator-run. Bound each input to 100 MiB and each manifest and export to 5,000 records. Before adding larger regions, measure schema size and shared plan headroom with `pg_total_relation_size` and check database egress and storage in the Platform dashboard.

## Prepare and validate

Use UTF-8 CSV or JSON row arrays with `external_id,name,longitude,latitude,category,area,confidence`. Category, area and confidence may be missing. GeoJSON point FeatureCollections use `[longitude, latitude]` and `external_id` or a feature ID. KML point placemarks require explicit IDs. XML entities, remote links and archive extraction are unsupported. For normalised local GeoParquet or Parquet use the same columns with WGS84 decimal longitude and latitude. The CLI uses the optional DuckDB Python package for that format.

For native Overture Places, use the [official DuckDB filtering workflow](https://docs.overturemaps.org/getting-data/duckdb/) to project a dated release locally. First filter `bbox` to Greater Sydney and review the release's `sources` entries. Project the point bounding box to explicit latitude and longitude and extract `id` and `names.primary` into the normalised columns. Split the batch by reviewed attribution/licence requirements before using the importer. Retain the original release manifest and applicable notice files. Only release fields whose provenance and reuse rights are established.

```sh
python scripts/prepare_places.py data/places/sydney-wikidata.csv \
  --bbox 150.5 -34.3 151.6 -33.3 --provider wikidata \
  --release sydney-wikidata-2026-12-14 --source-date 2026-12-14 \
  --licence CC0-1.0 --attribution 'Wikidata contributors' \
  --source-url https://www.wikidata.org/wiki/Wikidata:Licensing > batch.json
```

Use `--category` and `--area` to narrow an import. Counts go to stderr. Review rejected rows before using `--allow-invalid`. Exact repeated provider rows coalesce and conflicting duplicates fail. Before ingesting a second provider, inspect name and proximity candidates. Pass `--crosswalk` with reviewed source ID to Locus UUID matches. Omit ambiguous entries from the publishable set until reviewed. Existing provider IDs retain their UUID. Ingest replays return the original import ID and stale source dates cannot overwrite newer observations. Snapshot selection uses recorded confidence, then source freshness, then provider and ID for consistent ties.

## Ingest and publish

Run as the database owner through the existing authorised Platform connection. Pass the contents of the manifest as a JSONB parameter to `select locus.ingest_places($1)`. Inspect import history and compare observation counts before publishing. Check geographic bounds and attribution. Export the one JSON value from `select locus.place_snapshot(150.5,-34.3,151.6,-33.3)`. The v1 result includes the place UUID, source identifier, source URL, licence, attribution, release date and optional confidence. A `truncated` flag means additional rows existed. Reject a truncated export for this pilot. For wider coverage publish bounded region-specific copies. Only reviewed licensed facts enter a published snapshot.

The schema has RLS enabled and no API role access. The v1 snapshot is the reuse contract. Each consuming app can serve its approved copy from its own origin without posting the map centre or private search terms. When a service interface becomes necessary, verify a scoped read contract and explicit authorisation before exposing one. The existing Locus area atlas remains the separate source for Census geography.

Keep the prior approved snapshot for recovery. Restore that file to roll back consumer discovery while leaving stable IDs and audit evidence in the database. Corrections can use a new bounded import. Do not drop the catalogue schema while a consumer stores its IDs.

## Maps

MapLibre can use PMTiles through a protocol adapter. A regional archive must have documented redistribution terms, complete credits for tiles, style, fonts and sprites, HTTPS range support and a funded-by-existing-capacity hosting plan. Validate transfer size, cache and egress before enabling it. The current Elsewhere map draws markers and clusters without requesting external tiles. Existing Locus area-map behaviour is covered by its own release checks. See [MapLibre PMTiles example](https://maplibre.org/maplibre-gl-js/docs/examples/pmtiles-source-and-protocol/) and [OSMF tile usage policy](https://operations.osmfoundation.org/policies/tiles/).
