import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server.js";
import config from "../next.config.ts";

test("favicon serves the existing artwork at its conventional root name and preserves old URLs", async () => {
  const root = new URL("https://wildriftallstats.ru");
  const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url), "utf8");
  assert.match(svg, /<svg\b[^>]+width="120" height="120"/);
  const response = await unstable_getResponseFromNextConfig({
    url: new URL("/icon.svg", root).href,
    nextConfig: config,
  });
  assert.equal(getRewrittenUrl(response), new URL("/favicon.svg", root).href);
});

test("ICO includes a 120px PNG frame first and retains the original 32px fallback", () => {
  const ico = readFileSync(new URL("../app/favicon.ico", import.meta.url));
  assert.equal(ico.readUInt16LE(4), 2);
  assert.deepEqual([ico[6], ico[7], ico[22], ico[23]], [120, 120, 32, 32]);
  const pngOffset = ico.readUInt32LE(18);
  assert.equal(ico.subarray(pngOffset, pngOffset + 8).toString("hex"), "89504e470d0a1a0a");
  assert.deepEqual([ico.readUInt32BE(pngOffset + 16), ico.readUInt32BE(pngOffset + 20)], [120, 120]);
});
