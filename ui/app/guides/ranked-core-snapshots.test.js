import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots carry exact source dates and Bard support trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const dates = [...snapshots.matchAll(/^    date: "(\\d{4}-\\d{2}-\\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 10);
  assert.equal(dates.filter((date) => date === "2026-12-09").length, 9);
  assert.equal(dates.filter((date) => date === "2026-12-03").length, 1);
  assert.match(snapshots, /date: "2026-12-03",\\s+champion: "bard", lane: "support", source: "https:\\/\\/wrchina\\.gg\\/c\\/bard\\/"/);
  assert.match(snapshots, /\\["22,06%", "Black Mist Scythe \\+ Lich Bane \\+ Rabadon's Deathcap", \\[null, "lich-bane", "rabadons-deathcap"\\]\\]/);
  assert.match(snapshots, /\\["14,5%", "Black Mist Scythe \\+ Imperial Mandate \\+ Lich Bane"/);
  assert.match(snapshots, /\\["6,98%", "Black Mist Scythe \\+ Lich Bane \\+ Infinity Orb"/);
});
