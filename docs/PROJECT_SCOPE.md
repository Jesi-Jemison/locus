# Locus — Project Scope

**Reviewed:** 2026-12-14. The product is already deployed publicly at [locus.jesicat.online](https://locus.jesicat.online). This document describes the current scope and next work; it is not a greenfield build plan.

## Purpose

An interactive Australian geographic and demographic atlas for exploring localities, geography layers and Census area profiles, viewing visitor-supplied business locations, and downloading reference workbooks.

## Existing implementation to preserve

The repository contains a static deployable site in `dist/`, including map layers, demographic files, vendor assets, and downloadable methodology and source notes. Preserve its relative asset paths and directory layout. The site currently has Explore, Area profiles, Business lists, Overlay studio and Data & downloads views, with five selectable themes.

PR #3 fixed the 390 px profile-table overflow. Production workbook downloads passed on 14 Dec. The upload interface describes visitor-supplied business lists as browser-session data; a synthetic CSV loaded in the live UI, but network trace and session cleanup remain unverified.

## Current release-readiness work

The domain and Vercel production deployment are live. The mobile profile overflow and production download checks are complete. Continue the remaining verification in [PROJECT_PLAN.md](PROJECT_PLAN.md): upload network/runtime and session cleanup; other mobile layouts; accessibility/performance; rollback/monitoring; and data/software source gates in [ASSET_INVENTORY.md](ASSET_INVENTORY.md).

## Next product augmentation

Build an area comparison view for two to four selected localities or SA4s. Present comparable Census 2021 measures with clear source labels, denominators and vintage; use percentages only when the denominator supports them; provide graphs, a table and CSV download. Explain partial distributions and multi-response measures rather than implying full population splits.

A later augmentation is a reviewed, source-labelled business directory overlay, initially for Sydney demolishers, developers and civil contractors, with date checked, geography filters and spreadsheet export.

## Conceptual entities

Locality, GeographyLayer, CensusArea, CensusProfile, UserUploadedBusinessLocation (browser-session scope subject to runtime verification), ReferenceWorkbook, SourceMethodology and, for the later directory feature, BusinessOrganisation.

## Accuracy and provenance

Retain source labels, vintage and territorial geographies from bundled source notes. Never label historical figures as current. Do not mix 2021 Census figures with 2026 geography as though they share the same boundary vintage; disclose crosswalks and their limitations.

## Scope boundary

The 14 Dec autonomous execution request authorizes safe development and release work. It does not authorize bypassing data rights, security controls, platform approval, or cost confirmation. The execution pack introduces end-user account integration as new scope; the shared Places catalogue is separate.
