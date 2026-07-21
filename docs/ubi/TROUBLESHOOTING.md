# Oracle Infinity Demo Tag Injector troubleshooting

Last verified: 2026-07-21

## Product scope

This extension is an unofficial demonstration utility for Oracle Infinity CX Tag
browser collection. In this repository, UBI means Unity Behavioral Intelligence.
Oracle Unity Customer Data Platform is a separate product and is not involved in
this extension's collection flow.

## `Script inserted; resource load error received`

This result means that the extension appended the selected `odc.js` script to the
top-level document, but the browser fired the script element's `error` event. It
does not prove that Oracle received any collection request.

Use an authorized non-production page and account for diagnosis:

1. Select **Stop with clean reload** so a failed session cannot retry on later
   same-origin navigations.
2. Open the target page's DevTools before injection.
3. Enable **Network > Preserve log**, then filter for `odc.js`.
4. Retry once and inspect the request's status and blocked reason.
5. Check the target page's Console for Content Security Policy errors.
6. If `odc.js` loads successfully, filter Network for `dcs.gif` and verify the
   expected non-production collection request.

Common browser evidence includes:

- `ERR_BLOCKED_BY_CLIENT`: an ad or privacy blocker prevented the request.
- A `script-src` refusal: the target page's Content Security Policy blocked the
  Oracle loader. Do not bypass the policy; use an approved test page or have the
  page owner authorize the required source.
- HTTP `403` or `404`: verify the generated account, tag, and environment URL.
- DNS, proxy, TLS, or timeout errors: investigate the relevant network path.

Do not share unsanitized HAR files. Remove account GUIDs, tag IDs, cookies,
visitor identifiers, query values, and customer data first.

## `No tab with id`

This is a Chrome extension lifecycle race, not an Oracle collection response.
Chrome emits `tabs.onRemoved` after the tab has closed. Cleanup must therefore
remove the extension's session state without calling tab-scoped `chrome.action`
methods for that closed tab.

The packaged service worker now:

- performs storage-only cleanup from `tabs.onRemoved`;
- handles the promises started by `tabs.onRemoved` and `tabs.onUpdated`; and
- silently treats only Chrome's known missing-tab race as benign, while retaining
  a generic error for unexpected background failures.

Run the packaged-artifact regression checks with:

```powershell
node --test 'tests\*.test.mjs'
```

## References

- [Oracle CX Tag Tracking Reference](https://docs.oracle.com/en/cloud/saas/marketing/infinity-develop/docs/data_collection/cx_tag_tracking_reference.htm)
- [Verifying and Debugging the Oracle CX Tag](https://docs.oracle.com/en/cloud/saas/marketing/infinity-develop/docs/data_collection/verify_tag.htm)
- [Chrome Tabs API](https://developer.chrome.com/docs/extensions/reference/api/tabs)
- [Chrome Action API](https://developer.chrome.com/docs/extensions/reference/api/action)
