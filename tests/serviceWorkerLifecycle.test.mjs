import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const serviceWorker = readFileSync(
  new URL("../background/serviceWorker.js", import.meta.url),
  "utf8",
);

test("tab removal clears session state without touching closed-tab action UI", () => {
  assert.match(
    serviceWorker,
    /chrome\.tabs\.onRemoved\.addListener\(e=>\{void chrome\.storage\.session\.remove\(v\(e\)\)\.catch\(te\)\}\)/,
  );
  assert.doesNotMatch(
    serviceWorker,
    /chrome\.tabs\.onRemoved\.addListener\([^\n]*\by\(e\)/,
  );
});

test("asynchronous tab updates always handle rejected promises", () => {
  assert.match(
    serviceWorker,
    /chrome\.tabs\.onUpdated\.addListener\(\(e,t\)=>\{void Z\(e,t\)\.catch\(te\)\}\)/,
  );
});

test("closed-tab races are classified without logging tab identifiers", () => {
  assert.match(
    serviceWorker,
    /\^No tab with id\(\?:\:\)\? \\d\+\\\.\?\$/,
  );
  assert.match(
    serviceWorker,
    /console\.error\("Infinity Demo Tag Injector background task failed\."\)/,
  );
});
