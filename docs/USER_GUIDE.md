# User guide

This guide covers the complete workflow for the unofficial Oracle Infinity Demo
Tag Injector. Use it only for authorized demonstrations with an approved CX Tag.

## 1. Install the unpacked extension

Open `chrome://extensions`, enable **Developer mode**, select **Load unpacked**,
and choose the folder containing `manifest.json`.

Reload the extension from this page whenever local files change.

## 2. Prepare the demonstration

Before opening the injector:

1. Use an approved non-production Infinity account and tag when possible.
2. Confirm that you may modify and collect data from the target page.
3. Open the target page's DevTools.
4. Enable Network recording and **Preserve log**.
5. Start any approved Infinity inspection or QA capture before injection.

## 3. Supply a CX Tag URL

![Validated tag URL and authorization controls](images/01-injector-overview.jpg)

Paste only a complete HTTPS `src` URL—not a `<script>` element or JavaScript.
The accepted form is:

```text
https://d.oracleinfinity.io/infy/acs/account/{accountGuid}/js/{tagId}/odc.js
```

An optional query string may identify an approved tag environment. The extension
rejects other hosts, credentials, ports, fragments, malformed paths, and unsafe
path segments.

## 4. Review preflight status

The Current page card reports:

- whether the active page is supported;
- the target hostname;
- whether the selected or another Infinity loader is present;
- whether `window.ORA` is visible; and
- whether a same-origin demo session is armed.

If another loader or `window.ORA` is detected, the extension blocks injection by
default. Override only when the duplicate-tag risk is intentional and understood.

![Existing Infinity implementation warning](images/03-existing-tag-warning.jpg)

## 5. Authorize and inject

Read the data-transmission disclosure, select the authorization checkbox, and
choose **Inject and keep active**.

Possible results include:

| Result | Meaning |
|---|---|
| Selected tag already present | Successful no-op; existing tag is preserved |
| Demo tag already present | The extension already inserted this tag |
| Tag loaded | The script emitted a load event |
| Load unconfirmed | No load/error event arrived before timeout |
| Resource load error | The script element emitted an error event |
| Conflict blocked | Existing Infinity evidence prevented injection |
| Page policy blocked | CSP, Trusted Types, or another policy rejected the operation |

A load event does not prove collection. Confirm `odc.js` and the expected
`dcs.gif` requests separately.

## 6. Understand the initial page view

The extension inspects the loaded Infinity configuration:

- If automatic page-view behavior appears active, it does not send another
  initial view.
- If Tag Manager/manual behavior appears active, it sends one marked
  `ORA.view()` for that extension-injected document.
- If another Infinity implementation was intentionally overridden, the extension
  skips its initial view to reduce duplicate traffic.

## 7. Same-origin persistence

After a successful or pending injection attempt, the tab is armed. Each full
same-origin page load can re-inject the selected tag. A cross-origin navigation,
tab close, browser restart, extension reload, or Stop ends the session.

The toolbar badge shows the current state:

- `DEMO`: active;
- `WAIT`: waiting for the next eligible document;
- `?`: load result unconfirmed; or
- `!`: attention required.

## 8. Send a synthetic event

![Synthetic event template and editable commerce values](images/02-synthetic-events.jpg)

When the exact selected tag is present:

1. Choose a template.
2. Replace every example identity and commerce value.
3. Preserve the ordering of semicolon-delimited line-item fields.
4. Review the exact JSON payload.
5. Create a new event ID if this represents a new business event.
6. Confirm authorization for that exact payload.
7. Select **Send** once.
8. Verify the marked request using `wt.demo_event_id` and `wt.demo_source`.

The extension blocks repeat submission of the same generated event ID in the
current document, but it cannot recall transmitted data.

![Exact payload preview and one-time send authorization](images/04-payload-authorization.jpg)

## 9. Attribute unexpected requests

The injector's deliberate event contains:

```text
wt.demo_source=Infinity Demo Tag Injector
wt.demo_event_id=demo-...
```

Requests without those markers may come from the selected tag's automatic
plugins, another tag, the page, or another integration. Compare `wt.dl`, `wt.ev`,
the markers, and plugin-specific fields before changing code or suppressing data.

## 10. Stop the demonstration

Select **Stop with clean reload**, then confirm. This disarms the extension and
reloads the active page. It does not delete storage or undo data already created
by an executed CX Tag.

## 11. Troubleshoot

See [Oracle Infinity troubleshooting](ubi/TROUBLESHOOTING.md) for resource-load,
CSP, blocker, and lifecycle diagnostics.
