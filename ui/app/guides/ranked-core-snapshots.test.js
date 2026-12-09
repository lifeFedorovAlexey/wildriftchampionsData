import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const dates = [...snapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 44);
  assert.ok(dates.every((date) => date === "2026-12-09"));

  for (const [champion, lane] of [
    ["lissandra", "mid"], ["xayah", "adc"], ["urgot", "top"], ["nilah", "jungle"], ["poppy", "top"],
    ["garen", "top"],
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
  ]) {
    assert.match(snapshots, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }
  for (const rate of [
    "21,23%", "15,23%", "5,93%", "25,47%", "19,14%", "4,11%",
    "11,36%", "8,05%", "6,13%", "40,61%", "11,14%", "17,09%", "7,29%", "4,44%",
    "16,08%", "2,71%", "2,36%", "10,75%", "6,59%", "5,79%", "44,83%", "12,26%", "3,29%", "50,23%", "10,63%", "7,75%", "14,84%", "8,26%", "4,52%", "16,78%", "9,29%", "8,77%", "45,8%", "9,07%", "6,54%", "20,02%", "19,66%", "8,53%", "16,86%", "10,82%", "7,34%", "7,07%", "5,92%", "3,85%", "21,14%", "8,01%", "7,36%", "20,08%", "19,19%", "5,09%", "39,21%", "8,46%", "6,58%", "32,87%", "8,13%", "7,19%", "18,77%", "14,31%", "3,28%", "25,15%", "18,19%", "14,38%", "23,25%", "13,52%", "8%", "45,19%", "7,19%", "4,49%", "22,95%", "13,52%", "10,37%", "24,99%", "11,5%", "7,57%", "23,39%", "13,12%", "4,94%", "46,75%", "5,54%", "4,43%", "44,23%", "10,04%", "7,44%", "28,92%", "14,82%", "4,2%", "19,44%", "17,38%", "5,58%", "14,24%", "13,98%", "6,58%", "8,66%", "7,23%", "6,49%", "13,61%", "6,43%", "5,22%", "10,46%", "9,61%", "6,98%", "23,83%", "12,09%", "9,51%"
  ]) {
    assert.ok(snapshots.includes('["' + rate + '"'), rate);
  }
});
