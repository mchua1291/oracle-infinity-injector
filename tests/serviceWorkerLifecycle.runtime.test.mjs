import assert from "node:assert/strict";
import test from "node:test";

const listeners = new Map();
const removedSessionKeys = [];
const actionCalls = [];
let sessionGetError = null;

const event = (name) => ({
  addListener(listener) {
    listeners.set(name, listener);
  },
});

globalThis.chrome = {
  action: {
    async setBadgeBackgroundColor(details) {
      actionCalls.push(["setBadgeBackgroundColor", details]);
    },
    async setBadgeText(details) {
      actionCalls.push(["setBadgeText", details]);
    },
    async setTitle(details) {
      actionCalls.push(["setTitle", details]);
    },
  },
  runtime: {
    onInstalled: event("runtime.onInstalled"),
    onMessage: event("runtime.onMessage"),
    onStartup: event("runtime.onStartup"),
  },
  scripting: {
    async executeScript() {
      return [];
    },
  },
  storage: {
    session: {
      async clear() {},
      async get() {
        if (sessionGetError) {
          throw sessionGetError;
        }
        return {};
      },
      async remove(key) {
        removedSessionKeys.push(key);
      },
      async set() {},
    },
  },
  tabs: {
    onRemoved: event("tabs.onRemoved"),
    onUpdated: event("tabs.onUpdated"),
  },
};

await import(new URL("../background/serviceWorker.js", import.meta.url));

test("closing a tab removes only its persisted demo session", async () => {
  const onRemoved = listeners.get("tabs.onRemoved");
  assert.equal(typeof onRemoved, "function");

  onRemoved(625343237);
  await new Promise((resolve) => setImmediate(resolve));

  assert.deepEqual(removedSessionKeys, ["injectedTab:625343237"]);
  assert.deepEqual(actionCalls, []);
});

test("a tab-update race handles a missing target without an unhandled rejection", async () => {
  const onUpdated = listeners.get("tabs.onUpdated");
  assert.equal(typeof onUpdated, "function");

  const loggedMessages = [];
  const originalConsoleError = console.error;
  console.error = (message) => loggedMessages.push(message);
  sessionGetError = new Error("No tab with id: 625343237.");

  try {
    onUpdated(625343237, { status: "loading" });
    await new Promise((resolve) => setImmediate(resolve));
  } finally {
    sessionGetError = null;
    console.error = originalConsoleError;
  }

  assert.deepEqual(loggedMessages, []);
});
