import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const dates = [...snapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 118);
  assert.ok(dates.every((date) => date === "2026-12-09"));

  for (const [champion, lane] of [
    ["lissandra", "mid"], ["xayah", "adc"], ["urgot", "top"], ["nilah", "jungle"], ["poppy", "top"],
    ["garen", "top"],
    ["aatrox", "top"],
    ["aatrox", "jungle"],
    ["akali", "mid"],
    ["akali", "top"],
    ["annie", "mid"],
    ["alistar", "support"],
    ["ashe", "adc"],
    ["aurelion-sol", "mid"],
    ["blitzcrank", "support"],
    ["chogath", "jungle"],
    ["chogath", "top"],
    ["darius", "top"],
    ["darius", "jungle"],
    ["ekko", "jungle"],
    ["ekko", "mid"],
    ["fiora", "top"],
    ["jax", "top"],
    ["jax", "jungle"],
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
    ["mel", "mid"],
    ["fizz", "jungle"],
    ["fizz", "mid"],
    ["yunara", "adc"],
    ["wukong", "top"],
    ["wukong", "jungle"],
    ["brand", "mid"],
    ["brand", "support"],
    ["vladimir", "mid"],
    ["vladimir", "top"],
    ["zyra", "support"],
    ["zyra", "mid"],
    ["zed", "jungle"],
    ["zed", "mid"],
    ["braum", "support"],
    ["galio", "mid"],
    ["galio", "support"],
    ["smolder", "adc"],
    ["smolder", "top"],
    ["rammus", "jungle"],
    ["thresh", "support"],
    ["amumu", "jungle"],
    ["teemo", "top"],
    ["teemo", "mid"],
    ["ezreal", "adc"],
    ["kassadin", "mid"],
    ["kayle", "top"],
    ["khazix", "jungle"],
    ["kogmaw", "adc"],
    ["leona", "support"],
    ["lillia", "jungle"],
    ["lulu", "support"],
    ["lux", "support"],
    ["lux", "mid"],
    ["malphite", "support"],
    ["malphite", "top"],
    ["maokai", "support"],
    ["master-yi", "jungle"],
    ["morgana", "mid"],
    ["morgana", "support"],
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
    ["ambessa", "top"],
    ["ambessa", "jungle"],
    ["aurora", "mid"],
    ["riven", "top"],
    ["riven", "jungle"],
    ["irelia", "top"],
    ["jayce", "top"],
    ["jayce", "mid"],
    ["rakan", "support"],
    ["senna", "support"],
    ["sion", "top"],
    ["syndra", "mid"],
    ["samira", "adc"],
    ["soraka", "support"],
    ["sett", "top"],
    ["sett", "support"],
    ["rell", "support"],
    ["taliyah", "mid"],
    ["sylas", "jungle"],
    ["sylas", "mid"],
    ["sylas", "top"],
    ["miss-fortune", "adc"],
  ]) {
    assert.match(snapshots, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }

  for (const rate of [
    "20,62%", "9,77%", "8,48%", "8,43%", "5,75%", "21,75%", "11,08%", "7,59%",
    "44,37%", "7,79%", "3,74%", "11,13%", "10,17%", "8,76%", "13,60%", "12,76%",
    "27,39%", "19,53%", "7,69%", "20,17%", "9,5%", "7,42%", "43,51%", "6,57%",
    "6,42%", "21,23%", "15,23%", "5,93%", "25,47%", "19,14%", "4,11%", "11,36%",
    "8,05%", "6,13%", "40,61%", "11,14%", "17,09%", "7,29%", "4,44%", "16,08%",
    "2,71%", "2,36%", "10,75%", "6,59%", "5,79%", "44,83%", "12,26%", "3,29%",
    "50,23%", "10,63%", "3,78%", "14,84%", "8,26%", "4,52%", "16,78%", "9,29%",
    "8,77%", "45,8%", "9,07%", "5,55%", "20,02%", "19,66%", "8,53%", "16,86%",
    "10,82%", "7,34%", "7,07%", "3,85%", "2,49%", "21,14%", "8,01%", "7,36%",
    "20,08%", "19,19%", "5,09%", "39,21%", "8,46%", "6,58%", "32,87%", "8,13%",
    "7,19%", "18,77%", "14,31%", "2,63%", "25,15%", "14,38%", "9,46%", "23,25%",
    "13,52%", "8%", "45,19%", "4,49%", "22,95%", "10,37%", "24,99%", "11,5%",
    "7,57%", "23,39%", "13,12%", "3,69%", "46,75%", "5,54%", "3,59%", "44,23%",
    "10,04%", "7,44%", "28,92%", "14,82%", "4,2%", "19,44%", "17,38%", "5,58%",
    "14,24%", "13,98%", "8,66%", "7,23%", "6,49%", "13,61%", "6,43%", "5,22%",
    "10,46%", "9,61%", "6,98%", "23,83%", "12,09%", "9,51%", "17,05%", "8,22%",
    "15,1%", "15,01%", "5,17%", "16,39%", "14,77%", "6,26%", "13,68%", "7,17%",
    "5,84%", "41,06%", "10,88%", "3,57%", "25,34%", "5,47%", "4,8%", "15,63%",
    "7,31%", "4,48%", "16,73%", "11,33%", "11,05%", "17,48%", "10,01%", "9,26%",
    "18,48%", "6,91%", "24,66%", "7,52%", "6,65%", "14,29%", "10,35%", "7,43%",
    "17,98%", "7,73%", "5,62%", "44,9%", "2,97%", "2,44%", "31,02%", "7,39%",
    "2,75%", "25,03%", "5,25%", "4,99%", "12,1%", "11,79%", "10,89%", "15,79%",
    "12,78%", "11,64%", "19,94%", "18,53%", "9,65%", "9,33%", "7,8%", "40,12%",
    "7,54%", "6,1%", "34,43%", "6,82%", "61,32%", "5,48%", "4,6%", "22,5%",
    "5,26%", "38,05%", "14,48%", "3,82%", "14,1%", "12,46%", "6,97%", "22%",
    "12,34%", "6,35%", "32,61%", "22,61%", "6,3%", "20,35%", "10,58%", "5,27%",
    "16,21%", "3,12%", "18,28%", "14,18%", "13,55%", "24,05%", "13,5%", "9,6%",
    "58,19%", "6,18%", "5%", "18,96%", "14,63%", "6,76%", "26,6%", "5,08%",
    "3,33%", "22,84%", "11,73%", "3,22%", "31,71%", "6,44%", "3,02%", "45,84%",
    "4,43%", "4,3%", "24,57%", "20,44%", "6,71%", "37,88%", "22,79%", "5,44%",
    "25,21%", "7,48%", "19,7%", "17,73%", "5,78%", "14,69%", "4,32%", "14,94%",
    "13,8%", "10,33%", "22,04%", "4%", "39,6%", "19,55%", "2,45%", "16,68%",
    "15,93%", "11,02%", "8,89%", "8,85%", "5,11%", "32,18%", "12,35%", "3,19%",
    "20,86%", "5,33%", "3,9%", "21,67%", "8,34%", "2,99%", "19,32%", "8,64%",
    "5,3%", "10,72%", "10,53%", "9,18%", "34,77%", "5,35%", "20,97%", "14,6%",
    "4,85%", "27,64%", "14,32%",
    "25,88%", "6,74%", "30,25%", "12,67%", "11,39%", "8,35%",
    "6,28%", "12,49%", "11,49%", "3,72%", "9,79%", "6,85%",
    "24,28%", "5,74%", "10%", "9,75%", "7,37%", "8,12%",
    "7,03%", "23,35%", "19,5%", "17,34%", "41,19%", "23,74%",
    "4,46%",
    "15,58%",
    "12,89%",
    "10,13%",
    "25,3%",
    "6,05%",
    "2,8%",
    "45,82%",
    "12,03%",
    "3,77%",
    "16,67%",
    "13,87%",
    "10,17%",
    "36,37%",
    "11,29%",
    "3,1%",
    "21,8%",
    "20,45%",
    "6,35%",
    "20,53%",
    "10,41%",
    "6,78%",
    "15,63%",
    "6,62%",
    "6,24%"
  ]) {
    assert.ok(snapshots.includes('["' + rate + '"'), rate);
  }
});

test("ranked core snapshots do not repeat unordered item trios per role and date", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const blockPattern = /  \{\n    date: "([^"]+)",\n    champion: "([^"]+)", lane: "([^"]+)", source: "[^"]+",\n    cores: \[\n([\s\S]*?)\n    \],\n  \},/g;
  const rowPattern = /^\s+\["([^"]+)", "([^"]+)"(?:, (\[[^\]]*\]))?\],?$/gm;
  const seen = new Set();
  const blockKeys = new Set();
  let blockCount = 0;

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
  }

  assert.equal(blockCount, 118);
});
