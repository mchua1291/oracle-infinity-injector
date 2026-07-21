# Contributing

Thank you for helping improve the Oracle Infinity Demo Tag Injector.

## Before opening a change

- Do not include real account GUIDs, tag IDs, credentials, customer payloads,
  cookies, identifiers, HAR files, or production screenshots.
- Preserve explicit authorization and duplicate-event protections.
- Do not change view/click semantics or commerce parameters without current
  Oracle documentation and regression coverage.
- Keep Oracle Unity CDP separate from Unity Behavioral Intelligence terminology.

## Local development

```powershell
git clone https://github.com/mchua1291/oracle-infinity-injector.git
cd oracle-infinity-injector
npm ci
npm run check
```

Load the repository root from `chrome://extensions` with Developer mode enabled.

## Validate

```bash
npm test
npm run check
```

Run the complete check before opening a pull request. Browser-facing changes
must also be exercised in Chrome or explicitly identified as unverified.

## Pull requests

- Describe the user-visible result and why the change is needed.
- Add focused regression coverage for changed behavior.
- Preserve explicit authorization, tag-conflict checks, event ID deduplication,
  and same-origin session boundaries.
- Explain changes to collected data, browser permissions, storage, or page
  behavior.
- Update relevant user, privacy, limitation, QA, and changelog documentation.
- Keep fixtures and screenshots synthetic and free of real CX Tag instances.

For browser changes, also complete the checklist in
[`docs/ubi/IMPLEMENTATION_QA.md`](docs/ubi/IMPLEMENTATION_QA.md).

## Documentation screenshots

`docs/screenshots/harness.html` renders the compiled popup against a synthetic
`chrome` API and example-only account, page, and payload values. Serve the
repository with a local static server, then capture these scenarios:

```text
docs/screenshots/harness.html?scenario=setup
docs/screenshots/harness.html?scenario=ready
docs/screenshots/harness.html?scenario=conflict
```

Do not replace the public images with screenshots from a customer site, a real
account, or a production inspection session.

## Distribution-only limitation

The current snapshot contains compiled extension assets rather than the original
React/TypeScript build project. Avoid broad edits to compiled bundles. A future
source recovery should preserve the current manifest contract and regression
tests.
