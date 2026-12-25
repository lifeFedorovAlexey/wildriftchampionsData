import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { countUnverifiedCaptureSlots } from "./capture-icon-counts.js";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const dates = [...currentSnapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 133);
  assert.equal(dates.filter((date) => date === "2026-12-09").length, 110);
  assert.equal(dates.filter((date) => date === "2026-12-10").length, 23);
  assert.ok(dates.every((date) => ["2026-12-09", "2026-12-10"].includes(date)));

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
    ["ezreal", "adc"],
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
    "10,01%", "10,04%", "10,1%", "10,13%", "10,17%", "10,33%", "10,35%",
    "10,37%", "10,39%", "10,41%", "10,44%", "10,49%", "10,53%", "10,55%", "10,58%",
    "10,72%", "10,73%", "10,75%", "10,88%", "10,89%", "11,02%", "11,05%", "11,08%",
    "11,13%", "11,29%", "11,33%", "11,36%", "11,42%", "11,45%", "11,49%", "11,5%",
    "11,51%", "11,55%", "11,85%", "11,93%", "11,95%", "12,21%", "12,34%", "12,35%",
    "12,09%", "12,37%", "12,42%", "12,43%", "12,46%", "12,49%", "12,67%", "12,76%", "12,86%",
    "12,89%", "13,02%", "13,09%", "13,31%", "13,32%", "13,52%", "13,60%", "13,79%",
    "13,8%", "13,87%", "13,9%", "13,98%", "14,1%", "14,24%", "14,29%", "14,32%",
    "14,36%", "14,38%", "14,44%", "14,48%", "14,63%", "14,79%", "14,82%", "14,94%",
    "15,01%", "15,15%", "15,18%", "15,23%", "15,25%", "15,46%", "15,58%", "15,63%",
    "15,93%", "15,95%", "16,21%", "16,31%", "16,35%", "16,67%", "16,68%", "16,73%",
    "16,77%", "16,83%", "16,87%", "17,08%", "17,09%", "17,34%", "17,48%", "17,73%",
    "17,98%", "18%", "18,07%", "18,48%", "18,5%", "18,53%", "18,9%", "18,96%",
    "19,13%", "19,14%", "19,32%", "19,5%", "19,53%", "19,55%", "19,7%", "19,83%",
    "19,84%", "19,93%", "19,94%", "2,34%", "2,44%", "2,45%", "2,75%", "2,85%",
    "2,87%", "2,93%", "2,97%", "2,99%", "20,03%", "20,04%", "20,17%", "20,35%",
    "20,37%", "20,43%", "20,45%", "20,53%", "20,62%", "20,71%", "20,84%", "20,86%",
    "20,93%", "21,07%", "21,13%", "21,23%", "21,64%", "21,67%", "21,75%", "21,76%",
    "21,77%", "21,8%", "21,89%", "22%", "22,04%", "22,18%", "22,4%", "22,5%",
    "22,61%", "22,62%", "22,79%", "22,95%", "23,25%", "23,35%", "23,51%", "23,74%", "23,83%",
    "24,2%", "24,28%", "24,66%", "24,99%", "25,03%", "25,15%", "25,21%", "25,34%",
    "25,42%", "25,47%", "25,54%", "25,99%", "26,6%", "27,39%", "27,64%", "27,99%",
    "28,1%", "28,46%", "28,92%", "29,75%", "3,02%", "3,08%", "3,1%", "3,12%",
    "3,19%", "3,29%", "3,33%", "3,37%", "3,39%", "3,48%", "3,57%", "3,63%",
    "3,72%", "3,79%", "3,82%", "3,84%", "3,9%", "30,92%", "31,02%", "31,04%",
    "31,71%", "32,15%", "32,18%", "32,61%", "33,95%", "34%", "34,43%", "34,81%",
    "36,37%", "36,39%", "37,88%", "38,05%", "39,21%", "39,6%", "4%", "4,09%",
    "4,11%", "4,2%", "4,38%", "4,43%", "4,44%", "4,46%", "4,49%", "4,5%",
    "4,6%", "4,66%", "4,8%", "4,99%", "41,06%", "41,19%", "43,23%",
    "43,51%", "44,23%", "44,9%", "45,19%", "45,45%", "46,34%", "47,8%", "48,01%",
    "5,06%", "5,08%", "5,11%", "5,25%", "5,26%", "5,27%", "5,3%", "5,31%",
    "5,33%", "5,35%", "5,44%", "5,47%", "5,48%", "5,5%", "5,53%", "5,56%",
    "5,62%", "5,74%", "5,75%", "5,76%", "5,78%", "5,79%", "5,93%", "50,63%",
    "52,55%", "6%", "6,07%", "6,12%", "6,13%", "6,16%", "6,24%", "6,25%",
    "6,27%", "6,28%", "6,3%", "6,35%", "6,42%", "6,44%", "6,48%", "6,49%",
    "6,57%", "6,58%", "6,59%", "6,62%", "6,65%", "6,76%", "6,78%", "6,82%",
    "6,85%", "6,91%", "6,97%", "61,32%", "7,02%", "7,03%", "7,04%", "7,09%",
    "7,17%", "7,18%", "7,19%", "7,23%", "7,29%", "7,3%", "7,39%",
    "7,42%", "7,43%", "7,44%", "7,48%", "7,51%", "7,52%", "7,54%", "7,57%",
    "7,59%", "7,62%", "7,68%", "7,69%", "7,73%", "7,79%", "7,8%", "7,83%",
    "7,84%", "7,87%", "7,91%", "7,95%", "8%", "8,04%", "8,05%", "8,12%",
    "8,21%", "8,26%", "8,28%", "8,32%", "8,34%", "8,35%", "8,43%", "8,48%",
    "8,64%", "8,66%", "8,76%", "8,82%", "8,85%", "8,89%", "8,9%", "9,04%",
    "9,1%", "9,13%", "9,18%", "9,26%", "9,36%", "9,41%", "9,43%", "9,46%",
    "9,5%", "9,51%", "9,6%", "9,65%", "9,77%", "9,79%"
  ]) {
    assert.ok(currentSnapshots.includes('["' + rate + '"'), rate);
  }
});



test("2026-12-10 China Diamond+ rows match the verified role blocks", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const freshDates = [...currentSnapshots.matchAll(/^    date: "2026-12-10",$/gm)];
  assert.equal(freshDates.length, 23);
  for (const expected of [
    "    date: \"2026-12-10\",\n    champion: \"garen\", lane: \"top\", source: \"https://wrchina.gg/c/garen/\",\n    cores: [\n      [\"16,35%\", \"Black Cleaver + Hullbreaker + Dead Man's Plate\"],\n      [\"2,85%\", \"Black Cleaver + Hullbreaker + Thornmail\"],\n      [\"2,34%\", \"Black Cleaver + Hullbreaker + Force of Nature\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"ahri\", lane: \"mid\", source: \"https://wrchina.gg/c/ahri/\",\n    cores: [\n      [\"45,45%\", \"Luden's Echo + Lich Bane + Rabadon's Deathcap\"],\n      [\"11,85%\", \"Malignance + Infinity Orb + Rabadon's Deathcap\"],\n      [\"3,37%\", \"Luden's Echo + Malignance + Rabadon's Deathcap\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"kaisa\", lane: \"adc\", source: \"https://wrchina.gg/c/kaisa/\",\n    cores: [\n      [\"50,63%\", \"Kraken Slayer + Guinsoo's Rageblade + Terminus\"],\n      [\"10,73%\", \"Kraken Slayer + Blade of The Ruined King + Guinsoo's Rageblade\"],\n      [\"3,79%\", \"Kraken Slayer + Guinsoo's Rageblade + Runaan's Hurricane\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"jinx\", lane: \"adc\", source: \"https://wrchina.gg/c/jinx/\",\n    cores: [\n      [\"9,65%\", \"The Collector + Stormrazor + Runaan's Hurricane\"],\n      [\"9,41%\", \"Yun Tal Wildarrows + Infinity Edge + Runaan's Hurricane\"],\n      [\"7,68%\", \"The Collector + Yun Tal Wildarrows + Lord Dominik's Regards\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"lee-sin\", lane: \"jungle\", source: \"https://wrchina.gg/c/lee-sin/\",\n    cores: [\n      [\"36,39%\", \"Eclipse + Sundered Sky + Mortal Reminder\"],\n      [\"9,1%\", \"Eclipse + Sundered Sky + Death's Dance\"],\n      [\"8,32%\", \"Youmuu's Ghostblade + Serpent's Fang + Serylda's Grudge\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"nocturne\", lane: \"jungle\", source: \"https://wrchina.gg/c/nocturne/\",\n    cores: [\n      [\"46,34%\", \"Duskblade of Draktharr + The Collector + Lord Dominik's Regards\"],\n      [\"7,69%\", \"Duskblade of Draktharr + The Collector + Mortal Reminder\"],\n      [\"3,08%\", \"Duskblade of Draktharr + Serpent's Fang + Fiendhunter Bolts\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"yunara\", lane: \"adc\", source: \"https://wrchina.gg/c/yunara/\",\n    cores: [\n      [\"16,31%\", \"Stormrazor + Yun Tal Wildarrows + Infinity Edge\"],\n      [\"10,49%\", \"Stormrazor + Runaan's Hurricane + Infinity Edge\"],\n      [\"7,52%\", \"Kraken Slayer + Runaan's Hurricane + Infinity Edge\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"vladimir\", lane: \"mid\", source: \"https://wrchina.gg/c/vladimir/\",\n    cores: [\n      [\"30,92%\", \"Stormsurge + Cosmic Drive + Rabadon's Deathcap\"],\n      [\"8,04%\", \"Stormsurge + Infinity Orb + Rabadon's Deathcap\"],\n      [\"7,18%\", \"Stormsurge + Infinity Orb + Cryptbloom\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"vladimir\", lane: \"top\", source: \"https://wrchina.gg/c/vladimir/\",\n    cores: [\n      [\"18%\", \"Cosmic Drive + Hextech Rocketbelt + Rabadon's Deathcap\"],\n      [\"13,32%\", \"Stormsurge + Cosmic Drive + Rabadon's Deathcap\"],\n      [\"2,87%\", \"Stormsurge + Infinity Orb + Rabadon's Deathcap\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"lulu\", lane: \"support\", source: \"https://wrchina.gg/c/lulu/\",\n    cores: [\n      [\"18,9%\", \"Black Mist Scythe + Ardent Censer + Harmonic Echo\"],\n      [\"13,31%\", \"Bulwark of the Mountain + Ardent Censer + Mikael's Blessing\"],\n      [\"13,09%\", \"Bulwark of the Mountain + Ardent Censer + Knight's Vow\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"tristana\", lane: \"adc\", source: \"https://wrchina.gg/c/tristana/\",\n    cores: [\n      [\"13,9%\", \"Stormrazor + Yun Tal Wildarrows + Infinity Edge\"],\n      [\"8,34%\", \"Stormrazor + Yun Tal Wildarrows + Mortal Reminder\"],\n      [\"7,95%\", \"Kraken Slayer + Guinsoo's Rageblade + Blade of The Ruined King\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"tryndamere\", lane: \"jungle\", source: \"https://wrchina.gg/c/tryndamere/\",\n    cores: [\n      [\"23,51%\", \"Blade of The Ruined King + Stormrazor + Infinity Edge\"],\n      [\"10,1%\", \"Yun Tal Wildarrows + Fiendhunter Bolts + Blade of The Ruined King\"],\n      [\"4,43%\", \"Stormrazor + The Collector + Mortal Reminder\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"tryndamere\", lane: \"top\", source: \"https://wrchina.gg/c/tryndamere/\",\n    cores: [\n      [\"25,42%\", \"Blade of The Ruined King + Mortal Reminder + Stormrazor\"],\n      [\"8,21%\", \"Blade of The Ruined King + Phantom Dancer + Infinity Edge\"],\n      [\"5,47%\", \"Blade of The Ruined King + Stormrazor + Infinity Edge\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"viego\", lane: \"jungle\", source: \"https://wrchina.gg/c/viego/\",\n    cores: [\n      [\"43,23%\", \"Essence Reaver + The Collector + Lord Dominik's Regards\"],\n      [\"15,15%\", \"The Collector + Infinity Edge + Lord Dominik's Regards\"],\n      [\"6,12%\", \"Essence Reaver + The Collector + Mortal Reminder\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"nasus\", lane: \"top\", source: \"https://wrchina.gg/c/nasus/\",\n    cores: [\n      [\"14,79%\", \"Divine Sunderer + Sundered Sky + Serylda’s Grudge\"],\n      [\"7,51%\", \"Sundered Sky + Trinity Force + Thornmail\"],\n      [\"4,09%\", \"Sundered Sky + Trinity Force + Serylda’s Grudge\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"hwei\", lane: \"mid\", source: \"https://wrchina.gg/c/hwei/\",\n    cores: [\n      [\"20,03%\", \"Blackfire Torch + Infinity Orb + Liandry’s Torment\"],\n      [\"15,18%\", \"Blackfire Torch + Rabadon’s Deathcap + Infinity Orb\"],\n      [\"7,87%\", \"Luden’s Echo + Cryptbloom + Rabadon’s Deathcap\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"hwei\", lane: \"support\", source: \"https://wrchina.gg/c/hwei/\",\n    cores: [\n      [\"31,04%\", \"Black Mist Scythe + Blackfire Torch + Horizon Focus\"],\n      [\"12,86%\", \"Black Mist Scythe + Blackfire Torch + Infinity Orb\"],\n      [\"5,56%\", \"Black Mist Scythe + Blackfire Torch + Rabadon’s Deathcap\"],\n    ],\n  },","    date: \"2026-12-10\",\n    champion: \"fizz\", lane: \"jungle\", source: \"https://wrchina.gg/c/fizz/\",\n    cores: [\n      [\"47,8%\", \"Lich Bane + Rabadon's Deathcap + Infinity Orb\"],\n      [\"7,09%\", \"Lich Bane + Stormsurge + Rabadon's Deathcap\"],\n      [\"6,24%\", \"Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass\"],","    date: \"2026-12-10\",\n    champion: \"fizz\", lane: \"mid\", source: \"https://wrchina.gg/c/fizz/\",\n    cores: [\n      [\"20,93%\", \"Lich Bane + Rabadon's Deathcap + Void Staff\"],\n      [\"18,07%\", \"Lich Bane + Rabadon's Deathcap + Infinity Orb\"],\n      [\"8,26%\", \"Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass\"],","    date: \"2026-12-10\",\n    champion: \"reksai\", lane: \"jungle\", source: \"https://wrchina.gg/c/reksai/\",\n    cores: [\n      [\"12,43%\", \"The Collector + Mortal Reminder + Infinity Edge\"],\n      [\"9,43%\", \"Trinity Force + Stridebreaker + Black Cleaver\"],\n      [\"4,2%\", \"Trinity Force + Stridebreaker + Death's Dance\"],"]) {
    assert.ok(currentSnapshots.includes(expected), expected);
  }
});

