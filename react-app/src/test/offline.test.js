import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { buyFromRadar, sellPosition } from "../domain/trading.js";
import { createStorageAdapter } from "../persistence/storage.js";
import { canReachHost, createOnlineAction, hostedShellUrl } from "../services/connectivity.js";

const scope = "https://example.test/ManaSpec/react-spike/";
const prefix = `manaspec-shell:${scope}:`;
const current = `${prefix}current`;
const old = `${prefix}previous`;
const sibling = "manaspec-shell:https://example.test/ManaSpec/:previous";
const build = { version: "current", assets: ["assets/app.js", "assets/PriceHistory.js"] };

function workerHarness(source) {
  const handlers = new Map();
  const entries = new Map();
  const cacheNames = new Set([old, sibling, "unrelated"]);
  const downloaded = [];
  let disconnected = false;
  let quotaExceeded = false;
  let claimed = false;
  let retired = false;
  let skipping = false;
  let response = new Response("current release");
  const fetch = async request => {
    if (disconnected) throw new TypeError("network unavailable");
    downloaded.push(request.url);
    return response;
  };
  const caches = {
    open: async name => {
      cacheNames.add(name);
      return {
        addAll: async requests => {
          const responses = await Promise.all(requests.map(fetch));
          if (quotaExceeded) throw new DOMException("cache quota exceeded", "QuotaExceededError");
          requests.forEach((request, index) => {
            assert.equal(request.cache, "reload");
            assert.equal(request.credentials, "omit");
            entries.set(request.url, responses[index]);
          });
        },
        match: async request => entries.get(request.url ?? request),
      };
    },
    keys: async () => [...cacheNames],
    delete: async name => cacheNames.delete(name),
  };
  const self = {
    addEventListener: (type, handler) => handlers.set(type, handler),
    clients: { claim: async () => { claimed = true; } },
    registration: { scope, unregister: async () => { retired = true; } },
    skipWaiting: async () => { skipping = true; },
  };
  runInNewContext(source, { AbortSignal, BUILD: build, caches, fetch, Request, self, URL });
  return {
    entries, downloaded, cacheNames,
    setDisconnected: value => { disconnected = value; },
    failQuota: () => { quotaExceeded = true; },
    useResponse: value => { response = value; },
    status: () => ({ claimed, retired, skipping }),
    dispatch(type, request) {
      let result;
      handlers.get(type)?.({
        request,
        respondWith: promise => { result = promise; },
        waitUntil: promise => { result = promise; },
      });
      return result;
    },
  };
}

test("worker opens the cached entry and lazy modules while offline and leaves non-shell requests alone", async () => {
  const worker = workerHarness(await readFile(new URL("../../tools/offline-worker.js", import.meta.url), "utf8"));
  await worker.dispatch("install");
  assert.deepEqual(worker.downloaded, [scope + "index.html", ...build.assets.map(path => scope + path)]);
  assert.equal(worker.status().skipping, false);
  await worker.dispatch("activate");
  assert.equal(worker.status().claimed, true);
  assert.deepEqual([...worker.cacheNames].sort(), [current, sibling, "unrelated"].sort());
  const online = new Response("rollback", { status: 200 });
  worker.useResponse(online);
  assert.equal(await worker.dispatch("fetch", { method: "GET", url: scope, mode: "navigate" }), online);
  worker.setDisconnected(true);
  const cachedEntry = worker.entries.get(scope + "index.html");
  for (const url of [scope, scope + "index.html", scope + "#/radar", scope + "index.html#/positions"]) {
    assert.equal(await worker.dispatch("fetch", { method: "GET", url, mode: "navigate" }), cachedEntry);
  }
  assert.equal(await worker.dispatch("fetch", { method: "GET", url: scope + build.assets[1], mode: "cors" }), worker.entries.get(scope + build.assets[1]));
  for (const url of [
    "https://api.scryfall.com/cards/search?q=Black+Lotus",
    "https://example.test/ManaSpec/recovery/",
    scope + "notes.html#/radar",
    scope + "?mode=recovery#/positions",
    scope + "app-shell.webmanifest",
    scope + "portfolio-backup.json",
    scope + "assets/private.html",
  ]) assert.equal(worker.dispatch("fetch", { method: "GET", url, mode: "navigate" }), undefined);
  assert.equal(worker.dispatch("fetch", { method: "POST", url: scope + build.assets[0], mode: "cors" }), undefined);
});

