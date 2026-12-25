import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const head = source.match(/<head>([\s\S]*?)<\/head>/)[1];
const tag = head.match(/<script>([\s\S]*?)<\/script>/)[1];

test("head preserves the GA loader and Google verification and points to the domain", () => {
  assert.equal(head.match(/name="google-site-verification"/g).length, 1);
  assert.equal(head.match(/gtag\/js\?id=G-W350TLWYLT/g).length, 1);
  assert.match(head, /rel="canonical" href="https:\/\/samfrenchventures\.com\/"/);
  assert.match(head, /property="og:url" content="https:\/\/samfrenchventures\.com\/"/);
  assert.doesNotMatch(source, /sams-portfolio\.fly\.dev\//);
});

test("client error events queue only on the site hosts and omit private details", () => {
  for (const hostname of ["samfrenchventures.com", "sams-portfolio.fly.dev", "samuelfrench.github.io"]) {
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

test("nginx sends the old and www hosts to the apex and keeps its port out of redirects", () => {
  const conf = readFileSync(new URL("../nginx.conf", import.meta.url), "utf8");
  const map = conf.match(/map \$host \$redirect_to_apex \{([\s\S]*?)\}/)[1];
  const hosts = [...map.matchAll(/^\s*(\S+)\s+1;/gm)].map(match => match[1]);
  assert.deepEqual(hosts, ["sams-portfolio.fly.dev", "www.samfrenchventures.com"]);
  assert.match(conf, /return 301 https:\/\/samfrenchventures\.com\$request_uri;/);
  assert.match(conf, /absolute_redirect off;/);
  const docker = readFileSync(new URL("../Dockerfile", import.meta.url), "utf8");
  for (const file of ["nginx.conf", "404.html", "robots.txt", "sitemap.xml"]) assert.ok(docker.includes(file), file);
});
