import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const dates = [...snapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 14);
  assert.ok(dates.every((date) => date === "2026-12-09"));

  for (const [champion, lane] of [
    ["lissandra", "mid"], ["xayah", "adc"], ["urgot", "top"], ["nilah", "jungle"], ["poppy", "top"],
  ]) {
    assert.match(snapshots, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }
  for (const rate of [
    "21,23%", "15,23%", "5,93%", "25,47%", "19,14%", "4,11%",
    "11,36%", "8,05%", "6,13%", "40,61%", "11,14%", "17,09%", "7,29%", "4,44%",
  ]) {
    assert.ok(snapshots.includes('["' + rate + '"'), rate);
  }
});
