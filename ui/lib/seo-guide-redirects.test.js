import assert from "node:assert/strict";
import test from "node:test";
import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server.js";
import config from "../next.config.ts";

const origin = "https://wildriftallstats.ru";
const aliases = [
  ["nunu", "nunu-and-willump"],
  ["leesin", "lee-sin"],
  ["masteryi", "master-yi"],
  ["twistedfate", "twisted-fate"],
];

function route(path) {
  return unstable_getResponseFromNextConfig({ url: origin + path, nextConfig: config });
}

test("legacy guide aliases redirect permanently and retain query values", async () => {
  for (const [alias, canonical] of aliases) {
    const params = "?role=jungle&utm_source=yandex";
    const response = await route(`/guides/${alias}${params}`);
    assert.equal(response.status, 308, alias);
    assert.equal(response.headers.get("location"), `${origin}/guides/${canonical}${params}`, alias);
  }
});

test("canonical guides, child paths, and unrelated routes do not redirect", async () => {
  const unchanged = [
    ...aliases.map(([, canonical]) => `/guides/${canonical}`),
    "/guides",
    "/guides/nunu/extra",
    "/guides/masteryi-extra",
    "/patch-notes/7.3h",
  ];
  for (const path of unchanged) {
    const response = await route(path);
    assert.equal(response.headers.get("location"), null, path);
    assert.equal(response.status, 200, path);
  }
});
