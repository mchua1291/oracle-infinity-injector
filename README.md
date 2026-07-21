# Oracle Infinity Injector

Oracle Infinity Injector contains the **Oracle Infinity Demo Tag Injector**, an
unofficial Manifest V3 Chrome extension for authorized, temporary Oracle
Infinity CX Tag demonstrations. It validates an Oracle Infinity tag URL,
injects the loader into the active top-level page, keeps the demo active across
same-origin navigations, and can send explicitly authorized synthetic events.

> [!WARNING]
> This tool changes the active page and may transmit page, interaction,
> identifier, and configured data to the Oracle Infinity account in the supplied
> tag URL. Use only on pages and accounts you are authorized to test. Prefer an
> approved non-production environment.

![The injector showing a validated example tag and authorization controls](docs/images/01-injector-overview.jpg)

This project is not an official Oracle product. Oracle and Oracle Infinity are
trademarks of Oracle and/or its affiliates.

## What it does

- Accepts only HTTPS CX Tag URLs on `d.oracleinfinity.io` using the documented
  `/infy/acs/account/{accountGuid}/js/{tagId}/odc.js` path.
- Detects an exact tag, another Infinity loader, `window.ORA`, multiple loaders,
  and extension-injected markers before changing the page.
- Requires explicit authorization before injection and before each synthetic
  event.
- Prevents duplicate injection of the selected tag in the current document.
- Re-injects the selected tag after same-origin page loads while the tab remains
  armed.
- Avoids an additional initial page view when the selected tag appears to retain
  automatic page-view behavior.
- Uses `ORA.productReady` when the Infinity API is not ready yet.
- Provides editable page-view and commerce-event examples with an exact payload
  preview.
- Blocks a second submission of the same generated demo event ID in a document.
- Disarms and reloads the tab through **Stop with clean reload**.

## What it does not do

- It does not bypass Content Security Policy, Trusted Types, consent controls,
  browser policy, blockers, or network restrictions.
- It does not prove Oracle collection merely because a script was inserted or an
  `ORA` method was invoked.
- It does not remove cookies, storage, listeners, or data already transmitted by
  an executed tag.
- It does not provide a backend, telemetry service, tenant discovery, or account
  credentials.
- It is not a replacement for a production tag deployment.

## Install from this repository

1. Download the repository or run
   `git clone https://github.com/mchua1291/oracle-infinity-injector.git`.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the repository root—the folder containing `manifest.json`.
6. Pin **Infinity Demo Tag Injector** if desired.

After local changes, return to `chrome://extensions` and select **Reload** for
the extension.

## Quick start

1. Open an authorized, supported `http` or `https` page.
2. Open DevTools and start Network recording before injection.
3. Select the extension.
4. Paste the complete HTTPS `odc.js` URL generated for your approved Oracle
   Infinity account, tag, and environment.
5. Review the parsed destination, account GUID, tag ID, and conflict status.
6. Acknowledge any existing-Infinity warning only if loading both tags is
   intentional.
7. Confirm authorization and select **Inject and keep active**.
8. Verify `odc.js`, then verify the expected `dcs.gif` requests in DevTools or an
   approved Infinity inspection tool.
9. When finished, select **Stop with clean reload**.

The extension intentionally ships without a default account or tag destination.

## Synthetic event templates

Synthetic events become available only when the exact selected tag is present.
Every request includes a generated `wt.demo_event_id`,
`wt.demo_source=Infinity Demo Tag Injector`, an ISO timestamp, page URL, and page
title.

| Template | Method | Commerce event |
|---|---|---|
| Page View | `ORA.view()` | None |
| View Product | `ORA.view()` | `$ViewProduct` / `v` |
| View Category | `ORA.view()` | `$ViewCategory` / `c` |
| Add Product to Cart | `ORA.click()` | `$AddProductToCart` / `a` |
| Remove Product from Cart | `ORA.click()` | `$RemoveProductFromCart` / `r` |
| View Shopping Cart Items | `ORA.view()` | `$ViewShoppingCartItems` / `vc` |
| Checkout | `ORA.view()` | `$Checkout` / `co` |
| Purchase Product | `ORA.view()` | `$Purchase` / `p` |

Review the exact payload and replace all example values before authorizing the
send. Semicolon-delimited commerce fields are positionally correlated; preserve
their order and cardinality.

![Synthetic event template and editable commerce values](docs/images/02-synthetic-events.jpg)

![Exact payload preview and one-time send authorization](docs/images/04-payload-authorization.jpg)

## Safety model

- Injection is limited to the active tab's top frame.
- Protected browser pages and unsupported schemes are rejected.
- Real account GUIDs, tag IDs, credentials, and production endpoints are not
  stored in this repository.
- The selected tag URL may be saved in local extension storage on the user's
  browser; synthetic identity and commerce values are not saved by the extension.
- A tab session ends on Stop, tab close, cross-origin navigation, browser restart,
  or extension reload.
- Analytics failures are reported without interrupting the target page's normal
  workflow.

## Verification and troubleshooting

See the [complete user guide](docs/USER_GUIDE.md) and
[troubleshooting guide](docs/ubi/TROUBLESHOOTING.md).

For Oracle-specific verification, start with the official
[CX Tag Tracking Reference](https://docs.oracle.com/en/cloud/saas/marketing/infinity-develop/docs/data_collection/cx_tag_tracking_reference.htm)
and
[Verifying and Debugging the Oracle CX Tag](https://docs.oracle.com/en/cloud/saas/marketing/infinity-develop/docs/data_collection/verify_tag.htm).

## Development snapshot

This first-publication snapshot contains the deployable Chrome extension bundle
and Node-based regression tests. The original pre-bundle React/TypeScript project
is not present in this workspace. Treat files in `assets/` and
`background/serviceWorker.js` as generated distribution artifacts until the
source project is recovered or reconstructed.

```text
.
├── assets/                    Compiled popup and shared runtime
├── background/                Manifest V3 service worker
├── docs/                      User, UBI, and troubleshooting documentation
├── icons/                     Extension icons
├── tests/                     Node regression checks
├── manifest.json              Chrome extension manifest
└── popup.html                 Popup entry point
```

### Validate locally

Node.js 22 or newer is recommended.

```bash
npm test
npm run check
```

The checks do not contact Oracle endpoints.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Never commit
real account identifiers, customer payloads, cookies, HAR files, credentials, or
production screenshots.

## License status

No open-source license is currently granted for this project. Public
availability of the source does not grant permission to use, modify, or
redistribute it. Contact the repository owner for permission before using the
source or packaged extension outside an authorized evaluation.

This project is an independent demonstration utility and is not an Oracle
product. Oracle and Oracle Infinity are trademarks of Oracle and/or its
affiliates.
