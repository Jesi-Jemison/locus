#!/usr/bin/env python3
"""Prepare a bounded, reviewable Locus import without network requests."""
import argparse
import csv
from datetime import date
import hashlib
import json
import math
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit
import uuid
import xml.etree.ElementTree as ET

MAX_BYTES = 100 * 1024 * 1024
MAX_ROWS = 5000


def point_features(features):
    for feature in features:
        props = feature.get("properties") or {}
        geometry = feature.get("geometry") or {}
        coordinates = geometry.get("coordinates") or []
        if geometry.get("type") != "Point" or len(coordinates) < 2:
            yield {}
            continue
        yield {
            **props,
            "external_id": props.get("external_id") or feature.get("id"),
            "longitude": coordinates[0],
            "latitude": coordinates[1],
        }


def kml_rows(path):
    raw = path.read_text(encoding="utf-8-sig")
    if re.search(r"<!\s*(?:DOCTYPE|ENTITY)", raw, re.IGNORECASE):
        raise ValueError("KML document types and entities are unsupported")
    for placemark in ET.fromstring(raw).findall(".//{*}Placemark"):
        point = placemark.findtext("{*}Point/{*}coordinates", default="")
        coords = point.strip().split(",")
        yield {
            "external_id": placemark.get("id"),
            "name": placemark.findtext("{*}name"),
            "longitude": coords[0],
            "latitude": coords[1] if len(coords) > 1 else None,
        }


def source_rows(path, bbox):
    suffix = path.suffix.lower()
    if suffix == ".csv":
        with path.open(encoding="utf-8-sig", newline="") as stream:
            yield from csv.DictReader(stream)
    elif suffix in {".json", ".geojson"}:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
        if isinstance(data, dict) and data.get("type") == "FeatureCollection":
            yield from point_features(data["features"])
        elif isinstance(data, list):
            yield from data
        else:
            raise ValueError("Expected a row array or a GeoJSON FeatureCollection")
    elif suffix == ".kml":
        yield from kml_rows(path)
    elif suffix in {".parquet", ".geoparquet"}:
        # Normalised local GeoParquet has explicit WGS84 point coordinates.
        # See the runbook for projection from native Overture files.
        import duckdb

        with duckdb.connect(config={"enable_external_access": "true"}) as db:
            query = db.execute(
                """select * from read_parquet(?)
                where longitude between ? and ? and latitude between ? and ?""",
                [str(path.resolve()), bbox[0], bbox[2], bbox[1], bbox[3]],
            )
            columns = [column[0] for column in query.description]
            while chunk := query.fetchmany(256):
                yield from (dict(zip(columns, row)) for row in chunk)
    else:
        raise ValueError(f"Unsupported input format: {suffix}")


def finite_range(value, low, high):
    result = float(value)
    if not math.isfinite(result) or not low <= result <= high:
        raise ValueError("Numeric value outside valid range")
    return result


def field(value, limit, required=False):
    if value is None:
        value = ""
    elif not isinstance(value, (str, int)) or isinstance(value, bool):
        raise ValueError("Expected text or integer")
    value = str(value).strip()
    if len(value) > limit or "\x00" in value or (required and not value):
        raise ValueError("Missing or oversized text field")
    return value


def prepare(path, bbox, categories, areas, crosswalk):
    west, south, east, north = bbox
    if not (-180 <= west < east <= 180 and -90 <= south < north <= 90):
        raise ValueError("Invalid bounding box (west south east north)")
    if path.stat().st_size > MAX_BYTES:
        raise ValueError("Extract a smaller local region first (100 MiB input limit)")
    records = {}
    counts = {"invalid": 0, "filtered": 0, "repeated": 0}
    for raw in source_rows(path, bbox):
        try:
            lon = finite_range(raw["longitude"], -180, 180)
            lat = finite_range(raw["latitude"], -90, 90)
            if not (west <= lon <= east and south <= lat <= north) or (lat == lon == 0):
                counts["filtered"] += 1
                continue
            category = field(raw.get("category"), 160)
            area = field(raw.get("area"), 240)
            if (categories and category.casefold() not in categories) or (
                areas and area.casefold() not in areas
            ):
                counts["filtered"] += 1
                continue
            identity = field(raw.get("external_id"), 256, required=True)
            record = {
                "externalId": identity,
                "name": field(raw.get("name"), 300, required=True),
                "category": category,
                "area": area,
                "latitude": lat,
                "longitude": lon,
            }
            if raw.get("confidence") not in (None, ""):
                record["confidence"] = finite_range(raw["confidence"], 0, 1)
            if identity in crosswalk:
                record["canonicalId"] = str(uuid.UUID(crosswalk[identity]))
        except (AttributeError, KeyError, TypeError, ValueError, OverflowError):
            counts["invalid"] += 1
            continue
        if identity in records:
            if records[identity] != record:
                raise ValueError(f"Conflicting records for provider identifier {identity!r}")
            counts["repeated"] += 1
            continue
        records[identity] = record
        if len(records) > MAX_ROWS:
            raise ValueError("More than 5000 results. Use a smaller region or narrower filters.")
    return [records[key] for key in sorted(records)], counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--bbox", type=float, nargs=4, required=True)
    parser.add_argument("--category", action="append", default=[])
    parser.add_argument("--area", action="append", default=[])
    parser.add_argument("--provider", required=True)
    parser.add_argument("--release", required=True)
    parser.add_argument("--source-date", required=True, type=date.fromisoformat)
    parser.add_argument("--licence", required=True)
    parser.add_argument("--attribution", required=True)
    parser.add_argument("--source-url", required=True)
    parser.add_argument("--crosswalk", type=Path, help="Reviewed JSON mapping of source IDs to Locus UUIDs")
    parser.add_argument("--allow-invalid", action="store_true")
    args = parser.parse_args()
    try:
        source = urlsplit(args.source_url)
        if source.scheme != "https" or not source.hostname or source.username or source.password:
            raise ValueError("Source URL must be an HTTPS URL without credentials")
        if any(character.isspace() for character in args.source_url):
            raise ValueError("Source URL must not contain whitespace")
        if not re.fullmatch(r"[a-z][a-z0-9_-]{1,39}", args.provider):
            raise ValueError("Invalid provider slug")
        crosswalk = json.loads(args.crosswalk.read_text()) if args.crosswalk else {}
        if not isinstance(crosswalk, dict):
            raise ValueError("Expected a crosswalk object")
        crosswalk = {key: str(uuid.UUID(value)) for key, value in crosswalk.items()}
        rows, counts = prepare(
            args.input, args.bbox, {x.casefold() for x in args.category},
            {x.casefold() for x in args.area}, crosswalk,
        )
        print(json.dumps(counts | {"accepted": len(rows)}), file=sys.stderr)
        if not rows or (counts["invalid"] and not args.allow_invalid):
            raise ValueError("No usable rows or invalid input rows require review")
        batch = {
            "provider": args.provider, "release": field(args.release, 120, True),
            "sourceDate": args.source_date.isoformat(), "licence": field(args.licence, 120, True),
            "attribution": field(args.attribution, 1000, True), "sourceUrl": args.source_url,
            "rows": rows,
        }
        encoded = json.dumps(batch, sort_keys=True, ensure_ascii=True).encode()
        print(json.dumps(batch | {"checksum": hashlib.sha256(encoded).hexdigest()}))
    except (OSError, ValueError, TypeError, AttributeError, ImportError, ET.ParseError, csv.Error) as error:
        parser.exit(2, f"{error}\n")


if __name__ == "__main__":
    main()
