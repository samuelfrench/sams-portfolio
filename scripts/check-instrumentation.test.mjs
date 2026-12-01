import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const head = source.match(/<head>([\s\S]*?)<\/head>/)[1];
const tag = head.match(/<script>([\s\S]*?)<\/script>/)[1];

test("head preserves the GA loader and Google verification and points to Fly", () => {
  assert.equal(head.match(/name="google-site-verification"/g).length, 1);
  assert.equal(head.match(/gtag\/js\?id=G-W350TLWYLT/g).length, 1);
  assert.match(head, /rel="canonical" href="https:\/\/sams-portfolio\.fly\.dev\/"/);
});

test("client error events queue only on the Fly host and omit private details", () => {
  for (const hostname of ["sams-portfolio.fly.dev", "samuelfrench.github.io"]) {
    const dataLayer = [];
    const handlers = new Map();
    const window = {
      dataLayer,
      location: { hostname },
      addEventListener: (name, listener) => handlers.set(name, listener),
    };
    runInNewContext(tag, { dataLayer, window });
    if (hostname === "samuelfrench.github.io") {
      assert.equal(handlers.size, 0);
      continue;
    }
    handlers.get("error")({ message: "private fixture" });
    handlers.get("unhandledrejection")({ reason: "private fixture" });
    const events = JSON.parse(JSON.stringify(dataLayer.slice(2).map(entry => Array.from(entry))));
    assert.deepEqual(events, [
      ["event", "JS Error", { event_category: "Error", non_interaction: true }],
      ["event", "Unhandled Rejection", { event_category: "Error", non_interaction: true }],
    ]);
  }
});
