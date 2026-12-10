import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const dates = [...currentSnapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 130);
  assert.ok(dates.every((date) => date === "2026-12-09"));

  for (const [champion, lane] of [
    ["lissandra", "mid"], ["xayah", "adc"], ["urgot", "top"], ["poppy", "top"],
    ["garen", "top"],
    ["annie", "mid"],
    ["alistar", "support"],
    ["aurelion-sol", "mid"],
    ["blitzcrank", "support"],
    ["chogath", "jungle"],
    ["chogath", "top"],
    ["darius", "top"],
    ["darius", "jungle"],
    ["ekko", "jungle"],
    ["ekko", "mid"],
    ["fiora", "top"],
    ["jhin", "adc"],
    ["jinx", "adc"],
    ["lee-sin", "jungle"],
    ["graves", "jungle"],
    ["gwen", "jungle"],
    ["gwen", "top"],
    ["mordekaiser", "top"],
    ["ahri", "mid"],
    ["kaisa", "adc"],
    ["reksai", "jungle"],
    ["fizz", "jungle"],
    ["fizz", "mid"],
    ["yunara", "adc"],
    ["vladimir", "mid"],
    ["vladimir", "top"],
    ["zyra", "support"],
    ["zyra", "mid"],
    ["zed", "jungle"],
    ["zed", "mid"],
    ["braum", "support"],
    ["smolder", "adc"],
    ["smolder", "top"],
    ["thresh", "support"],
    ["amumu", "jungle"],
    ["kassadin", "mid"],
    ["kayle", "top"],
    ["khazix", "jungle"],
    ["kogmaw", "adc"],
    ["leona", "support"],
    ["lillia", "jungle"],
    ["lulu", "support"],
    ["malphite", "support"],
    ["malphite", "top"],
    ["master-yi", "jungle"],
    ["milio", "support"],
    ["nami", "support"],
    ["nasus", "top"],
    ["nautilus", "support"],
    ["nautilus", "top"],
    ["nidalee", "jungle"],
    ["norra", "mid"],
    ["nunu-and-willump", "jungle"],
    ["olaf", "jungle"],
    ["olaf", "top"],
    ["ornn", "top"],
    ["ornn", "support"],
    ["pantheon", "jungle"],
    ["aurora", "mid"],
    ["irelia", "top"],
    ["jayce", "top"],
    ["jayce", "mid"],
    ["rakan", "support"],
    ["senna", "support"],
    ["sion", "top"],
    ["syndra", "mid"],
    ["samira", "adc"],
    ["soraka", "support"],
    ["rell", "support"],
    ["taliyah", "mid"],
    ["sylas", "jungle"],
    ["sylas", "mid"],
    ["sylas", "top"],
    ["miss-fortune", "adc"],
    ["hwei", "mid"],
    ["hwei", "support"],
    ["tristana", "adc"],
    ["tryndamere", "jungle"],
    ["tryndamere", "top"],
    ["viego", "jungle"],
    ["yuumi", "support"],
    ["camille", "top"],
    ["karma", "support"],
    ["kayn", "jungle"],
    ["corki", "adc"],
    ["draven", "adc"],
    ["evelynn", "jungle"],
    ["yone", "top"],
    ["yone", "mid"],
    ["yone", "jungle"],
    ["sona", "support"],
    ["fiddlesticks", "jungle"],
    ["hecarim", "jungle"],
    ["jarvan-iv", "jungle"],
    ["kennen", "top"],
    ["kennen", "mid"],
    ["pyke", "support"],
    ["zilean", "support"],
    ["rumble", "top"],
    ["ryze", "mid"],
    ["seraphine", "support"],
    ["velkoz", "mid"],
    ["velkoz", "support"],
    ["vi", "jungle"],
    ["kindred", "jungle"],
    ["dr-mundo", "top"],
    ["dr-mundo", "jungle"],
    ["gnar", "top"],
    ["heimerdinger", "mid"],
    ["ksante", "top"],
    ["orianna", "mid"],
    ["rengar", "jungle"],
    ["skarner", "jungle"],
    ["warwick", "jungle"],
    ["xin-zhao", "jungle"],
    ["ziggs", "mid"],
  ]) {
    assert.match(currentSnapshots, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }

  for (const rate of [
    "20,62%", "9,77%", "8,48%", "8,43%", "5,75%", "21,75%", "11,08%", "7,59%",
    "44,37%", "7,79%", "3,74%", "11,13%", "10,17%", "8,76%", "13,60%", "12,76%",
    "27,39%", "19,53%", "7,69%", "20,17%", "9,5%", "7,42%", "43,51%", "6,57%",
    "6,42%", "21,23%", "15,23%", "5,93%", "25,47%", "19,14%", "4,11%", "11,36%",
    "8,05%", "6,13%", "17,09%", "7,29%", "4,44%", "16,08%", "2,71%", "2,36%",
    "10,75%", "6,59%", "5,79%", "44,83%", "12,26%", "3,29%", "50,23%", "10,63%",
    "3,78%", "14,84%", "8,26%", "4,52%", "45,8%", "9,07%", "5,55%", "20,02%",
    "19,66%", "8,53%", "16,86%", "10,82%", "7,34%", "7,36%", "39,21%", "6,58%",
    "32,87%", "8,13%", "7,19%", "18,77%", "14,31%", "2,63%", "25,15%", "14,38%",
    "9,46%", "23,25%", "13,52%", "8%", "45,19%", "4,49%", "22,95%", "10,37%",
    "24,99%", "11,5%", "7,57%", "44,23%", "10,04%", "7,44%", "28,92%", "14,82%",
    "4,2%", "14,24%", "13,98%", "8,66%", "7,23%", "6,49%", "9,51%", "15,01%",
    "7,17%", "41,06%", "10,88%", "3,57%", "25,34%", "5,47%", "4,8%", "15,63%",
    "16,73%", "11,33%", "11,05%", "17,48%", "10,01%", "9,26%", "18,48%", "6,91%",
    "24,66%", "7,52%", "6,65%", "14,29%", "10,35%", "7,43%", "17,98%", "7,73%",
    "5,62%", "44,9%", "2,97%", "2,44%", "31,02%", "7,39%", "2,75%", "25,03%",
    "5,25%", "4,99%", "10,89%", "19,94%", "18,53%", "9,65%", "9,33%", "7,8%",
    "40,12%", "7,54%", "6,1%", "34,43%", "6,82%", "61,32%", "5,48%", "4,6%",
    "22,5%", "5,26%", "38,05%", "14,48%", "3,82%", "14,1%", "12,46%", "6,97%",
    "22%", "12,34%", "6,35%", "32,61%", "22,61%", "6,3%", "20,35%", "10,58%",
    "5,27%", "16,21%", "3,12%", "18,28%", "14,18%", "13,55%", "9,6%", "18,96%",
    "14,63%", "6,76%", "26,6%", "5,08%", "3,33%", "31,71%", "6,44%", "3,02%",
    "37,88%", "22,79%", "5,44%", "25,21%", "7,48%", "19,7%", "17,73%", "5,78%",
    "14,69%", "4,32%", "14,94%", "13,8%", "10,33%", "22,04%", "4%", "39,6%",
    "19,55%", "2,45%", "16,68%", "15,93%", "11,02%", "8,89%", "8,85%", "5,11%",
    "32,18%", "12,35%", "3,19%", "20,86%", "5,33%", "3,9%", "21,67%", "8,34%",
    "2,99%", "19,32%", "8,64%", "5,3%", "10,72%", "10,53%", "9,18%", "5,35%",
    "27,64%", "14,32%", "12,67%", "8,35%", "6,28%", "12,49%", "11,49%", "3,72%",
    "9,79%", "6,85%", "24,28%", "5,74%", "10%", "9,75%", "7,37%", "8,12%",
    "7,03%", "23,35%", "19,5%", "17,34%", "41,19%", "23,74%", "4,46%", "15,58%",
    "12,89%", "10,13%", "16,67%", "13,87%", "10,17%", "36,37%", "11,29%", "3,1%",
    "21,8%", "20,45%", "6,35%", "20,53%", "10,41%", "6,78%", "15,63%", "6,62%",
    "6,24%", "18,62%", "16,32%", "8,35%", "30,58%", "12,82%", "5,57%", "14,48%",
    "8,24%", "7,43%", "24,7%", "8,33%", "4,67%", "26,66%", "8,06%", "5,68%",
    "41,46%", "16,03%", "6,17%", "28,46%", "25,99%", "9,77%", "7,23%", "20,37%",
    "9,36%", "6%", "11,42%", "7,02%", "5,5%", "12,21%", "8,26%", "6,48%",
    "7,62%", "20,04%", "16,87%", "16,83%", "19,84%", "9,6%", "4,65%", "8,89%",
    "29,75%", "21,76%", "11,51%", "6,65%", "21,77%", "6,27%", "5,31%", "18,5%",
    "11,02%", "7,84%", "21,07%", "13,02%", "10,55%", "19,93%", "11,55%", "9,13%",
    "19,13%", "15,25%", "7,91%", "22,62%", "8,82%", "6,07%", "48,01%", "3,48%",
    "3,29%", "34%", "4,38%", "3,39%", "28,1%", "5,53%", "3,63%", "22,18%",
    "8,28%", "7,23%", "14,36%", "13,79%", "12,42%", "27,99%", "12,37%", "4,66%",
    "13,02%", "17,73%", "10,44%", "3,84%", "11,02%", "52,55%", "5,06%", "3,72%",
    "21,89%", "7,62%", "6,16%", "24,2%", "20,43%", "5,76%"  ]) {
    assert.ok(currentSnapshots.includes('["' + rate + '"'), rate);
  }
});