test("failed cache installation leaves the previous scope cache available", async () => {
  const worker = workerHarness(await readFile(new URL("../../tools/offline-worker.js", import.meta.url), "utf8"));
  worker.failQuota();
  await assert.rejects(worker.dispatch("install"), { name: "QuotaExceededError" });
  assert.equal(worker.entries.size, 0);
  assert.deepEqual(worker.status(), { claimed: false, retired: false, skipping: false });
  assert.equal(worker.cacheNames.has(old), true);
});

test("rollback retires only its own scope and never intercepts a request", async () => {
  const worker = workerHarness(await readFile(new URL("../../../tools/retire-react-offline-worker.js", import.meta.url), "utf8"));
  await worker.dispatch("install");
  await worker.dispatch("activate");
  assert.deepEqual(worker.status(), { claimed: true, retired: true, skipping: true });
  assert.deepEqual([...worker.cacheNames], [sibling, "unrelated"]);
  assert.equal(worker.dispatch("fetch", { method: "GET", url: scope, mode: "navigate" }), undefined);
});

test("host reachability excludes cached, foreign and failed responses", async () => {
  assert.equal(hostedShellUrl(new URL(scope + "index.html#/positions")).href, scope);
  assert.equal(hostedShellUrl(new URL("file:///ManaSpec/index.html")), null);
  const base = new URL(scope);
  let online = true;
  let checks = 0;
  const probe = async (url, options) => {
    checks++;
    assert.equal(url.href, scope + "app-shell.webmanifest");
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert.equal(options.credentials, "omit");
    return Response.json({ name: "ManaSpec" });
  };
  assert.equal(await canReachHost(base, () => online, probe), true);
  online = false;
  assert.equal(await canReachHost(base, () => online, probe), false);
  assert.equal(checks, 1);
  online = true;
  assert.equal(await canReachHost(base, () => online, async () => { throw new TypeError("unreachable"); }), false);
  assert.equal(await canReachHost(base, () => online, async () => new Response("<html>Captive portal</html>")), false);
  assert.equal(await canReachHost(base, () => online, async () => Response.json({ name: "Other" })), false);
  assert.equal(await canReachHost(base, () => online, async () => {
    online = false;
    return Response.json({ name: "ManaSpec" });
  }), false);
});

test("offline plans survive reload while buys and sells require a fresh successful check", async () => {
  const entries = new Map();
  const storage = {
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
    removeItem: key => entries.delete(key),
  };
  const adapter = createStorageAdapter(storage);
  const watched = {
    id: "offline-printing|foil", scryfall_id: "offline-printing", finish: "foil", foil: true,
    name: "Synthetic foil", set_code: "TST", collector_number: "7", currentPrice: null,
  };
  let reachable = false;
  const runOnline = createOnlineAction(async () => reachable, () => true);
  const commit = (record, item, quantity, price, fees) => {
    const state = adapter.loadState();
    const next = record(state, item, quantity, price, fees);
    adapter.saveSlices(Object.fromEntries(Object.entries(next).filter(([key, value]) => value !== state[key])));
  };
  adapter.loadState();
  adapter.saveSlices({ radar: [{ ...watched, entryTarget: 10, plannedQty: 2 }], cash: 100 });
  await assert.rejects(runOnline(() => commit(buyFromRadar, watched, 2, 10)), /Reconnect/);
  const opened = createStorageAdapter(storage).loadState();
  assert.equal(opened.cash, 100);
  assert.equal(opened.transactions.length, 0);
  assert.equal(opened.radar[0].entryTarget, 10);
  assert.equal(opened.radar[0].currentPrice, null);

  reachable = true;
  assert.equal(adapter.loadState().transactions.length, 0, "reconnect never replays a blocked action");
  await runOnline(() => commit(buyFromRadar, watched, 2, 10, { shippingPaid: "0.50" }));
  const position = adapter.loadState().specs[0];
  assert.equal(position.finish, "foil");
  assert.equal(position.qty, 2);
  assert.equal(adapter.loadState().transactions.length, 1);
  reachable = false;
  await assert.rejects(runOnline(() => commit(sellPosition, position, 1, 15)), /Reconnect/);
  assert.equal(adapter.loadState().specs[0].qty, 2);
  assert.equal(adapter.loadState().transactions.length, 1);
});

test("a second confirmation cannot race an in-flight check", async () => {
  const { promise, resolve } = Promise.withResolvers();
  let saves = 0;
  const runOnline = createOnlineAction(() => promise, () => true);
  const first = runOnline(() => { saves++; });
  await assert.rejects(runOnline(() => { saves++; }), /in progress/);
  resolve(true);
  await first;
  assert.equal(saves, 1);
});