test("stale 7.3h role rows are quarantined with source provenance", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const active = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const quarantine = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[1];
  assert.ok(quarantine, "quarantine export is present");
  const entries = [...quarantine.matchAll(/capturedDate: "([^"]+)",\n    sourceDate: "([^"]+)", sourcePatch: "([^"]+)",\n    champion: "([^"]+)", lane: "([^"]+)", source: "([^"]+)",/g)];
  assert.equal(entries.length, 47);
  assert.equal(new Set(entries.map(([, , , , champion]) => champion)).size, 29);
  const roleKeys = new Set();
  for (const [, capturedDate, sourceDate, sourcePatch, champion, lane, source] of entries) {
    assert.equal(capturedDate, "2026-12-09");
    assert.ok(sourceDate <= capturedDate);
    assert.match(source, /^https:\/\/wrchina\.gg\//);
    assert.ok(sourcePatch !== "7.3h" || sourceDate < "2026-12-09", `${champion} ${lane} has a post-release 7.3h source date`);
    const key = `${champion}|${lane}`;
    assert.equal(roleKeys.has(key), false, `duplicate quarantine role: ${key}`);
    roleKeys.add(key);
    const activeRole = new RegExp('date: "([^"]+)",\n    champion: "' + champion + '", lane: "' + lane + '"').exec(active);
    if (activeRole) {
      assert.ok(["shyvana|jungle", "talon|jungle"].includes(key), `unexpected active role with stale history: ${key}`);
      assert.ok(activeRole[1] > sourceDate, `active evidence must be newer than quarantined history: ${key}`);
    }
  }
  const blocks = [...quarantine.matchAll(/    cores: \[\n([\s\S]*?)\n    \],\n  \},/g)];
  assert.equal(blocks.length, 47);
  const coreRowCount = blocks.reduce((count, [, block]) => count + [...block.matchAll(/^\s+\["[^"]+", "[^"]+"/gm)].length, 0);
  assert.equal(coreRowCount, 141);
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

  assert.equal(blockCount, 133);
  assert.equal(new Set([...snapshots.matchAll(blockPattern)].map(([, , champion]) => champion)).size, 109);
  assert.equal(totalRowCount, 396);
});