test("stale 7.3h role rows are quarantined with source provenance", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const active = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const quarantine = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[1];
  assert.ok(quarantine, "quarantine export is present");
  const entries = [...quarantine.matchAll(/capturedDate: "([^"]+)",\n    sourceDate: "([^"]+)", sourcePatch: "([^"]+)",\n    champion: "([^"]+)", lane: "([^"]+)", source: "([^"]+)",/g)];
  assert.equal(entries.length, 48);
  assert.equal(new Set(entries.map(([, , , , champion]) => champion)).size, 30);
  const roleKeys = new Set();
  for (const [, capturedDate, sourceDate, sourcePatch, champion, lane, source] of entries) {
    assert.equal(capturedDate, "2026-12-09");
    assert.ok(sourceDate <= capturedDate);
    assert.match(source, /^https:\/\/wrchina\.gg\//);
    assert.ok(sourcePatch !== "7.3h" || sourceDate < "2026-12-09", `${champion} ${lane} has a post-release 7.3h source date`);
    const key = `${champion}|${lane}`;
    assert.equal(roleKeys.has(key), false, `duplicate quarantine role: ${key}`);
    roleKeys.add(key);
    assert.doesNotMatch(active, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }
  const blocks = [...quarantine.matchAll(/    cores: \[\n([\s\S]*?)\n    \],\n  \},/g)];
  assert.equal(blocks.length, 48);
  const coreRowCount = blocks.reduce((count, [, block]) => count + [...block.matchAll(/^\s+\["[^"]+", "[^"]+"/gm)].length, 0);
  assert.equal(coreRowCount, 144);
});




test("Wukong and Volibear quarantine reasons match the captured block dates", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const quarantine = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[1];
  assert.ok(quarantine, "quarantine export is present");
  const rows = [...quarantine.matchAll(/capturedDate: "([^"]+)",\n    sourceDate: "([^"]+)", sourcePatch: "([^"]+)",\n    champion: "(wukong|volibear)", lane: "(top|jungle)", source: "([^"]+)",\n    reason: "([^"]+)",/g)];
  assert.equal(rows.length, 4);
  for (const [, capturedDate, sourceDate, sourcePatch, champion, lane, source, reason] of rows) {
    assert.equal(capturedDate, "2026-12-09");
    assert.equal(sourceDate, "2026-12-03");
    assert.equal(sourcePatch, "7.3h");
    assert.equal(reason, "The verified Diamond+ role block is dated 2026-12-03, before the 7.3h release.");
    assert.doesNotMatch(reason, /2026-12-08/);
    assert.match(source, /^https:\/\/wrchina\.gg\//);
    assert.ok(["top", "jungle"].includes(lane), champion);
  }
});

test("ranked core snapshots do not repeat unordered item trios per role and date", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const blockPattern = /  \{\n    date: "([^"]+)",\n    champion: "([^"]+)", lane: "([^"]+)", source: "[^"]+",\n    cores: \[\n([\s\S]*?)\n    \],\n  \},/g;
  const rowPattern = /^\s+\["([^"]+)", "([^"]+)"(?:, (\[[^\]]*\]))?\],?$/gm;
  const seen = new Set();
  const blockKeys = new Set();
  let blockCount = 0;
  let totalRowCount = 0;

  for (const [, date, champion, lane, coreBlock] of snapshots.matchAll(blockPattern)) {
    blockCount += 1;
    const blockKey = [date, champion, lane].join("|");
    assert.equal(blockKeys.has(blockKey), false, `duplicate snapshot block: ${blockKey}`);
    blockKeys.add(blockKey);

    let rowCount = 0;
    for (const [, , items, rawItemIds] of coreBlock.matchAll(rowPattern)) {
      rowCount += 1;
      const ids = rawItemIds ? [...rawItemIds.matchAll(/"([^"]+)"|null/g)].map(([, id]) => id ?? null) : [];
      const itemKeys = ids.length === 3 && ids.every(Boolean)
        ? ids
        : items.split(/\s+\+\s+/).map((item) => item.normalize("NFKC").toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim());
      assert.equal(itemKeys.length, 3, `expected three items for ${champion} ${lane}: ${items}`);
      const signature = itemKeys.sort().join("|");
      const key = [date, champion, lane, signature].join("|");
      assert.equal(seen.has(key), false, `duplicate unordered trio for ${champion} ${lane} ${date}: ${items}`);
      seen.add(key);
    }
    assert.ok(rowCount >= 2 && rowCount <= 3, `unexpected core row count for ${champion} ${lane}: ${rowCount}`);
    totalRowCount += rowCount;
  }

  assert.equal(blockCount, 130);
  assert.equal(new Set([...snapshots.matchAll(blockPattern)].map(([, , champion]) => champion)).size, 106);
  assert.equal(totalRowCount, 388);
});
