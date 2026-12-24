import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";
import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server.js";
import config from "../next.config.ts";

const svg = readFileSync(new URL("../public/favicon.svg", import.meta.url), "utf8");

test("favicon uses the header crest and preserves old URLs", async () => {
  const root = new URL("https://wildriftallstats.ru");
  const crest = readFileSync(new URL("../public/header-crest.svg", import.meta.url), "utf8");
  assert.match(svg, /<svg\b[^>]+width="120" height="120"/);
  const artwork = (source) => source.slice(source.indexOf("<defs>")).replaceAll("\r\n", "\n").trim();
  assert.equal(artwork(svg), artwork(crest));
  const response = await unstable_getResponseFromNextConfig({
    url: new URL("/icon.svg", root).href,
    nextConfig: config,
  });
  assert.equal(getRewrittenUrl(response), new URL("/favicon.svg", root).href);
});

test("ICO contains the crest at search and browser tab sizes", async () => {
  const ico = readFileSync(new URL("../app/favicon.ico", import.meta.url));
  const sizes = [120, 32, 16];
  assert.equal(ico.readUInt16LE(4), sizes.length);
  for (const [i, size] of sizes.entries()) {
    const entry = 6 + i * 16;
    assert.deepEqual([ico[entry], ico[entry + 1]], [size, size]);
    const offset = ico.readUInt32LE(entry + 12);
    const frame = sharp(ico.subarray(offset, offset + ico.readUInt32LE(entry + 8)));
    const { format, width, height } = await frame.metadata();
    assert.deepEqual([format, width, height], ["png", size, size]);
    const expected = await sharp(Buffer.from(svg)).resize(size).raw().toBuffer();
    const actual = await frame.raw().toBuffer();
    const delta = actual.reduce((sum, v, j) => sum + Math.abs(v - expected[j]), 0);
    assert.ok(delta / actual.length < 3, `Unexpected artwork at ${size}px`);
  }
});
