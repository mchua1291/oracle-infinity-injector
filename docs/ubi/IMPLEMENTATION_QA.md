# Implementation QA

Last verified: 2026-07-21

## Local validation

```bash
npm test
npm run check
```

Automated tests must not contact live Oracle endpoints.

## Browser acceptance checklist

- Load the repository root as an unpacked extension.
- Confirm protected pages and unsupported schemes are rejected.
- Confirm malformed, non-HTTPS, wrong-host, credentialed, port-bearing, and
  wrong-path tag URLs are rejected.
- Confirm a valid user-supplied URL displays parsed account and tag fields.
- Confirm exact duplicates are successful no-ops.
- Confirm another Infinity loader requires explicit conflict authorization.
- Confirm the user must authorize injection.
- Confirm same-origin navigation re-injects at most once per document.
- Confirm cross-origin navigation disarms the session.
- Confirm tab close does not log `No tab with id`.
- Confirm Stop disarms and reloads.

## Collection acceptance checklist

- Start Network capture before injection.
- Verify one selected `odc.js` loader per document.
- Verify the expected initial-view behavior for automatic and manual tag modes.
- Verify deliberate events contain `wt.demo_event_id` and `wt.demo_source`.
- Verify view templates use view semantics and cart interactions use click
  semantics as documented.
- Verify correlated commerce values retain ordering and compatible cardinality.
- Verify duplicate event IDs are blocked within a document.
- Verify no real customer identity or production account is used in fixtures.

## Release checklist

- Confirm no default account GUID, tag ID, credentials, HAR, or customer capture
  exists in the repository.
- Confirm screenshots contain only synthetic/example data.
- Confirm manifest, README, changelog, and screenshots match the release.
- Confirm all tests and syntax checks pass.
- Confirm licensing and trademark review is complete before public release.
