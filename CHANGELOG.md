# Changelog

All notable changes to this project will be documented here.

## Unreleased

### Added

- Prepared public-facing documentation and sanitized screenshot tooling.
- Added public-release regression checks and GitHub validation workflow.

### Changed

- Renamed the publication package to `oracle-infinity-injector`.
- Aligned GitHub contribution, issue, dependency, CI, security, and release
  conventions with `mchua1291/oracle-infinity-inspector`.

### Security

- Removed the embedded default Oracle Infinity account/tag destination.
- Added repository-wide checks that reject non-synthetic CX Tag destinations,
  customer identifiers, Oracle email addresses, and machine-local user paths.

## 0.3.2 - 2026-07-21

- Added editable synthetic page-view and commerce-event templates.
- Added exact payload preview, per-event authorization, and document-scoped event
  ID deduplication.
- Added same-origin session persistence and explicit clean-stop workflow.
- Prevented an unhandled `No tab with id` rejection during tab cleanup and update
  races.
- Added packaged-bundle lifecycle tests and troubleshooting guidance.