test("Dec 10 WR China coverage matrix preserves exact 144-by-5 reconciliation", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const current = JSON.parse(readFileSync(new URL("../../../research/coverage/wrchina-73h-lane-matrix-2026-12-10.json", import.meta.url), "utf8"));
  const historical = JSON.parse(readFileSync(new URL("../../../research/coverage/wrchina-73h-lane-matrix-2026-12-09.json", import.meta.url), "utf8"));
  assert.equal(current.snapshotDate, "2026-12-10");
  assert.equal(historical.snapshotDate, "2026-12-09");
  assert.equal(current.entries.length, 144);
  assert.equal(current.entries.reduce((sum, entry) => sum + entry.laneChecks.length, 0), 720);
  assert.deepEqual(current.counts, {
    champions: 144,
    championPagesQueried: 140,
    previouslyPublishedChampionsSkipped: 4,
    laneSlots: 720,
    currentLaneSlotsConfirmed: 42,
    staleLaneObservations: 99,
    previouslyPublishedLaneSlotsSkipped: 17,
    otherLaneSlotsUnconfirmed: 562,
    acceptedFullSixItemFiveRuneSpellLoadouts: 0,
  });
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const confirmed = current.entries.flatMap(({ slug, laneChecks }) => laneChecks
    .filter(({ status }) => status === "confirmed_current_7_3h_core_triples")
    .map(({ lane, statsUpdated, rank, region, rows }) => ({ slug, lane, statsUpdated, rank, region, rows })));
  assert.equal(confirmed.length, 42);
  const expectedFreshAdditions = [
    ["senna", "Support", "support", "https://wrchina.gg/c/senna/", [
      [9.78, "9,78%", ["Black Mist Scythe", "Statikk Shiv", "Rapid Firecannon"]],
      [8.98, "8,98%", ["Black Mist Scythe", "Stormrazor", "Hexoptics C44"]],
      [8.88, "8,88%", ["Bulwark of the Mountain", "Iceborn Gauntlet", "Mortal Reminder"]],
    ]],
    ["shyvana", "Jungle", "jungle", "https://wrchina.gg/c/shyvana/", [
      [16.93, "16,93%", ["Trinity Force", "Blade of the Ruined King", "Death’s Dance"]],
      [12.81, "12,81%", ["Kraken Slayer", "Radiant Virtue", "Unending Despair"]],
      [4.91, "4,91%", ["Trinity Force", "Blade of the Ruined King", "Amaranth Twinguard"]],
    ]],
    ["talon", "Jungle", "jungle", "https://wrchina.gg/c/talon/", [
      [16.89, "16,89%", ["Youmuu’s Ghostblade", "Serpent’s Fang", "Serylda’s Grudge"]],
      [10.82, "10,82%", ["Youmuu’s Ghostblade", "Duskblade of Draktharr", "Edge of Night"]],
      [10.33, "10,33%", ["Youmuu’s Ghostblade", "Serpent’s Fang", "Lord Dominik’s Regards"]],
    ]],
  ];
  for (const [slug, lane, snapshotLane, url, rows] of expectedFreshAdditions) {
    const cell = current.entries.find((entry) => entry.slug === slug)
      .laneChecks.find((entry) => entry.lane === lane);
    assert.equal(cell.status, "confirmed_current_7_3h_core_triples");
    assert.equal(cell.observedPatch, "7.3h");
    assert.equal(cell.statsUpdated, "2026-12-10");
    assert.equal(cell.region, "China");
    assert.equal(cell.rank, "Diamond+");
    assert.deepEqual(cell.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
      items: itemsInSourceDisplayOrder,
      share: usageSharePercent,
    })), rows.map(([share, , items]) => ({ items, share })));

    const marker = `date: "2026-12-10",\n    champion: "${slug}", lane: "${snapshotLane}", source: "${url}"`;
    const index = currentSnapshots.indexOf(marker);
    assert.notEqual(index, -1, `missing snapshot block for ${slug} ${lane}`);
    const end = currentSnapshots.indexOf("\n  },", index);
    assert.ok(end > index, `incomplete snapshot block for ${slug}`);
    const block = currentSnapshots.slice(index, end);
    for (const [, pct, items] of rows) {
      assert.ok(block.includes(`["${pct}", "${items.join(" + ")}"]`), `snapshot trio/share mismatch for ${slug}: ${items.join(" + ")}`);
    }
  }
  const expectedStale = [
    ["amumu", "Jungle", "7.3f", "2026-11-26", "2026-11-26"],
    ["jhin", "Duo (ADC)", "7.3f", "2026-11-22", "2026-11-22"],
    ["morgana", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["morgana", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["aatrox", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["darius", "Baron", "7.3f", "2026-12-06", "2026-12-03"],
    ["darius", "Jungle", "7.3f", "2026-12-06", "2026-12-03"],
    ["lux", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["lux", "Support", "7.3f", "2026-12-06", "2026-12-03"],
    ["jax", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["gwen", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["gwen", "Jungle", "7.3f", "2026-12-03", "2026-12-03"],
    ["jayce", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["jayce", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["nautilus", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["nautilus", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["olaf", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["olaf", "Jungle", "7.3f", "2026-12-03", "2026-12-03"],
    ["dr-mundo", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["annie", "Mid", "7.3f", "2026-11-22", "2026-11-22"],
    ["corki", "Duo (ADC)", "7.3f", "2026-12-09", "2026-12-09"],
    ["akshan", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["diana", "Jungle", "7.3f", "2026-12-09", "2026-12-09"],
    ["camille", "Baron", "7.3f", "2026-12-09", "2026-12-09"],
    ["leona", "Support", "7.3f", "2026-12-09", "2026-12-09"],
    ["sion", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["sett", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["sett", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["velkoz", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["velkoz", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["viktor", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["taliyah", "Mid", "7.3f", "2026-12-05", "2026-12-05"],
    ["swain", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["syndra", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["singed", "Baron", "7.3f", "2026-12-09", "2026-12-09"],
    ["twitch", "Jungle", "7.3f", "2026-12-03", "2026-12-03"],
    ["ashe", "Duo (ADC)", "7.3f", "2026-12-08", "2026-12-08"],
    ["blitzcrank", "Support", "7.3f", "2026-12-08", "2026-12-08"],
  ];
  for (const [slug, lane, patch, sourceDate, pageDate] of expectedStale) {
    const entry = current.entries.find((candidate) => candidate.slug === slug);
    const cell = entry.laneChecks.find((candidate) => candidate.lane === lane);
    assert.equal(cell.status, "stale_observation_only");
    assert.equal(cell.observedPatch, patch);
    assert.equal(cell.sourceDate, sourceDate);
    assert.equal(cell.pageStatsUpdatedDate ?? null, pageDate);
    assert.equal(cell.region, "China");
    assert.equal(cell.rank, "Diamond+");
    assert.match(cell.sourceUrl, /^https:\/\/wrchina\.gg\//);
  }
  const seen = new Set();
  for (const { slug, lane, rows } of confirmed) {
    for (const row of rows) {
      const items = row.itemsInSourceDisplayOrder
        .map((item) => item.normalize("NFKC").toLowerCase().replace(/[’‘`]/g, "'").replace(/\\s+/g, " ").trim())
        .sort();
      const key = [slug, lane, items.join("|")].join("|");
      assert.equal(seen.has(key), false, "duplicate unordered evidence trio for " + slug + " " + lane + ": " + items.join(" + "));
      seen.add(key);
    }
  }
  const ireliaBaron = confirmed.find(({ slug, lane }) => slug === "irelia" && lane === "Baron");
  assert.ok(ireliaBaron);
  assert.equal(ireliaBaron.statsUpdated, "2026-12-09");
  assert.equal(ireliaBaron.rank, "Diamond+");
  assert.equal(ireliaBaron.region, "China");
  assert.deepEqual(ireliaBaron.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
    items: itemsInSourceDisplayOrder,
    share: usageSharePercent,
  })), [
    { items: ["Trinity Force", "Blade of The Ruined King", "Death's Dance"], share: 10.89 },
    { items: ["Blade of The Ruined King", "Hullbreaker", "Kraken Slayer"], share: 8.35 },
    { items: ["Blade of The Ruined King", "Hullbreaker", "Terminus"], share: 6.28 },
  ]);
  const ireliaCell = current.entries.find(({ slug }) => slug === "irelia").laneChecks.find(({ lane }) => lane === "Baron");
  assert.equal(ireliaCell.observedPatch, "7.3h");
  assert.equal(ireliaCell.sourceUrl, "https://wrchina.gg/c/irelia/");
  assert.ok(snapshots.includes('champion: "irelia", lane: "top", source: "https://wrchina.gg/c/irelia/'));
  assert.ok(snapshots.includes('["10,89%", "Trinity Force + Blade of The Ruined King + Death\'s Dance"]'));

  const yuumiSupport = confirmed.find(({ slug, lane }) => slug === "yuumi" && lane === "Support");
  assert.ok(yuumiSupport);
  assert.equal(yuumiSupport.statsUpdated, "2026-12-09");
  assert.equal(yuumiSupport.rank, "Diamond+");
  assert.equal(yuumiSupport.region, "China");
  assert.deepEqual(yuumiSupport.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
    items: itemsInSourceDisplayOrder,
    share: usageSharePercent,
  })), [
    { items: ["Black Mist Scythe", "Ardent Censer", "Harmonic Echo"], share: 28.46 },
    { items: ["Black Mist Scythe", "Diadem of Songs", "Ardent Censer"], share: 25.99 },
    { items: ["Black Mist Scythe", "Ardent Censer", "Mikael's Blessing"], share: 9.77 },
  ]);
  const yuumiCell = current.entries.find(({ slug }) => slug === "yuumi").laneChecks.find(({ lane }) => lane === "Support");
  assert.equal(yuumiCell.observedPatch, "7.3h");
  assert.equal(yuumiCell.sourceUrl, "https://wrchina.gg/c/yuumi/");
  assert.ok(snapshots.includes('champion: "yuumi", lane: "support", source: "https://wrchina.gg/c/yuumi/'));
  assert.ok(snapshots.includes('["9,77%", "Black Mist Scythe + Ardent Censer + Mikael’s Blessing"]'));
  const ezrealAdc = confirmed.find(({ slug, lane }) => slug === "ezreal" && lane === "Duo (ADC)");
  assert.ok(ezrealAdc);
  assert.equal(ezrealAdc.statsUpdated, "2026-12-09");
  assert.equal(ezrealAdc.rank, "Diamond+");
  assert.equal(ezrealAdc.region, "China");
  assert.deepEqual(ezrealAdc.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
    items: itemsInSourceDisplayOrder,
    share: usageSharePercent,
  })), [
    { items: ["Muramana", "Trinity Force", "Serylda's Grudge"], share: 23.83 },
    { items: ["Muramana", "Essence Reaver", "Mortal Reminder"], share: 12.09 },
    { items: ["Muramana", "Trinity Force", "Mortal Reminder"], share: 9.51 },
  ]);
  const ezrealCell = current.entries.find(({ slug }) => slug === "ezreal").laneChecks.find(({ lane }) => lane === "Duo (ADC)");
  assert.equal(ezrealCell.observedPatch, "7.3h");
  const sorakaSupport = confirmed.find(({ slug, lane }) => slug === "soraka" && lane === "Support");
  assert.ok(sorakaSupport);
  assert.equal(sorakaSupport.statsUpdated, "2026-12-09");
  assert.equal(sorakaSupport.rank, "Diamond+");
  assert.equal(sorakaSupport.region, "China");
  assert.deepEqual(sorakaSupport.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
    items: itemsInSourceDisplayOrder,
    share: usageSharePercent,
  })), [
    { items: ["Black Mist Scythe", "Diadem of Songs", "Harmonic Echo"], share: 15.58 },
    { items: ["Black Mist Scythe", "Diadem of Songs", "Ardent Censer"], share: 12.89 },
    { items: ["Bulwark of the Mountain", "Harmonic Echo", "Ardent Censer"], share: 10.13 },
  ]);
  const sorakaCell = current.entries.find(({ slug }) => slug === "soraka").laneChecks.find(({ lane }) => lane === "Support");
  assert.equal(sorakaCell.observedPatch, "7.3h");
  assert.equal(sorakaCell.sourceUrl, "https://wrchina.gg/?champ=10097");
  assert.equal(current.entries.find(({ slug }) => slug === "soraka").pageReason, null);
  assert.ok(snapshots.includes('champion: "soraka", lane: "support", source: "https://wrchina.gg/?champ=10097"'));
  const dravenDuo = confirmed.find(({ slug, lane }) => slug === "draven" && lane === "Duo (ADC)");
  assert.ok(dravenDuo);
  assert.equal(dravenDuo.statsUpdated, "2026-12-09");
  assert.equal(dravenDuo.rank, "Diamond+");
  assert.equal(dravenDuo.region, "China");
  assert.deepEqual(dravenDuo.rows.map(({ itemsInSourceDisplayOrder, usageSharePercent }) => ({
    items: itemsInSourceDisplayOrder,
    share: usageSharePercent,
  })), [
    { items: ["Essence Reaver", "The Collector", "Infinity Edge"], share: 19.84 },
    { items: ["The Collector", "Essence Reaver", "Lord Dominik's Regards"], share: 9.6 },
  ]);
  assert.match(dravenDuo.rows[1].note, /6\.89%.*omit.*do not sum/);
  const dravenEntry = current.entries.find(({ slug }) => slug === "draven");
  assert.equal(dravenEntry.currentBuildStatus, "partial_current_core_triples");
  assert.equal(dravenEntry.pageReason, null);
  const dravenCell = dravenEntry.laneChecks.find(({ lane }) => lane === "Duo (ADC)");
  assert.equal(dravenCell.status, "confirmed_current_7_3h_core_triples");
  assert.equal(dravenCell.observedPatch, "7.3h");
  const dravenSnapshot = currentSnapshots.match(/  \{\n    date: "2026-12-09",\n    champion: "draven", lane: "adc", source: "https:\/\/wrchina\.gg\/c\/draven\/",\n    cores: \[\n([\s\S]*?)\n    \],\n  \},/);
  assert.ok(dravenSnapshot);
  assert.equal([...dravenSnapshot[1].matchAll(/^\s+\["/gm)].length, 2);
  assert.match(dravenSnapshot[1], /19,84%.*Essence Reaver \+ The Collector \+ Infinity Edge/);
  assert.match(dravenSnapshot[1], /9,6%.*The Collector \+ Essence Reaver \+ Lord Dominik’s Regards/);
  assert.doesNotMatch(dravenSnapshot[1], /4,65%|Mortal Reminder/);
  const renektonBaron = confirmed.find(({ slug, lane }) => slug === "renekton" && lane === "Baron");
  assert.deepEqual(renektonBaron.rows.map(({ usageSharePercent }) => usageSharePercent), [13.6, 12.76]);
  assert.match(renektonBaron.rows[1].note, /6.94%.*omit.*do not sum/);
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-10").length, 23);
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-09").length, 19);
  assert.ok(confirmed.every(({ rank, region, rows }) =>
    rank === "Diamond+" && region === "China" && rows.length >= 2 && rows.every(({ itemsInSourceDisplayOrder, usageSharePercent }) =>
      itemsInSourceDisplayOrder.length === 3 && Number.isFinite(usageSharePercent))));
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


test("active ranked cores retain baseline keys and agree with role-level evidence", () => {
  const text = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const matrix = JSON.parse(readFileSync(new URL("../../../research/coverage/wrchina-73h-lane-matrix-2026-12-10.json", import.meta.url), "utf8"));
  const active = text.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const laneMap = { Baron: "top", Jungle: "jungle", Mid: "mid", "Duo (ADC)": "adc", Support: "support" };
  const normalize = (item) => item.normalize("NFKC").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const blocks = new Map();
  const blockPattern = /date: "([^"]+)",\s*champion: "([^"]+)", lane: "([^"]+)", source: "([^"]+)",\s*cores: \[([\s\S]*?)\n    \],/g;
  for (const [, date, champion, lane, url, body] of active.matchAll(blockPattern)) {
    const key = champion + "|" + lane;
    assert.ok(!blocks.has(key), "duplicate active role: " + key);
    const rows = [...body.matchAll(/^\s*\["(\d+(?:,\d+)?%)",\s*"([^"]+)"/gm)].map(([, pct, items]) => [
      Number(pct.slice(0, -1).replace(",", ".")), items.split(" + ").map(normalize),
    ]);
    assert.ok(rows.length >= 2 && rows.length <= 3);
    blocks.set(key, { date, url, rows });
  }
  const baseline = ["ahri|mid","alistar|support","amumu|jungle","annie|mid","aurelion-sol|mid","aurora|mid","blitzcrank|support","braum|support","camille|top","chogath|jungle","chogath|top","corki|adc","darius|jungle","darius|top","dr-mundo|jungle","dr-mundo|top","draven|adc","ekko|jungle","ekko|mid","evelynn|jungle","ezreal|adc","fiddlesticks|jungle","fiora|top","fizz|jungle","fizz|mid","garen|top","gnar|top","graves|jungle","gwen|jungle","gwen|top","hecarim|jungle","heimerdinger|mid","hwei|mid","hwei|support","irelia|top","janna|support","jarvan-iv|jungle","jayce|mid","jayce|top","jhin|adc","jinx|adc","kaisa|adc","karma|support","kassadin|mid","katarina|mid","kayle|top","kayn|jungle","kennen|mid","kennen|top","khazix|jungle","kindred|jungle","kogmaw|adc","ksante|top","lee-sin|jungle","leona|support","lillia|jungle","lissandra|mid","lulu|support","malphite|support","malphite|top","master-yi|jungle","milio|support","miss-fortune|adc","mordekaiser|top","nami|support","nasus|top","nautilus|support","nautilus|top","nidalee|jungle","nocturne|jungle","norra|mid","nunu-and-willump|jungle","olaf|jungle","olaf|top","orianna|mid","ornn|support","ornn|top","pantheon|jungle","poppy|top","pyke|support","rakan|support","reksai|jungle","rell|support","renekton|top","rengar|jungle","rumble|top","ryze|mid","samira|adc","senna|support","seraphine|support","shyvana|jungle","sion|top","skarner|jungle","smolder|adc","smolder|top","sona|support","soraka|support","sylas|jungle","sylas|mid","sylas|top","syndra|mid","taliyah|mid","talon|jungle","thresh|support","tristana|adc","tryndamere|jungle","tryndamere|top","twisted-fate|mid","urgot|top","varus|adc","vayne|adc","vayne|top","velkoz|mid","velkoz|support","vex|mid","viego|jungle","vi|jungle","vladimir|mid","vladimir|top","warwick|jungle","xayah|adc","xin-zhao|jungle","yone|jungle","yone|mid","yone|top","yunara|adc","yuumi|support","zed|jungle","zed|mid","ziggs|mid","zilean|support","zyra|mid","zyra|support"];
  for (const key of baseline) assert.ok(blocks.has(key), "baseline role removed without explicit review: " + key);
  const evidenceText = text.split("export const rankedCoreSnapshotEvidence:")[1];
  assert.ok(evidenceText);
  const evidence = new Map([...evidenceText.matchAll(/^\s*"([^"]+)": "([^"]+)",$/gm)].map(([, key, value]) => [key, value]));
  assert.deepEqual([...evidence.keys()].sort(), [...blocks.keys()].sort());
  const counts = new Map();
  let priorCount = 0;
  let candidateCount = 0;
  for (const entry of matrix.entries) {
    assert.deepEqual(entry.laneChecks.map(({ lane }) => lane).sort(), Object.keys(laneMap).sort());
    for (const cell of entry.laneChecks) {
      const key = entry.slug + "|" + laneMap[cell.lane];
      counts.set(cell.status, (counts.get(cell.status) || 0) + 1);
      const block = blocks.get(key);
      const isConfirmed = cell.status === "confirmed_current_7_3h_core_triples";
      if (isConfirmed) {
        assert.ok(block, "confirmed role absent: " + key);
        assert.equal(block.date, cell.statsUpdated);
        assert.equal(block.url, cell.sourceUrl);
        assert.equal(cell.region, "China");
        assert.equal(cell.rank, "Diamond+");
        assert.deepEqual(block.rows, cell.rows.map((row) => [row.usageSharePercent, row.itemsInSourceDisplayOrder.map(normalize)]), key);
      }
      if (block) {
        const expected = isConfirmed ? "confirmed" : cell.prEvidence ? "prior_pr_evidence" :
          cell.status === "stale_observation_only" ? "historical_observation" :
          cell.status === "skipped_previously_published" ? "published_unrechecked" : "unconfirmed";
        assert.equal(evidence.get(key), expected, key);
      }
      if (cell.prEvidence) {
        priorCount += 1;
        assert.equal(cell.prEvidence.pr, 231);
        assert.equal(cell.prEvidence.matchWindowVerified, false);
        assert.equal(block.date, cell.prEvidence.claimedSourceDate);
        assert.equal(block.url, cell.prEvidence.sourceUrl);
        assert.deepEqual(block.rows, cell.prEvidence.rows.map((row) => [row.usageSharePercent, row.itemsInSourceDisplayOrder.map(normalize)]));
      }
      if (cell.candidateEvidence) {
        candidateCount += 1;
        assert.equal(cell.candidateEvidence.pr, 274);
        assert.equal(cell.candidateEvidence.status, "unmerged_pr_pending_independent_source_check");
        assert.equal(isConfirmed, false, "unmerged candidate promoted: " + key);
      }
    }
  }
  assert.equal(priorCount, 10);
  assert.equal(candidateCount, 23);
  assert.equal(counts.get("confirmed_current_7_3h_core_triples"), matrix.counts.currentLaneSlotsConfirmed);
  assert.equal(counts.get("stale_observation_only"), matrix.counts.staleLaneObservations);
  assert.equal(counts.get("skipped_previously_published"), matrix.counts.previouslyPublishedLaneSlotsSkipped);
  assert.equal(counts.get("not_confirmed_for_7_3h"), matrix.counts.otherLaneSlotsUnconfirmed);
  assert.equal([...counts.values()].reduce((a, b) => a + b, 0), 720);
  const guide = readFileSync(new URL("./[slug]/GuideClient.tsx", import.meta.url), "utf8");
  assert.match(guide, /rankedCoreEvidenceStatus === "confirmed"/);
  assert.match(guide, /датировка источника не подтверждена/);
});

test("newest checked China Diamond+ role blocks override the historical data without implying full builds", async () => {
  const raw = readFileSync(new URL("./ranked-core-evidence-2026-12-13.json", import.meta.url), "utf8");
  const data = JSON.parse(raw);
  assert.equal(data.patch, "7.3h");
  assert.equal(data.region, "China");
  assert.equal(data.rank, "Diamond+");
  assert.equal(data.rankedMode, "Ranked");
  assert.equal(data.fullBuildSharesVerified, false);
  assert.equal(data.matchWindowVerified, false);
  const expected = {
    "orianna|mid": 14.58, "xayah|adc": 24.04, "varus|adc": 44.02, "viktor|mid": 13.41,
    "shen|top": 13.97, "shen|jungle": 15.72, "blitzcrank|support": 19.76, "reksai|jungle": 13.68,
    "janna|support": 19.01, "rammus|jungle": 19.47, "vex|mid": 28.93, "lissandra|mid": 23.31,
  };
  const actual = {};
  for (const row of data.rows) {
    const key = row.champion + "|" + row.lane;
    assert.ok(!Object.hasOwn(actual, key), "duplicate current role: " + key);
    actual[key] = row.cores[0][0];
    assert.equal(row.statsUpdated, "2026-12-13");
    assert.match(row.source, /^https:\/\/wrchina\.gg\/c\/[a-z]+\/$/);
    for (const [rows, optionCount, nameCount] of [[row.cores, 3, 3], [row.runePages, row.runePages.length, 5]]) {
      assert.equal(rows.length, optionCount);
      assert.ok(rows.length >= 2 && rows.length <= 3);
      const combinations = new Set();
      for (const [pickRate, winRate, names] of rows) {
        assert.ok(pickRate > 0 && pickRate <= 100 && winRate > 0 && winRate <= 100);
        assert.equal(names.length, nameCount);
        assert.equal(new Set(names).size, nameCount);
        combinations.add([...names].sort().join("|"));
      }
      assert.equal(combinations.size, rows.length);
      assert.deepEqual(rows.map(([share]) => share), rows.map(([share]) => share).sort((a, b) => b - a));
    }
  }
  assert.deepEqual(actual, expected);
  const client = readFileSync(new URL("./[slug]/GuideClient.tsx", import.meta.url), "utf8");
  assert.match(client, /currentRankedCoreSnapshots as rankedCoreSnapshots/);
  assert.match(client, /getCurrentRankedRunePages\(guide\.champion\.slug, selectedLane\)/);
  assert.match(client, /Ядра сборок: три предмета/);
  assert.match(client, /Страницы рун · отдельная статистика/);
});

test("dated evidence updates only its verified roles and keeps rune pages separate", async () => {
  const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
  const withVeigarEvidence = JSON.parse(read("./ranked-core-evidence-2026-12-15.json"));
  const isVeigar = ({ champion }) => champion === "veigar";
  const latestEvidence = { ...withVeigarEvidence, rows: withVeigarEvidence.rows.filter((entry) => !isVeigar(entry)) };
  const isLatestMid = ({ champion, lane }) => lane === "mid" && ["vex", "ziggs"].includes(champion);
  const allEvidence = { ...latestEvidence, rows: latestEvidence.rows.filter((entry) => !isLatestMid(entry)) };
  const isHwei = ({ champion }) => champion === "hwei";
  const updated = { ...allEvidence, rows: allEvidence.rows.filter((entry) => !isHwei(entry)) };
  const isOrianna = ({ champion, lane }) => champion === "orianna" && lane === "mid";
  const data = { ...updated, rows: updated.rows.filter((entry) => !isOrianna(entry)) };
  const oldData = JSON.parse(read("./ranked-core-evidence-2026-12-13.json"));
  assert.equal(data.patch, "7.3h");
  assert.equal(data.region, "China");
  assert.equal(data.rank, "Diamond+");
  assert.equal(data.rankedMode, "Ranked");
  assert.equal(data.matchWindowVerified, false);
  assert.equal(data.fullBuildSharesVerified, false);
  const leonaRows = data.rows.filter(({ champion, lane }) => champion === "leona" && lane === "support");
  assert.equal(leonaRows.length, 1);
  const [row] = leonaRows;
  assert.equal(row.champion, "leona");
  assert.equal(row.lane, "support");
  assert.equal(row.statsUpdated, "2026-12-15");
  assert.equal(row.source, "https://wrchina.gg/?champ=10044");
  for (const [options, size] of [[row.cores, 3], [row.runePages, 5]]) {
    assert.equal(options.length, 3);
    assert.equal(new Set(options.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    assert.ok(options.every(([, , names]) => new Set(names).size === size && names.length === size));
  }
  const { stripTypeScriptTypes } = await import("node:module");
  const src = read("./ranked-core-snapshots.ts");
  const load = async (newData, nextData = { rows: [] }, laterData = { rows: [] }, latestData = { rows: [] }) => {
    const js = stripTypeScriptTypes(src
      .replace(/^import december13Evidence .*;$/m, () => "const december13Evidence = " + JSON.stringify(oldData) + ";")
      .replace(/^import december15Evidence .*;$/m, () => "const december15Evidence = " + JSON.stringify(newData) + ";")
      .replace(/^import december16Evidence .*;$/m, () => "const december16Evidence = " + JSON.stringify(nextData) + ";")
      .replace(/^import december17Evidence .*;$/m, () => "const december17Evidence = " + JSON.stringify(laterData) + ";")
      .replace(/^import december18Evidence .*;$/m, () => "const december18Evidence = " + JSON.stringify(latestData) + ";"));
    return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
  };
  const current = await load({ rows: leonaRows });
  const old = await load({ rows: [] });
  const key = (r) => r.champion === "leona" && r.lane === "support";
  const slices = current.currentRankedCoreSnapshots;
  assert.equal(slices.length, old.currentRankedCoreSnapshots.length);
  assert.deepEqual(slices.filter((r) => !key(r)), old.currentRankedCoreSnapshots.filter((r) => !key(r)));
  assert.equal(slices.filter(key).length, 1);
  assert.equal(slices.find(key).date, row.statsUpdated);
  assert.deepEqual(slices.find(key).cores.map(([share]) => share), ["21,46%", "10,75%", "5,04%"]);
  assert.deepEqual(current.getCurrentRankedRunePages("leona", "support").map(([share]) => share), ["24,96%", "14,35%", "9,68%"]);
  assert.deepEqual(current.getCurrentRankedRunePages("leona", "top"), []);
  assert.equal(current.currentRankedCoreSnapshotEvidence["leona|support"], "confirmed");

  const isTalon = ({ champion, lane }) => champion === "talon" && lane === "jungle";
  const talonRows = data.rows.filter(isTalon);
  assert.equal(talonRows.length, 1);
  const [talon] = talonRows;
  assert.equal(talon.statsUpdated, "2026-12-15");
  assert.equal(talon.source, "https://wrchina.gg/?champ=10128");
  assert.deepEqual(talon.cores.map(([share, , names]) => [share, names.length]), [[20.49, 3], [9.78, 3], [9.1, 3]]);
  assert.deepEqual(talon.runePages, [[24.04, 52.1,
    ["Electrocute", "Sudden Impact", "Chain Assault", "Eyeball Collection", "Absolute Focus"]]]);
  const isNewMid = ({ champion, lane }) => lane === "mid" && ["mel", "akshan"].includes(champion);
  const isLissandra = ({ champion, lane }) => champion === "lissandra" && lane === "mid";
  const withoutNewMids = { ...data, rows: data.rows.filter((entry) => !isNewMid(entry) && !isLissandra(entry)) };
  const combined = await load(withoutNewMids);
  assert.equal(combined.currentRankedCoreSnapshots.length, slices.length);
  assert.deepEqual(combined.currentRankedCoreSnapshots.filter((entry) => !isTalon(entry)),
    slices.filter((entry) => !isTalon(entry)));
  const activeTalon = combined.currentRankedCoreSnapshots.filter(isTalon);
  assert.equal(activeTalon.length, 1);
  assert.equal(activeTalon[0].date, talon.statsUpdated);
  assert.deepEqual(combined.getCurrentRankedRunePages("talon", "jungle"),
    [["24,04%", talon.runePages[0][2]]]);
  assert.deepEqual(combined.getCurrentRankedRunePages("talon", "mid"), []);

  const all = await load(data);
  assert.equal(all.currentRankedCoreSnapshots.length, combined.currentRankedCoreSnapshots.length + 2);
  assert.deepEqual(all.currentRankedCoreSnapshots.filter((entry) => !isNewMid(entry) && !isLissandra(entry)),
    combined.currentRankedCoreSnapshots.filter((entry) => !isLissandra(entry)));
  const [olderLissandra] = oldData.rows.filter(isLissandra);
  assert.equal(olderLissandra.statsUpdated, "2026-12-13");
  assert.equal(olderLissandra.runePages.length, 2);
  const lissandra = all.currentRankedCoreSnapshots.filter(isLissandra);
  assert.equal(lissandra.length, 1);
  assert.equal(lissandra[0].date, "2026-12-15");
  assert.deepEqual(lissandra[0].cores.map(([share]) => share), ["20,76%", "13,58%", "5,45%"]);
  const lissandraRunes = all.getCurrentRankedRunePages("lissandra", "mid");
  assert.deepEqual(lissandraRunes.map(([share]) => share), ["32,1%", "16,06%", "9,05%"]);
  assert.deepEqual(lissandraRunes[2][1], ["Electrocute", "Cheap Shot", "Chain Assault", "Eyeball Collection", "Bone Plating"]);
  assert.deepEqual(all.getCurrentRankedRunePages("lissandra", "support"), []);

  const refreshed = await load(updated);
  assert.equal(refreshed.currentRankedCoreSnapshots.length, all.currentRankedCoreSnapshots.length);
  assert.deepEqual(refreshed.currentRankedCoreSnapshots.filter((entry) => !isOrianna(entry)),
    all.currentRankedCoreSnapshots.filter((entry) => !isOrianna(entry)));
  const orianna = refreshed.currentRankedCoreSnapshots.filter(isOrianna);
  assert.equal(orianna.length, 1);
  assert.equal(orianna[0].date, "2026-12-15");
  assert.equal(orianna[0].source, "https://wrchina.gg/?champ=10012");
  assert.deepEqual(orianna[0].cores.map(([share, names]) => [share, names]), [
    ["14,7%", "Luden's Echo + Stormsurge + Infinity Orb"],
    ["13,02%", "Seraph's Embrace + Liandry's Torment + Rabadon's Deathcap"],
    ["12,6%", "Seraph's Embrace + Blackfire Torch + Rabadon's Deathcap"],
  ]);
  assert.deepEqual(refreshed.getCurrentRankedRunePages("orianna", "mid").map(([share]) => share),
    ["14,59%", "13,1%", "9,69%"]);
  assert.deepEqual(refreshed.getCurrentRankedRunePages("orianna", "support"), []);
  const withHwei = await load(allEvidence);
  assert.equal(withHwei.currentRankedCoreSnapshots.length, refreshed.currentRankedCoreSnapshots.length);
  assert.deepEqual(withHwei.currentRankedCoreSnapshots.filter((entry) => !isHwei(entry)),
    refreshed.currentRankedCoreSnapshots.filter((entry) => !isHwei(entry)));
  for (const [lane, coreShares, runeShares] of [
    ["mid", ["21,9%", "8,6%", "8,41%"], ["21,34%", "12,67%", "9,9%"]],
    ["support", ["21,74%", "18,22%", "5,7%"], ["29,25%", "10,99%", "9,33%"]],
  ]) {
    const active = withHwei.currentRankedCoreSnapshots.filter((entry) => isHwei(entry) && entry.lane === lane);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-15");
    assert.equal(active[0].source, "https://wrchina.gg/c/hwei/");
    assert.deepEqual(active[0].cores.map(([share]) => share), coreShares);
    const pages = withHwei.getCurrentRankedRunePages("hwei", lane);
    assert.deepEqual(pages.map(([share]) => share), runeShares);
    assert.ok(active[0].cores.every(([, names]) => new Set(names.split(" + ")).size === 3));
    assert.ok(pages.every(([, names]) => new Set(names).size === 5));
  }
  assert.deepEqual(withHwei.getCurrentRankedRunePages("hwei", "top"), []);
  const withLatestMids = await load(latestEvidence);
  assert.equal(withLatestMids.currentRankedCoreSnapshots.length, withHwei.currentRankedCoreSnapshots.length);
  assert.deepEqual(withLatestMids.currentRankedCoreSnapshots.filter((entry) => !isLatestMid(entry)),
    withHwei.currentRankedCoreSnapshots.filter((entry) => !isLatestMid(entry)));
  for (const [champion, coreShares, runeShares] of [
    ["vex", ["28,85%", "17,93%", "7,34%"], ["27,77%", "24,23%", "5,79%"]],
    ["ziggs", ["24,83%", "13,36%", "4,23%"], ["31,07%", "11,63%", "6,22%"]],
  ]) {
    const rows = withLatestMids.currentRankedCoreSnapshots.filter((entry) => entry.champion === champion && entry.lane === "mid");
    assert.equal(rows.length, 1);
    assert.equal(rows[0].date, "2026-12-15");
    assert.deepEqual(rows[0].cores.map(([share]) => share), coreShares);
    const pages = withLatestMids.getCurrentRankedRunePages(champion, "mid");
    assert.deepEqual(pages.map(([share]) => share), runeShares);
    assert.equal(new Set(pages.map(([, names]) => [...names].sort().join("|"))).size, 3);
    assert.ok(pages.every(([, names]) => new Set(names).size === 5));
    assert.deepEqual(withLatestMids.getCurrentRankedRunePages(champion, "support"), []);
  }


  const withVeigar = await load(withVeigarEvidence);
  assert.equal(withVeigar.currentRankedCoreSnapshots.length, withLatestMids.currentRankedCoreSnapshots.length + 2);
  assert.deepEqual(withVeigar.currentRankedCoreSnapshots.filter((entry) => !isVeigar(entry)),
    withLatestMids.currentRankedCoreSnapshots);
  for (const [lane, coreShares, runeShares] of [
    ["mid", ["29,92%", "8,3%", "6,54%"], ["41,06%", "13,55%", "13,07%"]],
    ["support", ["36,82%", "5,53%", "4,54%"], ["53,26%", "8,5%", "6,09%"]],
  ]) {
    const row = withVeigar.currentRankedCoreSnapshots.find((entry) => isVeigar(entry) && entry.lane === lane);
    assert.equal(row?.date, "2026-12-15");
    assert.equal(row?.source, "https://wrchina.gg/c/veigar/");
    assert.equal(withVeigar.currentRankedCoreSnapshotEvidence[`veigar|${lane}`], "confirmed");
    assert.deepEqual(row.cores.map(([share]) => share), coreShares);
    const pages = withVeigar.getCurrentRankedRunePages("veigar", lane);
    assert.deepEqual(pages.map(([share]) => share), runeShares);
    for (const [options, size] of [[row.cores.map(([, names]) => names.split(" + ")), 3], [pages.map(([, names]) => names), 5]]) {
      assert.ok(options.every((names) => names.length === size && new Set(names).size === size));
      assert.equal(new Set(options.map((names) => [...names].sort().join("|"))).size, 3);
    }
  }
  assert.deepEqual(withVeigar.getCurrentRankedRunePages("veigar", "jungle"), []);

  const december16 = JSON.parse(read("./ranked-core-evidence-2026-12-16.json"));
  assert.deepEqual(
    [december16.patch, december16.region, december16.rank, december16.matchWindowVerified, december16.fullBuildSharesVerified],
    ["7.3h", "China", "Diamond+", false, false],
  );
  const expectedRoleKeys = ["hwei|mid", "hwei|support", "soraka|support", "renekton|top", "ornn|top", "ornn|support", "syndra|mid", "vex|mid", "ziggs|mid"];
  const roleKey = ({ champion, lane }) => `${champion}|${lane}`;
  assert.deepEqual(december16.rows.map(roleKey), expectedRoleKeys);
  const inRefresh = (row) => expectedRoleKeys.includes(roleKey(row));
  const withDecember16 = await load(withVeigarEvidence, december16);
  assert.deepEqual(withDecember16.currentRankedCoreSnapshots.filter((row) => !inRefresh(row)),
    withVeigar.currentRankedCoreSnapshots.filter((row) => !inRefresh(row)));
  for (const [i, [coreShares, runeShares]] of [
    [["22,02%", "12,46%", "7,05%"], ["20,68%", "17,42%", "10%"]],
    [["17,69%", "16,94%", "7,53%"], ["31,65%", "10,43%", "8,43%"]],
    [["14,61%", "13,4%", "9,72%"], ["39,19%", "8,75%", "7,49%"]],
    [["14,97%", "12,19%", "3,65%"], ["20,49%", "16,18%", "13,17%"]],
    [["21,16%", "8,63%", "2,32%"], ["35,22%", "16,72%", "5,66%"]],
    [["19,73%", "8,52%", "6,14%"], ["22,35%", "9,64%", "7,81%"]],
    [["24,58%", "20,05%", "14,49%"], ["29,94%", "12,23%", "11,35%"]],
    [["28,89%", "17,7%", "6,79%"], ["27,25%", "24,53%", "5,72%"]],
    [["25,01%", "12,8%", "4,39%"], ["30,45%", "12,71%", "6,63%"]],
  ].entries()) {
    const expected = december16.rows[i];
    const active = withDecember16.currentRankedCoreSnapshots.filter((row) => roleKey(row) === expectedRoleKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-16");
    assert.equal(active[0].source, expected.source);
    assert.equal(withDecember16.currentRankedCoreSnapshotEvidence[expectedRoleKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), expected.cores.map(([, , names], j) => [coreShares[j], names.join(" + ")]));
    assert.deepEqual(withDecember16.getCurrentRankedRunePages(expected.champion, expected.lane),
      expected.runePages.map(([, , names], j) => [runeShares[j], names]));
    for (const [rows, slots] of [[expected.cores, 3], [expected.runePages, 5]]) {
      assert.equal(rows.length, 3);
      assert.equal(new Set(rows.map(([, , names]) => [...names].sort().join("|"))).size, 3);
      assert.ok(rows.every(([, , names]) => names.length === slots && new Set(names).size === slots));
    }
  }

  const kalistaDecember17 = JSON.parse(read("./ranked-core-evidence-2026-12-17.json"));
  const blitzDecember17 = { ...kalistaDecember17, rows: kalistaDecember17.rows.slice(0, 20) };
  const varusViktorDecember17 = { ...blitzDecember17, rows: blitzDecember17.rows.slice(0, 19) };
  const rivenDecember17 = { ...varusViktorDecember17, rows: varusViktorDecember17.rows.slice(0, 17) };
  const tryndamereDecember17 = { ...rivenDecember17, rows: rivenDecember17.rows.slice(0, 15) };
  const yoneDecember17 = { ...tryndamereDecember17, rows: tryndamereDecember17.rows.slice(0, 13) };
  const ornnDecember17 = { ...yoneDecember17, rows: yoneDecember17.rows.slice(0, 10) };
  const shenDecember17 = { ...ornnDecember17, rows: ornnDecember17.rows.slice(0, 8) };
  const allDecember17 = { ...shenDecember17, rows: shenDecember17.rows.slice(0, 6) };
  const december17 = { ...allDecember17, rows: allDecember17.rows.slice(0, 2) };
  assert.deepEqual(
    [december17.patch, december17.region, december17.rank, december17.rankedMode, december17.matchWindowVerified, december17.fullBuildSharesVerified],
    ["7.3h", "China", "Diamond+", "Ranked", false, false],
  );
  const brandKeys = ["brand|mid", "brand|support"];
  assert.deepEqual(december17.rows.map(roleKey), brandKeys);
  const withBrand = await load(withVeigarEvidence, december16, december17);
  const outsideBrand = (row) => !brandKeys.includes(roleKey(row));
  assert.deepEqual(withBrand.currentRankedCoreSnapshots.filter(outsideBrand),
    withDecember16.currentRankedCoreSnapshots.filter(outsideBrand));
  for (const [i, [coreRates, coreWins, runeRates, runeWins]] of [
    [[20.08, 17.11, 5.19], [54.1, 53.7, 51.9], [31.33, 22.79, 8.46], [51.7, 52.3, 52.3]],
    [[39.7, 9.34, 6.56], [54.8, 51.4, 50.2], [45.01, 12.71, 6.78], [52.8, 52.2, 49.4]],
  ].entries()) {
    const expected = december17.rows[i];
    const active = withBrand.currentRankedCoreSnapshots.filter((row) => roleKey(row) === brandKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(active[0].source, "https://wrchina.gg/c/brand/");
    assert.equal(withBrand.currentRankedCoreSnapshotEvidence[brandKeys[i]], "confirmed");
    const formatShare = (share) => String(share).replace(".", ",") + "%";
    assert.deepEqual(expected.cores.map(([share, win]) => [share, win]), coreRates.map((share, j) => [share, coreWins[j]]));
    assert.deepEqual(expected.runePages.map(([share, win]) => [share, win]), runeRates.map((share, j) => [share, runeWins[j]]));
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), expected.cores.map(([share, , names]) => [formatShare(share), names.join(" + ")]));
    assert.deepEqual(withBrand.getCurrentRankedRunePages("brand", expected.lane),
      expected.runePages.map(([share, , names]) => [formatShare(share), names]));
    for (const [rows, slots] of [[expected.cores, 3], [expected.runePages, 5]]) {
      assert.ok(rows.every(([, , names]) => names.length === slots && new Set(names).size === slots));
      assert.equal(new Set(rows.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
  }
  assert.deepEqual(december17.rows[0].runePages[2][2], ["Electrocute", "Manaflow Band", "Transcendence", "Scorch", "Bone Plating"]);
  assert.deepEqual(december17.rows[1].runePages.map(([, , names]) => names[2]), ["Tyrant", "Tyrant", "Cut Down"]);
  assert.deepEqual(withBrand.getCurrentRankedRunePages("brand", "jungle"), []);

  const nextKeys = ["wukong|top","wukong|jungle","volibear|top","volibear|jungle"];
  assert.deepEqual(allDecember17.rows.slice(2).map(roleKey), nextKeys);
  const withDecember17 = await load(withVeigarEvidence, december16, allDecember17);
  const outsideNext = (row) => !nextKeys.includes(roleKey(row));
  assert.deepEqual(withDecember17.currentRankedCoreSnapshots.filter(outsideNext),
    withBrand.currentRankedCoreSnapshots.filter(outsideNext));
  for (const [i, [coreRates, coreWins, runeRates, runeWins]] of [
    [[7.05,5.1,1.75],[52.7,54.7,54.2],[31.47,15.07,10.11],[52.6,48.3,53.1]],
    [[20.26,9.75,5.82],[57.7,49.5,55.7],[23.32,12.83,8.62],[52,46.1,49.3]],
    [[13.9,10.28,2.64],[54.8,56.1,53.5],[21.18,16.15,15.6],[49.5,49.4,50.5]],
    [[15.3,4.58,4.25],[51.7,53.4,49.6],[24.42,8.99,8.35],[48,48.2,52.9]],
  ].entries()) {
    const expected = allDecember17.rows[i + 2];
    const active = withDecember17.currentRankedCoreSnapshots.filter((row) => roleKey(row) === nextKeys[i]);
    const shareLabel = (share) => String(share).replace(".", ",") + "%";
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(active[0].source, `https://wrchina.gg/c/${expected.champion}/`);
    assert.equal(withDecember17.currentRankedCoreSnapshotEvidence[nextKeys[i]], "confirmed");
    assert.deepEqual(expected.cores.map(([share, win]) => [share, win]), coreRates.map((share, j) => [share, coreWins[j]]));
    assert.deepEqual(expected.runePages.map(([share, win]) => [share, win]), runeRates.map((share, j) => [share, runeWins[j]]));
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), expected.cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withDecember17.getCurrentRankedRunePages(expected.champion, expected.lane),
      expected.runePages.map(([share, , names]) => [shareLabel(share), names]));
    for (const [rows, slots] of [[expected.cores, 3], [expected.runePages, 5]]) {
      assert.ok(rows.every(([, , names]) => names.length === slots && new Set(names).size === slots));
      assert.equal(new Set(rows.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
  }
  assert.equal(allDecember17.rows[2].runePages[1][2][4], "Ixtali Seedjar");

  const shenKeys = ["shen|top", "shen|jungle"];
  assert.deepEqual(shenDecember17.rows.slice(6).map(roleKey), shenKeys);
  const withShen = await load(withVeigarEvidence, december16, shenDecember17);
  const outsideShen = (row) => !shenKeys.includes(roleKey(row));
  assert.deepEqual(withShen.currentRankedCoreSnapshots.filter(outsideShen),
    withDecember17.currentRankedCoreSnapshots.filter(outsideShen));
  for (const [i, expected] of [
    [
      [
        [14.09,62.4,["Heartsteel","Sunfire Aegis","Mantle of the Twelfth Hour"]],
        [10.72,58.6,["Heartsteel","Sunfire Aegis","Thornmail"]],
        [10.4,59,["Heartsteel","Hollow Radiance","Divine Sunderer"]],
      ],
      [
        [41.97,55.7,["Grasp of the Undying","Courage of the Colossus","Second Wind","Overgrowth","Sudden Impact"]],
        [18.27,50.5,["Grasp of the Undying","Demolish","Bone Plating","Overgrowth","Brutal"]],
        [7.3,52.1,["Grasp of the Undying","Unshakeable","Second Wind","Overgrowth","Brutal"]],
      ],
    ],
    [
      [
        [14.39,65.4,["Heartsteel","Sunfire Aegis","Thornmail"]],
        [7.01,63.5,["Heartsteel","Divine Sunderer","Amaranth Twinguard"]],
        [6.93,59,["Hollow Radiance","Heartsteel","Unending Despair"]],
      ],
      [
        [37.6,56.7,["Grasp of the Undying","Courage of the Colossus","Second Wind","Overgrowth","Triumph"]],
        [11.16,56.2,["Phase Rush","Axiom Arcanist","Transcendence","Nimbus Cloak","Legend: Haste"]],
        [9.68,54.4,["Fleet Footwork","Unshakeable","Second Wind","Overgrowth","Transcendence"]],
      ],
    ],
  ].entries()) {
    const [cores, runePages] = expected;
    const row = shenDecember17.rows[i + 6];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/shen/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    const active = withShen.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === shenKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withShen.currentRankedCoreSnapshotEvidence[shenKeys[i]], "confirmed");
    const shareLabel = (share) => String(share).replace(".", ",") + "%";
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withShen.getCurrentRankedRunePages("shen", row.lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const ornnKeys = ["ornn|top", "ornn|support"];
  assert.deepEqual(ornnDecember17.rows.slice(8).map(roleKey), ornnKeys);
  const withOrnn = await load(withVeigarEvidence, december16, ornnDecember17);
  const outsideOrnn = (row) => !ornnKeys.includes(roleKey(row));
  assert.deepEqual(withOrnn.currentRankedCoreSnapshots.filter(outsideOrnn),
    withShen.currentRankedCoreSnapshots.filter(outsideOrnn));
  for (const [i, expected] of [
    [
      [
        [20.65,55.9,["Heartsteel","Sunfire Aegis","Thornmail"]],
        [8.52,57.4,["Sunfire Aegis","Radiant Virtue","Warmog's Armor"]],
        [2.72,51.1,["Heartsteel","Sunfire Aegis","Kaenic Rookern"]],
      ],
      [
        [35.43,50,["Grasp of the Undying","Courage of the Colossus","Second Wind","Overgrowth","Nimbus Cloak"]],
        [17.45,50.8,["Grasp of the Undying","Demolish","Bone Plating","Overgrowth","Transcendence"]],
        [5.96,49.6,["Grasp of the Undying","Demolish","Second Wind","Overgrowth","Ixtali Seedjar"]],
      ],
    ],
    [
      [
        [18.73,53.5,["Bulwark of the Mountain","Warmog's Armor","Radiant Virtue"]],
        [8.26,49.2,["Bulwark of the Mountain","Heartsteel","Sunfire Aegis"]],
        [5.89,49.2,["Bulwark of the Mountain","Heartsteel","Hollow Radiance"]],
      ],
      [
        [21.5,48.7,["Ice Overlord","Unshakeable","Second Wind","Overgrowth","Relentless Hunter"]],
        [9.52,44.3,["Ice Overlord","Unshakeable","Second Wind","Overgrowth","Nimbus Cloak"]],
        [9.4,54.1,["Ice Overlord","Font of Life","Second Wind","Unflinching","Transcendence"]],
      ],
    ],
  ].entries()) {
    const [cores, runePages] = expected;
    const row = ornnDecember17.rows[i + 8];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/ornn/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    const active = withOrnn.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === ornnKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withOrnn.currentRankedCoreSnapshotEvidence[ornnKeys[i]], "confirmed");
    const shareLabel = (share) => String(share).replace(".", ",") + "%";
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withOrnn.getCurrentRankedRunePages("ornn", row.lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const yoneKeys = ["yone|top", "yone|mid", "yone|jungle"];
  assert.deepEqual(yoneDecember17.rows.slice(10).map(roleKey), yoneKeys);
  const withYone = await load(withVeigarEvidence, december16, yoneDecember17);
  const outsideYone = (row) => !yoneKeys.includes(roleKey(row));
  assert.deepEqual(withYone.currentRankedCoreSnapshots.filter(outsideYone),
    withOrnn.currentRankedCoreSnapshots.filter(outsideYone));
  const shareLabel = (share) => String(share).replace(".", ",") + "%";
  for (const [i, [lane, cores, runePages]] of [
    ["top",[[27.06,55.5,["Blade of the Ruined King","Lord Dominik's Regards","Infinity Edge"]],[6.09,56.3,["Blade of the Ruined King","Mortal Reminder","Infinity Edge"]],[4.07,49.9,["Blade of the Ruined King","Yun Tal Wildarrows","Mortal Reminder"]]],[[39.67,50.6,["Grasp of the Undying","Demolish","Second Wind","Overgrowth","Legend: Alacrity"]],[10.88,47.5,["Conqueror","Brutal","Last Stand","Legend: Alacrity","Second Wind"]],[7.79,50.6,["Grasp of the Undying","Courage of the Colossus","Second Wind","Unflinching","Legend: Alacrity"]]]],
    ["mid",[[16.19,51.4,["Blade of the Ruined King","Navori Quickblades","Lord Dominik's Regards"]],[12.5,52.2,["Blade of the Ruined King","Essence Reaver","Navori Quickblades"]],[5.45,53.4,["Blade of the Ruined King","Essence Reaver","Mortal Reminder"]]],[[41.35,49,["Grasp of the Undying","Demolish","Second Wind","Overgrowth","Legend: Alacrity"]],[7.04,47.6,["Grasp of the Undying","Brutal","Last Stand","Legend: Alacrity","Second Wind"]],[5.17,47.8,["Conqueror","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]]]],
    ["jungle",[[19.44,50.9,["Blade of the Ruined King","Immortal Shieldbow","Mortal Reminder"]],[13,53.9,["Blade of the Ruined King","Immortal Shieldbow","Lord Dominik's Regards"]],[10.78,51.7,["Blade of the Ruined King","Essence Reaver","Navori Quickblades"]]],[[37.96,47.3,["Conqueror","Brutal","Cut Down","Legend: Alacrity","Absolute Focus"]],[19.94,47.7,["Conqueror","Unshakeable","Bone Plating","Overgrowth","Legend: Alacrity"]],[11.56,46.1,["Conqueror","Battle Zeal","Cut Down","Legend: Alacrity","Unflinching"]]]],
  ].entries()) {
    const row = yoneDecember17.rows[i + 10];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/yone/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withYone.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === yoneKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withYone.currentRankedCoreSnapshotEvidence[yoneKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withYone.getCurrentRankedRunePages("yone", lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const tryndamereKeys = ["tryndamere|top", "tryndamere|jungle"];
  assert.deepEqual(tryndamereDecember17.rows.slice(13).map(roleKey), tryndamereKeys);
  const withTryndamere = await load(withVeigarEvidence, december16, tryndamereDecember17);
  const outsideTryndamere = (row) => !tryndamereKeys.includes(roleKey(row));
  assert.deepEqual(withTryndamere.currentRankedCoreSnapshots.filter(outsideTryndamere),
    withYone.currentRankedCoreSnapshots.filter(outsideTryndamere));
  for (const [i, [lane, cores, runePages]] of [
    ["top",[[21.21,50.1,["Blade of the Ruined King","Mortal Reminder","Stormrazor"]],[8.08,52.9,["Blade of the Ruined King","Phantom Dancer","Infinity Edge"]],[5.4,53.3,["Blade of the Ruined King","Stormrazor","Infinity Edge"]]],[[25.25,48,["Grasp of the Undying","Brutal","Last Stand","Legend: Alacrity","Second Wind"]],[17.32,47.1,["Lethal Tempo","Brutal","Last Stand","Legend: Alacrity","Nimbus Cloak"]],[13.36,45.2,["Lethal Tempo","Demolish","Nullifying Orb","Unflinching","Brutal"]]]],
    ["jungle",[[22.99,54.4,["Blade of the Ruined King","Stormrazor","Infinity Edge"]],[14.96,52.1,["Yun Tal Wildarrows","Fiendhunter Bolts","Blade of the Ruined King"]],[4.28,50.4,["Blade of the Ruined King","Stormrazor","Mortal Reminder"]]],[[55.31,49.3,["Lethal Tempo","Brutal","Last Stand","Legend: Alacrity","Nimbus Cloak"]],[17.15,49.2,["Lethal Tempo","Triumph","Last Stand","Legend: Alacrity","Unflinching"]],[9.98,47.2,["Lethal Tempo","Battle Zeal","Last Stand","Legend: Alacrity","Sudden Impact"]]]],
  ].entries()) {
    const row = tryndamereDecember17.rows[i + 13];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/tryndamere/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withTryndamere.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === tryndamereKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withTryndamere.currentRankedCoreSnapshotEvidence[tryndamereKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withTryndamere.getCurrentRankedRunePages("tryndamere", lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const rivenKeys = ["riven|top", "riven|jungle"];
  assert.deepEqual(rivenDecember17.rows.slice(15).map(roleKey), rivenKeys);
  assert.equal(withTryndamere.currentRankedCoreSnapshots.filter((row) => row.champion === "riven").length, 0);
  const withRiven = await load(withVeigarEvidence, december16, rivenDecember17);
  const outsideRiven = (row) => !rivenKeys.includes(roleKey(row));
  assert.deepEqual(withRiven.currentRankedCoreSnapshots.filter(outsideRiven),
    withTryndamere.currentRankedCoreSnapshots.filter(outsideRiven));
  for (const [i, [lane, cores, runePages]] of [
    ["top",[[26.04,54.3,["Eclipse","Death's Dance","Serylda's Grudge"]],[8.44,54.7,["Eclipse","Death's Dance","Mortal Reminder"]],[7.96,57.6,["Eclipse","Sundered Sky","Death's Dance"]]],[[44.49,49.8,["Conqueror","Battle Zeal","Last Stand","Legend: Haste","Second Wind"]],[12.37,50.6,["Conqueror","Battle Zeal","Last Stand","Legend: Haste","Sudden Impact"]],[11.47,51.4,["Conqueror","Battle Zeal","Last Stand","Legend: Haste","Bone Plating"]]]],
    ["jungle",[[27.45,54.4,["Eclipse","Trinity Force","Death's Dance"]],[13.1,50.1,["Eclipse","Death's Dance","Mortal Reminder"]],[12.87,49.5,["The Collector","Essence Reaver","Lord Dominik's Regards"]]],[[49.02,47.8,["Conqueror","Battle Zeal","Cut Down","Legend: Alacrity","Absolute Focus"]],[15.73,44.6,["Conqueror","Brutal","Cut Down","Legend: Alacrity","Absolute Focus"]],[13.68,49.5,["Conqueror","Battle Zeal","Cut Down","Legend: Alacrity","Transcendence"]]]],
  ].entries()) {
    const row = rivenDecember17.rows[i + 15];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/riven/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withRiven.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === rivenKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withRiven.currentRankedCoreSnapshotEvidence[rivenKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withRiven.getCurrentRankedRunePages("riven", lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const varusViktorKeys = ["varus|adc", "viktor|mid"];
  assert.deepEqual(varusViktorDecember17.rows.slice(17).map(roleKey), varusViktorKeys);
  const withVarusViktor = await load(withVeigarEvidence, december16, varusViktorDecember17);
  const outsideVarusViktor = (row) => !varusViktorKeys.includes(roleKey(row));
  assert.deepEqual(withVarusViktor.currentRankedCoreSnapshots.filter(outsideVarusViktor),
    withRiven.currentRankedCoreSnapshots.filter(outsideVarusViktor));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["varus","adc",[[42.96,52.6,["Blade of the Ruined King","Guinsoo's Rageblade","Terminus"]],[6.78,50.4,["Guinsoo's Rageblade","Infinity Orb","Terminus"]],[6.75,53.7,["Statikk Shiv","Guinsoo's Rageblade","Terminus"]]],[[31.8,50.3,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]],[27.4,51.1,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]],[9.74,50.2,["Lethal Tempo","Brutal","Coup de Grace","Legend: Alacrity","Bone Plating"]]]],
    ["viktor","mid",[[12.62,54.4,["Blackfire Torch","Liandry's Torment","Void Staff"]],[11.95,55.1,["Luden's Echo","Infinity Orb","Rabadon's Deathcap"]],[6.56,56.6,["Stormsurge","Infinity Orb","Lich Bane"]]],[[18.95,51.9,["Arcane Comet","Manaflow Band","Absolute Focus","Scorch","Cut Down"]],[15.32,51.6,["Electrocute","Empowered Attack","Chain Assault","Zombie Ward","Bone Plating"]],[9.41,52,["Electrocute","Axiom Arcanist","Absolute Focus","Gathering Storm","Legend: Haste"]]]],
  ].entries()) {
    const row = varusViktorDecember17.rows[i + 17];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, `https://wrchina.gg/c/${champion}/`);
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withVarusViktor.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === varusViktorKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withVarusViktor.currentRankedCoreSnapshotEvidence[varusViktorKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withVarusViktor.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const blitzKeys = ["blitzcrank|support"];
  assert.deepEqual(blitzDecember17.rows.slice(19).map(roleKey), blitzKeys);
  const withBlitz = await load(withVeigarEvidence, december16, blitzDecember17);
  const outsideBlitz = (row) => !blitzKeys.includes(roleKey(row));
  assert.deepEqual(withBlitz.currentRankedCoreSnapshots.filter(outsideBlitz),
    withVarusViktor.currentRankedCoreSnapshots.filter(outsideBlitz));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["blitzcrank","support",[[23.39,50.7,["Bulwark of the Mountain","Radiant Virtue","Amaranth Twinguard"]],[8.76,49.2,["Bulwark of the Mountain","Yordle Trap","Warmog's Armor"]],[7.53,47.7,["Bulwark of the Mountain","Yordle Trap","Dead Man's Plate"]]],[[44.15,49.9,["Ice Overlord","Courage of the Colossus","Second Wind","Unflinching","Hexflash"]],[9.68,46.4,["Ice Overlord","Hexflash","Celerity","Nimbus Cloak","Relentless Hunter"]],[8.14,52.8,["Ice Overlord","Courage of the Colossus","Second Wind","Unflinching","Transcendence"]]]],
  ].entries()) {
    const row = blitzDecember17.rows[i + 19];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/?champ=10033");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withBlitz.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === blitzKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withBlitz.currentRankedCoreSnapshotEvidence[blitzKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withBlitz.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const kalistaKeys = ["kalista|top", "kalista|adc"];
  assert.deepEqual(kalistaDecember17.rows.slice(20).map(roleKey), kalistaKeys);
  const withKalista = await load(withVeigarEvidence, december16, kalistaDecember17);
  const outsideKalista = (row) => !kalistaKeys.includes(roleKey(row));
  assert.deepEqual(withKalista.currentRankedCoreSnapshots.filter(outsideKalista),
    withBlitz.currentRankedCoreSnapshots.filter(outsideKalista));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["kalista","top",[[37.95,56.3,["Blade of the Ruined King","Guinsoo's Rageblade","Runaan's Hurricane"]],[11.11,55.4,["Blade of the Ruined King","Guinsoo's Rageblade","Terminus"]],[2.55,55.6,["Blade of the Ruined King","Runaan's Hurricane","Terminus"]]],[[33.79,50.6,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]],[30.74,52.1,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]],[10.17,51.2,["Lethal Tempo","Brutal","Last Stand","Legend: Alacrity","Bone Plating"]]]],
    ["kalista","adc",[[38.04,52.8,["Blade of the Ruined King","Guinsoo's Rageblade","Runaan's Hurricane"]],[19.95,51.9,["Blade of the Ruined King","Guinsoo's Rageblade","Terminus"]],[2.75,51.5,["Blade of the Ruined King","Runaan's Hurricane","Terminus"]]],[[44.12,47.7,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]],[37.36,48.8,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]],[6.32,50,["Lethal Tempo","Brutal","Coup de Grace","Legend: Alacrity","Bone Plating"]]]],
  ].entries()) {
    const row = kalistaDecember17.rows[i + 20];
    assert.equal(row.statsUpdated, "2026-12-17");
    assert.equal(row.source, "https://wrchina.gg/c/kalista/");
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withKalista.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === kalistaKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-17");
    assert.equal(withKalista.currentRankedCoreSnapshotEvidence[kalistaKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withKalista.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const jinxAsheDecember18 = JSON.parse(read("./ranked-core-evidence-2026-12-18.json"));
  const threshCaitlynDecember18 = { ...jinxAsheDecember18, rows: jinxAsheDecember18.rows.slice(0, 9) };
  const zedMorganaDecember18 = { ...threshCaitlynDecember18, rows: threshCaitlynDecember18.rows.slice(0, 7) };
  const jannaRammusDecember18 = { ...zedMorganaDecember18, rows: zedMorganaDecember18.rows.slice(0, 3) };
  const december18 = { ...jannaRammusDecember18, rows: jannaRammusDecember18.rows.slice(0, 1) };
  assert.equal(december18.checkedOn, "2026-12-18");
  assert.deepEqual(december18.rows.map(roleKey), ["reksai|jungle"]);
  const [rek] = december18.rows;
  assert.equal(rek.statsUpdated, "2026-12-18");
  assert.equal(rek.source, "https://wrchina.gg/c/reksai/");
  const [expectedRekCores, expectedRekRunes] = [[[13.04,54.3,["The Collector","Lord Dominik's Regards","Infinity Edge"]],[9.8,52.7,["Trinity Force","Stridebreaker","Black Cleaver"]],[9.48,55.5,["The Collector","Mortal Reminder","Infinity Edge"]]],[[28.31,51.4,["Conqueror","Sudden Impact","Chain Assault","Eyeball Collection","Legend: Alacrity"]],[15.83,49,["Conqueror","Battle Zeal","Cut Down","Legend: Alacrity","Eyeball Collection"]],[11.73,49,["Conqueror","Sudden Impact","Chain Assault","Eyeball Collection","Absolute Focus"]]]];
  assert.deepEqual(rek.cores, expectedRekCores);
  assert.deepEqual(rek.runePages, expectedRekRunes);
  for (const sets of [expectedRekCores, expectedRekRunes]) {
    assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
  }
  const isRek = (row) => roleKey(row) === "reksai|jungle";
  const withRek = await load(withVeigarEvidence, december16, kalistaDecember17, december18);
  assert.deepEqual(withRek.currentRankedCoreSnapshots.filter((row) => !isRek(row)),
    withKalista.currentRankedCoreSnapshots.filter((row) => !isRek(row)));
  assert.equal(withKalista.currentRankedCoreSnapshots.find(isRek)?.date, "2026-12-13");
  assert.deepEqual(withKalista.getCurrentRankedRunePages("reksai", "jungle").map(([share]) => share), ["16,1%", "16%"]);
  const activeRek = withRek.currentRankedCoreSnapshots.filter(isRek);
  assert.equal(activeRek.length, 1);
  assert.equal(activeRek[0].date, "2026-12-18");
  assert.equal(withRek.currentRankedCoreSnapshotEvidence["reksai|jungle"], "confirmed");
  assert.deepEqual(activeRek[0].cores.map(([share, names]) => [share, names]),
    expectedRekCores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
  assert.deepEqual(withRek.getCurrentRankedRunePages("reksai", "jungle"),
    expectedRekRunes.map(([share, , names]) => [shareLabel(share), names]));
  assert.deepEqual(withRek.getCurrentRankedRunePages("reksai", "top"), []);

  const updatedKeys = ["janna|support", "rammus|jungle"];
  assert.deepEqual(jannaRammusDecember18.rows.slice(1).map(roleKey), updatedKeys);
  const withJannaRammus = await load(withVeigarEvidence, december16, kalistaDecember17, jannaRammusDecember18);
  const untouched = (row) => !updatedKeys.includes(roleKey(row));
  assert.deepEqual(withJannaRammus.currentRankedCoreSnapshots.filter(untouched),
    withRek.currentRankedCoreSnapshots.filter(untouched));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["janna","support",[[13.89,53.9,["Black Mist Scythe","Ardent Censer","Harmonic Echo"]],[12.39,53.4,["Black Mist Scythe","Diadem of Songs","Ardent Censer"]],[11.31,50.6,["Bulwark of the Mountain","Ardent Censer","Harmonic Echo"]]],[[29.92,51.9,["Summon Aery","Font of Life","Bone Plating","Revitalize","Transcendence"]],[12.21,49.3,["Ice Overlord","Font of Life","Bone Plating","Revitalize","Transcendence"]],[11.92,50,["Summon Aery","Manaflow Band","Transcendence","Scorch","Bone Plating"]]]],
    ["rammus","jungle",[[18.34,60.6,["Thornmail","Dawnshroud","Iceborn Gauntlet"]],[17.41,60.9,["Thornmail","Iceborn Gauntlet","Amaranth Twinguard"]],[7.37,62.5,["Thornmail","Frozen Heart","Amaranth Twinguard"]]],[[45.11,56,["Ice Overlord","Unshakeable","Second Wind","Unflinching","Celerity"]],[29.89,55.7,["Ice Overlord","Unshakeable","Second Wind","Overgrowth","Celerity"]],[5.14,51.3,["Ice Overlord","Unshakeable","Bone Plating","Overgrowth","Triumph"]]]],
  ].entries()) {
    const row = jannaRammusDecember18.rows[i + 1];
    assert.equal(row.statsUpdated, "2026-12-18");
    assert.equal(row.source, `https://wrchina.gg/c/${champion}/`);
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withJannaRammus.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === updatedKeys[i]);
    assert.equal(withRek.currentRankedCoreSnapshots.find((entry) => roleKey(entry) === updatedKeys[i])?.date, "2026-12-13");
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-18");
    assert.equal(withJannaRammus.currentRankedCoreSnapshotEvidence[updatedKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withJannaRammus.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const zedMorganaKeys = ["zed|mid", "zed|jungle", "morgana|mid", "morgana|support"];
  assert.deepEqual(zedMorganaDecember18.rows.slice(3).map(roleKey), zedMorganaKeys);
  const withZedMorgana = await load(withVeigarEvidence, december16, kalistaDecember17, zedMorganaDecember18);
  const outsideZedMorgana = (row) => !zedMorganaKeys.includes(roleKey(row));
  assert.deepEqual(withZedMorgana.currentRankedCoreSnapshots.filter(outsideZedMorgana),
    withJannaRammus.currentRankedCoreSnapshots.filter(outsideZedMorgana));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["zed","mid",[[18.39,52.7,["Eclipse","Serpent's Fang","Serylda's Grudge"]],[13.46,53.7,["Eclipse","Trinity Force","Serylda's Grudge"]],[11.7,54.7,["Eclipse","Youmuu's Ghostblade","Serylda's Grudge"]]],[[30.04,50.4,["Conqueror","Battle Zeal","Cut Down","Legend: Haste","Transcendence"]],[19.57,49.7,["Conqueror","Battle Zeal","Cut Down","Legend: Haste","Second Wind"]],[6.81,52.1,["Electrocute","Battle Zeal","Cut Down","Legend: Haste","Transcendence"]]]],
    ["zed","jungle",[[43.81,54.3,["Youmuu's Ghostblade","Eclipse","Serylda's Grudge"]],[7.67,55,["Eclipse","Serpent's Fang","Serylda's Grudge"]],[4.38,49.4,["Youmuu's Ghostblade","Eclipse","Mortal Reminder"]]],[[50.85,51.8,["Electrocute","Sudden Impact","Chain Assault","Eyeball Collection","Transcendence"]],[17.31,52,["Electrocute","Battle Zeal","Cut Down","Legend: Haste","Transcendence"]],[9.58,49.6,["Conqueror","Battle Zeal","Cut Down","Legend: Haste","Transcendence"]]]],
    ["morgana","mid",[[48.27,53.6,["Blackfire Torch","Liandry's Torment","Rylai's Crystal Scepter"]],[5.33,47.3,["Liandry's Torment","Rylai's Crystal Scepter","Infinity Orb"]],[4.53,51.4,["Blackfire Torch","Liandry's Torment","Morellonomicon"]]],[[66.75,52.3,["Arcane Comet","Manaflow Band","Transcendence","Scorch","Bone Plating"]],[7.05,49.5,["Arcane Comet","Manaflow Band","Transcendence","Scorch","Triumph"]],[5.92,53.9,["Arcane Comet","Manaflow Band","Transcendence","Scorch","Legend: Haste"]]]],
    ["morgana","support",[[24.52,51.9,["Black Mist Scythe","Blackfire Torch","Liandry's Torment"]],[21.1,51.2,["Black Mist Scythe","Blackfire Torch","Rylai's Crystal Scepter"]],[5.76,53.7,["Black Mist Scythe","Diadem of Songs","Echoes of Helia"]]],[[24.31,50.6,["Phase Rush","Manaflow Band","Transcendence","Scorch","Legend: Haste"]],[13.85,49.8,["Arcane Comet","Manaflow Band","Transcendence","Scorch","Bone Plating"]],[10.71,52.2,["Arcane Comet","Manaflow Band","Transcendence","Scorch","Zombie Ward"]]]],
  ].entries()) {
    const row = zedMorganaDecember18.rows[i + 3];
    assert.equal(row.statsUpdated, "2026-12-18");
    assert.equal(row.source, `https://wrchina.gg/c/${champion}/`);
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withZedMorgana.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === zedMorganaKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-18");
    assert.equal(withZedMorgana.currentRankedCoreSnapshotEvidence[zedMorganaKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withZedMorgana.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const threshCaitlynKeys = ["thresh|support", "caitlyn|adc"];
  assert.deepEqual(threshCaitlynDecember18.rows.slice(7).map(roleKey), threshCaitlynKeys);
  const withThreshCaitlyn = await load(withVeigarEvidence, december16, kalistaDecember17, threshCaitlynDecember18);
  const outsideThreshCaitlyn = (row) => !threshCaitlynKeys.includes(roleKey(row));
  assert.deepEqual(withThreshCaitlyn.currentRankedCoreSnapshots.filter(outsideThreshCaitlyn),
    withZedMorgana.currentRankedCoreSnapshots.filter(outsideThreshCaitlyn));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["thresh","support",[[21.21,46.8,["Bulwark of the Mountain","Zeke's Convergence","Amaranth Twinguard"]],[5.23,47.4,["Bulwark of the Mountain","Zeke's Convergence","Frozen Heart"]],[4.96,50,["Bulwark of the Mountain","Zeke's Convergence","Thornmail"]]],[[37.85,51.2,["Ice Overlord","Courage of the Colossus","Bone Plating","Unflinching","Transcendence"]],[18.43,51.3,["Ice Overlord","Unshakeable","Bone Plating","Unflinching","Transcendence"]],[7.02,50.6,["Ice Overlord","Unshakeable","Bone Plating","Unflinching","Hexflash"]]]],
    ["caitlyn","adc",[[16.18,53.5,["The Collector","Hexoptics C44","Infinity Edge"]],[6.96,54,["Yun Tal Wildarrows","Hexoptics C44","Infinity Edge"]],[6.86,50.5,["The Collector","Stormrazor","Mortal Reminder"]]],[[20.07,49.7,["Fleet Footwork","Brutal","Cut Down","Legend: Bloodline","Nimbus Cloak"]],[16.12,49,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Absolute Focus"]],[13.59,48.2,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]]]],
  ].entries()) {
    const row = threshCaitlynDecember18.rows[i + 7];
    assert.equal(row.statsUpdated, "2026-12-18");
    assert.equal(row.source, `https://wrchina.gg/c/${champion}/`);
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withThreshCaitlyn.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === threshCaitlynKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-18");
    assert.equal(withThreshCaitlyn.currentRankedCoreSnapshotEvidence[threshCaitlynKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withThreshCaitlyn.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  const jinxAsheKeys = ["jinx|adc", "ashe|adc"];
  assert.deepEqual(jinxAsheDecember18.rows.slice(9).map(roleKey), jinxAsheKeys);
  const withJinxAshe = await load(withVeigarEvidence, december16, kalistaDecember17, jinxAsheDecember18);
  const outsideJinxAshe = (row) => !jinxAsheKeys.includes(roleKey(row));
  assert.deepEqual(withJinxAshe.currentRankedCoreSnapshots.filter(outsideJinxAshe),
    withThreshCaitlyn.currentRankedCoreSnapshots.filter(outsideJinxAshe));
  for (const [i, [champion, lane, cores, runePages]] of [
    ["jinx","adc",[[9.86,52.8,["Yun Tal Wildarrows","Infinity Edge","Runaan's Hurricane"]],[8.84,52.5,["The Collector","Yun Tal Wildarrows","Lord Dominik's Regards"]],[7.93,53.4,["The Collector","Stormrazor","Infinity Edge"]]],[[44.88,48,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]],[24.96,48.6,["Lethal Tempo","Brutal","Coup de Grace","Legend: Alacrity","Nimbus Cloak"]],[9.06,49.4,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]]]],
    ["ashe","adc",[[16.11,55.2,["Stormrazor","Yun Tal Wildarrows","Infinity Edge"]],[8.07,53.3,["Kraken Slayer","Blade of the Ruined King","Guinsoo's Rageblade"]],[7.77,55.1,["Kraken Slayer","Stormrazor","Lord Dominik's Regards"]]],[[57.61,50.8,["Lethal Tempo","Brutal","Cut Down","Legend: Bloodline","Bone Plating"]],[29.39,50.4,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Bone Plating"]],[1.41,49.4,["Lethal Tempo","Brutal","Cut Down","Legend: Alacrity","Zombie Ward"]]]],
  ].entries()) {
    const row = jinxAsheDecember18.rows[i + 9];
    assert.equal(row.statsUpdated, "2026-12-18");
    assert.equal(row.source, `https://wrchina.gg/c/${champion}/`);
    assert.deepEqual(row.cores, cores);
    assert.deepEqual(row.runePages, runePages);
    for (const sets of [cores, runePages]) {
      assert.equal(new Set(sets.map(([, , names]) => [...names].sort().join("|"))).size, 3);
    }
    const active = withJinxAshe.currentRankedCoreSnapshots.filter((entry) => roleKey(entry) === jinxAsheKeys[i]);
    assert.equal(active.length, 1);
    assert.equal(active[0].date, "2026-12-18");
    assert.equal(withJinxAshe.currentRankedCoreSnapshotEvidence[jinxAsheKeys[i]], "confirmed");
    assert.deepEqual(active[0].cores.map(([share, names]) => [share, names]), cores.map(([share, , names]) => [shareLabel(share), names.join(" + ")]));
    assert.deepEqual(withJinxAshe.getCurrentRankedRunePages(champion, lane), runePages.map(([share, , names]) => [shareLabel(share), names]));
  }

  for (const [champion, date, coreShares, runeShares] of [
    ["mel", "2026-12-15", ["14,48%", "13,91%", "7,75%"], ["20,39%", "17,96%", "17,45%"]],
    ["akshan", "2026-12-13", ["19,49%", "13,46%", "4,57%"], ["35,68%", "22,92%", "3,8%"]],
  ]) {
    const active = all.currentRankedCoreSnapshots.filter((entry) => entry.champion === champion && entry.lane === "mid");
    assert.equal(active.length, 1);
    assert.equal(active[0].date, date);
    assert.deepEqual(active[0].cores.map(([share]) => share), coreShares);
    const runes = all.getCurrentRankedRunePages(champion, "mid");
    assert.deepEqual(runes.map(([share]) => share), runeShares);
    assert.ok(runes.every(([, names]) => names.length === 5 && new Set(names).size === 5));
    assert.equal(new Set(runes.map(([, names]) => [...names].sort().join("|"))).size, 3);
    assert.deepEqual(all.getCurrentRankedRunePages(champion, "jungle"), []);
  }
});

test("ranked guide icons recover from sparse or aliased dictionaries without guessing an asset", async () => {
  const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
  const { stripTypeScriptTypes } = await import("node:module");
  const slugSource = read("./ranked-core-snapshots.ts").split("\n")
    .find((line) => line.startsWith("export const rankedEvidenceSlug = ")).replace("export ", "");
  const icons = JSON.parse(read("./ranked-guide-icons.json"));
  const src = read("./ranked-guide-icons.ts").replace(/^import .*;\n/gm, "");
  const js = stripTypeScriptTypes(slugSource + "\nconst verifiedIcons = " + JSON.stringify(icons) + ";\n" + src);
  const { resolveRankedGuideEntity: resolve } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));

  assert.deepEqual(resolve("items", "Heartsteel", { heartsteel: { name: "Сердце стали" } },
    { heartsteel: { imageUrl: "/wr-api/icons/items/heartsteel.png" } }),
  { name: "Сердце стали", imageUrl: "/wr-api/icons/items/heartsteel.png" });
  assert.equal(resolve("items", "Amaranth Twinguard").imageUrl, icons["items:amaranth-twinguard"]);
  assert.match(resolve("items", "Lord Dominik's Regards").imageUrl, /lord-dominiks-regards-image\.webp$/);
  assert.match(resolve("runes", "Hexflash").imageUrl, /hextech-flashtraption-image/);
  assert.match(resolve("runes", "Ixtali Seedjar").imageUrl, /guide-rune-ixtali-seedjar-image\.png$/);
  assert.match(resolve("runes", "Relentless Hunter").imageUrl, /guide-rune-relentless-hunter-image\.png$/);
  assert.equal(resolve("items", "Ixtali Seedjar").imageUrl, null);
  assert.match(resolve("runes", "Unflinching").imageUrl, /perseverance-image/);
  assert.match(resolve("runes", "Summon Aery").imageUrl, /aery-image/);
  assert.match(resolve("runes", "Press the Attack").imageUrl, /empowerment-image/);
  assert.match(resolve("runes", "Dark Harvest").imageUrl, /dark-harvest-image/);
  assert.match(resolve("items", "Gargoyle Stoneplate").imageUrl, /gargoyle-stoneplate-image/);
  for (const [kind, name, asset] of [
    ["items", "Black Mist Scythe", "item-black-mist-scythe"],
    ["items", "Horizon Focus", "item-horizon-focus"],
    ["items", "Seraph's Embrace", "item-seraphs-embrace"],
    ["runes", "Absolute Focus", "rune-absolute-focus"],
    ["runes", "Electrocute", "rune-electrocute"],
    ["runes", "Gathering Storm", "rune-gathering-storm"],
    ["items", "Luden's Echo", "item-ludens-echo"],
    ["items", "Void Staff", "item-void-staff"],
    ["items", "Death's Dance", "item-deaths-dance"],
    ["items", "Divine Sunderer", "item-divine-sunderer"],
    ["items", "Navori Quickblades", "item-navori-quickblades"],
    ["items", "Immortal Shieldbow", "item-immortal-shieldbow"],
    ["items", "Yun Tal Wildarrows", "item-yun-tal-wildarrows"],
    ["items", "Fiendhunter Bolts", "item-fiendhunter-bolts"],
    ["items", "Phantom Dancer", "item-phantom-dancer"],
    ["items", "Echoes of Helia", "item-echoes-of-helia"],
    ["items", "Zeke's Convergence", "item-zekes-convergence"],
    ["items", "Stormrazor", "item-stormrazor"],
    ["runes", "Nimbus Cloak", "rune-nimbus-cloak"],
    ["runes", "Coup de Grace", "rune-coup-de-grace"],
    ["items", "Statikk Shiv", "item-statikk-shiv"],
    ["runes", "Triumph", "rune-triumph"],
    ["items", "Malignance", "item-malignance"],
    ["runes", "Cut Down", "rune-cut-down"],
    ["runes", "Battle Zeal", "rune-battle-zeal"],
    ["runes", "First Strike", "rune-first-strike"],
    ["runes", "Manaflow Band", "rune-manaflow-band"],
    ["runes", "Scorch", "rune-scorch"],
    ["runes", "Transcendence", "rune-transcendence"],
  ]) {
    assert.ok(resolve(kind, name).imageUrl?.endsWith(`/guide-${asset}-image.png`));
  }
  assert.deepEqual(resolve("runes", "Not a real rune"), { name: "Not a real rune", imageUrl: null });
  assert.equal(resolve("runes", "Tyrant").imageUrl, icons["runes:tyrant"]);
  const guide = read("./[slug]/GuideClient.tsx");
  assert.match(guide, /<GuideAssetImage\s+scope="GuideClient\.rankedCoreItem"\s+src=\{item\.imageUrl\}/);
  assert.match(guide, /<GuideAssetImage\s+scope="GuideClient\.rankedRune"\s+src=\{rune\.imageUrl\}/);
  assert.match(guide, /ensureLocalAssetSrc\(scope, src\)/);
});

test("capture guide maps all verified Gwen item and rune ids and counts only missing mappings", async () => {
  const icons = JSON.parse(readFileSync(new URL("./ranked-guide-icons.json", import.meta.url), "utf8"));
  const { stripTypeScriptTypes } = await import("node:module");
  const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
  const slugSource = read("./ranked-core-snapshots.ts").split("\n")
    .find((line) => line.startsWith("export const rankedEvidenceSlug = ")).replace("export ", "");
  const src = read("./ranked-guide-icons.ts").replace(/^import .*;\n/gm, "");
  const js = stripTypeScriptTypes(slugSource + "\nconst verifiedIcons = " + JSON.stringify(icons) + ";\n" + src);
  const { resolveRankedGuideEntity: resolve } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));

  for (const id of [
    "amaranths-twinguard", "dusk-and-dawn", "gluttonous-greaves", "nashors-tooth",
    "rabadons-deathcap", "void-staff", "boots-of-mana", "riftmaker",
  ]) assert.ok(resolve("items", id).imageUrl, `missing Gwen item icon: ${id}`);
  for (const id of [
    "battle-zeal", "bone-plating", "legend-bloodline", "cut-down", "conqueror", "second-wind",
  ]) assert.ok(resolve("runes", id).imageUrl, `missing Gwen rune icon: ${id}`);

  assert.equal(countUnverifiedCaptureSlots(6, [
    ...["a", "b", "c", "d", "e", "f"].map((id, slot) => ({ kind: "item", id, slot })),
  ], "item"), 0);
  assert.equal(countUnverifiedCaptureSlots(5, [
    ...["a", "b", "c", "d", "e"].map((id, slot) => ({ kind: "rune", id, slot })),
  ], "rune"), 0);
  assert.equal(countUnverifiedCaptureSlots(2, [
    { kind: "summonerspell", id: "flash", label: "flash" },
    { kind: "summonerspell", id: "flash", label: "flash" },
    { kind: "summonerspell", id: "ignite", label: "ignite" },
  ], "summonerspell"), 0);
  assert.equal(countUnverifiedCaptureSlots(6, [
    { kind: "item", id: "a" }, { kind: "item", id: "b" }, { kind: "item", id: "c" },
    { kind: "item", id: "d" }, { kind: "item", id: "e" },
  ], "item"), 1);
});
