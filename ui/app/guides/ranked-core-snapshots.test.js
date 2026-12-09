import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const dates = [...snapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 85);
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
    ["miss-fortune", "adc"],
  ]) {
    assert.match(snapshots, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
  }
  for (const rate of [
    "21,23%", "15,23%", "5,93%", "25,47%", "19,14%", "4,11%",
    "11,36%", "8,05%", "6,13%", "40,61%", "11,14%", "17,09%", "7,29%", "4,44%",
    "17,05%", "8,22%", "7,23%", "15,1%", "15,01%", "5,17%", "16,39%", "14,77%", "6,26%", "13,68%", "7,17%", "5,84%", "41,06%", "10,88%", "3,57%", "25,34%", "5,47%", "4,8%", "15,63%", "7,31%", "4,48%", "16,73%", "11,33%", "11,05%", "17,48%", "10,01%", "9,26%", "18,48%", "15,01%", "6,91%", "24,66%", "7,52%", "6,65%", "14,29%", "10,35%", "7,43%", "17,98%", "7,73%", "5,62%", "44,9%", "19,25%", "4,04%", "31,02%", "10,94%", "7,39%", "25,03%", "6,35%", "5,25%", "12,1%", "11,79%", "10,89%", "15,79%", "12,78%", "11,64%", "19,94%", "18,53%", "7,88%", "9,65%", "9,33%", "7,8%", "40,12%", "7,54%", "6,1%", "34,43%", "7,59%", "6,82%", "61,32%", "5,48%", "4,6%", "22,5%", "15,74%", "5,79%",
    "16,08%", "2,71%", "2,36%", "10,75%", "6,59%", "5,79%", "44,83%", "12,26%", "3,29%", "50,23%", "10,63%", "7,75%", "14,84%", "8,26%", "4,52%", "16,78%", "9,29%", "8,77%", "45,8%", "9,07%", "6,54%", "20,02%", "19,66%", "8,53%", "16,86%", "10,82%", "7,34%", "7,07%", "5,92%", "3,85%", "21,14%", "8,01%", "7,36%", "20,08%", "19,19%", "5,09%", "39,21%", "8,46%", "6,58%", "32,87%", "8,13%", "7,19%", "18,77%", "14,31%", "3,28%", "25,15%", "18,19%", "14,38%", "23,25%", "13,52%", "8%", "45,19%", "7,19%", "4,49%", "22,95%", "13,52%", "10,37%", "24,99%", "11,5%", "7,57%", "23,39%", "13,12%", "4,94%", "46,75%", "5,54%", "4,43%", "44,23%", "10,04%", "7,44%", "28,92%", "14,82%", "4,2%", "19,44%", "17,38%", "5,58%", "14,24%", "13,98%", "6,58%", "8,66%", "7,23%", "6,49%", "13,61%", "6,43%", "5,22%", "10,46%", "9,61%", "6,98%", "23,83%", "12,09%", "9,51%",
    "38,05%", "14,48%", "12,6%", "14,1%", "12,46%", "6,97%", "22%", "12,34%", "6,35%", "32,61%", "22,61%", "6,76%", "20,35%", "10,58%", "5,27%", "39,21%", "16,21%", "4,91%", "18,28%", "14,18%", "13,55%", "24,05%", "13,5%", "9,6%", "58,19%", "6,18%", "5,1%", "18,96%", "14,63%", "6,76%", "26,6%", "12,24%", "5,08%", "22,84%", "11,73%", "3,22%", "31,71%", "16,99%", "6,44%", "45,84%", "7,03%", "4,43%", "24,57%", "20,44%", "6,71%", "37,88%", "22,79%", "5,44%", "25,21%", "7,54%", "7,48%"
  ]) {
    assert.ok(snapshots.includes('["' + rate + '"'), rate);
  }
});
