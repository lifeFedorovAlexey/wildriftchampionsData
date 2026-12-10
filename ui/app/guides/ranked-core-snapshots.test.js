import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("ranked core snapshots keep source dates and verified role trios", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const dates = [...currentSnapshots.matchAll(/^    date: "(\d{4}-\d{2}-\d{2})",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 147);
  assert.equal(dates.filter((date) => date === "2026-12-09").length, 101);
  assert.equal(dates.filter((date) => date === "2026-12-10").length, 46);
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
    ["mel", "mid"], ["caitlyn", "adc"], ["ashe", "adc"], ["maokai", "support"],
    ["wukong", "top"], ["wukong", "jungle"], ["volibear", "top"], ["volibear", "jungle"],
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
    "10,01%", "10,03%", "10,04%", "10,1%", "10,13%", "10,17%", "10,33%", "10,37%",
    "10,39%", "10,41%", "10,44%", "10,49%", "10,53%", "10,55%", "10,72%",
    "10,73%", "10,8%", "10,82%", "10,88%", "10,89%", "11,02%", "11,05%", "11,08%",
    "11,13%", "11,29%", "11,33%", "11,36%", "11,42%", "11,45%", "11,49%", "11,5%",
    "11,51%", "11,55%", "11,76%", "11,85%", "11,93%", "11,95%", "12,09%", "12,21%",
    "12,34%", "12,35%", "12,37%", "12,42%", "12,43%", "12,46%", "12,49%", "12,67%",
    "12,76%", "12,81%", "12,86%", "12,89%", "13,02%", "13,09%", "13,31%", "13,32%",
    "13,52%", "13,60%", "13,79%", "13,8%", "13,87%", "13,9%", "13,98%", "14,1%",
    "14,24%", "14,32%", "14,36%", "14,38%", "14,44%", "14,48%", "14,63%", "14,72%",
    "14,79%", "14,82%", "14,94%", "15,01%", "15,15%", "15,18%", "15,23%", "15,25%",
    "15,35%", "15,46%", "15,56%", "15,58%", "15,63%", "15,93%", "15,95%", "15,96%",
    "16,2%", "16,21%", "16,31%", "16,35%", "16,67%", "16,68%", "16,73%", "16,77%",
    "16,83%", "16,89%", "16,93%", "17,08%", "17,09%", "17,34%", "17,48%",
    "17,73%", "18%", "18,07%", "18,27%", "18,48%", "18,5%", "18,71%",
    "18,9%", "18,96%", "19,13%", "19,14%", "19,32%", "19,5%", "19,53%", "19,55%",
    "19,7%", "19,83%", "19,84%", "19,93%", "2,34%", "2,44%", "2,45%",
    "2,56%", "2,59%", "2,75%", "2,85%", "2,87%", "2,93%", "2,97%", "2,99%",
    "20,03%", "20,17%", "20,43%", "20,45%", "20,53%",
    "20,59%", "20,62%", "20,71%", "20,84%", "20,86%", "20,93%", "21,07%", "21,13%",
    "21,23%", "21,64%", "21,67%", "21,75%", "21,76%", "21,77%", "21,8%", "21,89%",
    "22%", "22,04%", "22,18%", "22,4%", "22,5%", "22,61%", "22,62%", "22,79%",
    "22,95%", "23,25%", "23,35%", "23,51%", "23,74%", "23,83%", "24,2%", "24,28%",
    "24,42%", "24,66%", "24,99%", "25,03%", "25,15%", "25,21%", "25,34%", "25,42%",
    "25,47%", "25,54%", "25,99%", "26,6%", "27,39%", "27,64%", "27,99%", "28,1%",
    "28,46%", "28,92%", "29,75%", "3,08%", "3,1%", "3,12%", "3,19%", "3,29%",
    "3,31%", "3,33%", "3,37%", "3,39%", "3,48%", "3,51%", "3,57%", "3,63%",
    "3,72%", "3,75%", "3,79%", "3,82%", "3,83%", "3,84%", "3,9%", "3,91%",
    "30,92%", "31,02%", "31,04%", "32,15%", "32,18%", "32,61%", "33,17%", "33,95%",
    "34%", "34,43%", "34,81%", "36,37%", "36,39%", "37,88%", "38,05%", "39,21%",
    "39,6%", "4%", "4,09%", "4,11%", "4,2%", "4,3%", "4,38%", "4,43%",
    "4,44%", "4,46%", "4,49%", "4,5%", "4,6%", "4,66%", "4,8%", "4,91%",
    "4,99%", "41,06%", "41,19%", "43,23%", "43,51%", "44,23%", "44,9%", "45,19%",
    "45,45%", "46,34%", "47,8%", "48,01%", "5,06%", "5,08%", "5,11%", "5,25%",
    "5,26%", "5,3%", "5,31%", "5,33%", "5,35%", "5,44%", "5,47%",
    "5,48%", "5,5%", "5,53%", "5,55%", "5,56%", "5,67%", "5,74%", "5,75%",
    "5,76%", "5,78%", "5,79%", "5,88%", "5,93%", "50,63%", "52,55%", "6%",
    "6,07%", "6,12%", "6,13%", "6,16%", "6,24%", "6,25%", "6,27%", "6,28%",
    "6,3%", "6,35%", "6,42%", "6,48%", "6,57%", "6,58%", "6,62%",
    "6,65%", "6,69%", "6,76%", "6,78%", "6,82%", "6,85%", "6,88%", "6,91%",
    "6,97%", "61,32%", "7,02%", "7,03%", "7,04%", "7,09%", "7,17%", "7,18%",
    "7,19%", "7,23%", "7,28%", "7,29%", "7,3%", "7,37%", "7,39%", "7,42%",
    "7,44%", "7,48%", "7,51%", "7,52%", "7,54%", "7,57%", "7,59%", "7,62%",
    "7,68%", "7,69%", "7,8%", "7,83%", "7,84%", "7,87%", "7,91%",
    "7,94%", "7,95%", "8%", "8,04%", "8,05%", "8,12%", "8,21%", "8,26%",
    "8,28%", "8,32%", "8,34%", "8,35%", "8,43%", "8,48%", "8,64%",
    "8,69%", "8,76%", "8,82%", "8,83%", "8,85%", "8,88%", "8,89%", "8,9%",
    "8,98%", "9,04%", "9,1%", "9,13%", "9,18%", "9,26%", "9,41%",
    "9,42%", "9,43%", "9,46%", "9,48%", "9,5%", "9,51%", "9,6%", "9,65%",
    "9,77%", "9,78%", "9,79%",
    "16,38%", "19,17%", "19,42%", "24,52%", "47,06%", "4,42%", "4,93%", "6,32%",
    "6,45%", "7,27%", "8,58%", "13,81%",
  
    "24,92%", "19,63%", "6,59%", "15,24%", "14,43%", "5,87%", "59,32%", "5,64%", "4,7%", "20,82%", "7,93%", "20,74%", "17,85%", "20,83%", "10,24%", "5,29%",]) {
    assert.ok(currentSnapshots.includes('["' + rate + '"'), rate);
  }
});



test("2026-12-10 China Diamond+ rows match the verified role blocks", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const freshDates = [...currentSnapshots.matchAll(/^    date: "2026-12-10",$/gm)];
  assert.equal(freshDates.length, 46);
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
    "    date: \"2026-12-10\",\n    champion: \"hwei\", lane: \"support\", source: \"https://wrchina.gg/c/hwei/\",\n    cores: [\n      [\"31,04%\", \"Black Mist Scythe + Blackfire Torch + Horizon Focus\"],\n      [\"12,86%\", \"Black Mist Scythe + Blackfire Torch + Infinity Orb\"],\n      [\"5,56%\", \"Black Mist Scythe + Blackfire Torch + Rabadon’s Deathcap\"],\n    ],\n  },","    date: \"2026-12-10\",\n    champion: \"fizz\", lane: \"jungle\", source: \"https://wrchina.gg/c/fizz/\",\n    cores: [\n      [\"47,8%\", \"Lich Bane + Rabadon's Deathcap + Infinity Orb\"],\n      [\"7,09%\", \"Lich Bane + Stormsurge + Rabadon's Deathcap\"],\n      [\"6,24%\", \"Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass\"],","    date: \"2026-12-10\",\n    champion: \"fizz\", lane: \"mid\", source: \"https://wrchina.gg/c/fizz/\",\n    cores: [\n      [\"20,93%\", \"Lich Bane + Rabadon's Deathcap + Void Staff\"],\n      [\"18,07%\", \"Lich Bane + Rabadon's Deathcap + Infinity Orb\"],\n      [\"8,26%\", \"Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass\"],","    date: \"2026-12-10\",\n    champion: \"reksai\", lane: \"jungle\", source: \"https://wrchina.gg/c/reksai/\",\n    cores: [\n      [\"12,43%\", \"The Collector + Mortal Reminder + Infinity Edge\"],\n      [\"9,43%\", \"Trinity Force + Stridebreaker + Black Cleaver\"],\n      [\"4,2%\", \"Trinity Force + Stridebreaker + Death's Dance\"],",
    "    date: \"2026-12-10\",\n    champion: \"mordekaiser\", lane: \"top\", source: \"https://wrchina.gg/c/mordekaiser/\",\n    cores: [\n      [\"10,8%\", \"Riftmaker + Dusk and Dawn + Void Staff\"],\n      [\"7,28%\", \"Riftmaker + Hextech Rocketbelt + Void Staff\"],\n      [\"5,88%\", \"Dusk and Dawn + Abyssal Mask + Riftmaker\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"mel\", lane: \"mid\", source: \"https://wrchina.gg/c/mel/\",\n    cores: [\n      [\"16,2%\", \"Blackfire Torch + Liandry's Torment + Void Staff\"],\n      [\"9,48%\", \"Luden's Echo + Cryptbloom + Rabadon's Deathcap\"],\n      [\"8,69%\", \"Blackfire Torch + Cryptbloom + Rabadon's Deathcap\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"master-yi\", lane: \"jungle\", source: \"https://wrchina.gg/c/master-yi/\",\n    cores: [\n      [\"33,17%\", \"Kraken Slayer + Guinsoo's Rageblade + Blade of The Ruined King\"],\n      [\"5,67%\", \"Kraken Slayer + Guinsoo's Rageblade + Black Cleaver\"],\n      [\"2,59%\", \"Blade of The Ruined King + The Collector + Lord Dominik's Regards\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"caitlyn\", lane: \"adc\", source: \"https://wrchina.gg/c/caitlyn/\",\n    cores: [\n      [\"15,56%\", \"The Collector + Hexoptics C44 + Infinity Edge\"],\n      [\"8,83%\", \"The Collector + Stormrazor + Mortal Reminder\"],\n      [\"6,88%\", \"Yun Tal Wildarrows + Infinity Edge + Lord Dominik's Regards\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"ashe\", lane: \"adc\", source: \"https://wrchina.gg/c/ashe/\",\n    cores: [\n      [\"15,96%\", \"Stormrazor + Yun Tal Wildarrows + Infinity Edge\"],\n      [\"7,59%\", \"Kraken Slayer + Stormrazor + Lord Dominik's Regards\"],\n      [\"4,3%\", \"Stormrazor + Runaan's Hurricane + Infinity Edge\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"darius\", lane: \"top\", source: \"https://wrchina.gg/c/darius/\",\n    cores: [\n      [\"14,72%\", \"Stridebreaker + Sterak's Gage + Sundered Sky\"],\n      [\"10,03%\", \"Stridebreaker + Sterak's Gage + Amaranth Twinguard\"],\n      [\"7,37%\", \"Stridebreaker + Mortal Reminder + Sterak's Gage\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"darius\", lane: \"jungle\", source: \"https://wrchina.gg/c/darius/\",\n    cores: [\n      [\"18,27%\", \"Trinity Force + Sterak's Gage + Amaranth Twinguard\"],\n      [\"9,42%\", \"Trinity Force + The Collector + Galeforce\"],\n      [\"5,55%\", \"Trinity Force + Sterak's Gage + Death's Dance\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"maokai\", lane: \"support\", source: \"https://wrchina.gg/c/maokai/\",\n    cores: [\n      [\"24,42%\", \"Bulwark of the Mountain + Fimbulwinter + Radiant Virtue\"],\n      [\"11,76%\", \"Bulwark of the Mountain + Warmog's Armor + Thornmail\"],\n      [\"3,31%\", \"Bulwark of the Mountain + Hollow Radiance + Zeke's Convergence\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"wukong\", lane: \"top\", source: \"https://wrchina.gg/c/wukong/\",\n    cores: [\n      [\"6,78%\", \"Sunfire Aegis + Divine Sunderer + Thornmail\"],\n      [\"3,83%\", \"Hollow Radiance + Divine Sunderer + Thornmail\"],\n      [\"2,56%\", \"Trinity Force + Eclipse + Mortal Reminder\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"wukong\", lane: \"jungle\", source: \"https://wrchina.gg/c/wukong/\",\n    cores: [\n      [\"20,59%\", \"Trinity Force + Sundered Sky + Black Cleaver\"],\n      [\"7,94%\", \"Eclipse + Sundered Sky + Mortal Reminder\"],\n      [\"7,91%\", \"Trinity Force + Serpent's Fang + Mortal Reminder\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"volibear\", lane: \"top\", source: \"https://wrchina.gg/c/volibear/\",\n    cores: [\n      [\"18,71%\", \"Heartsteel + Statikk Shiv + Dusk and Dawn\"],\n      [\"3,91%\", \"Heartsteel + Hullbreaker + Unending Despair\"],\n      [\"3,51%\", \"Heartsteel + Dusk and Dawn + Guinsoo's Rageblade\"],\n    ],\n  },",
    "    date: \"2026-12-10\",\n    champion: \"volibear\", lane: \"jungle\", source: \"https://wrchina.gg/c/volibear/\",\n    cores: [\n      [\"15,35%\", \"Dusk and Dawn + Guinsoo's Rageblade + Death's Dance\"],\n      [\"6,69%\", \"Statikk Shiv + Dusk and Dawn + Riftmaker\"],\n      [\"3,75%\", \"Dusk and Dawn + Navori Quickblades + Hullbreaker\"],\n    ],\n  },",
  ]) {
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
  const refreshedAfterQuarantine = new Set([
    "shyvana|jungle", "talon|jungle", "mel|mid", "caitlyn|adc", "ashe|adc",
    "maokai|support", "wukong|top", "wukong|jungle", "volibear|top", "volibear|jungle",
    "aatrox|top", "aatrox|jungle", "morgana|mid", "morgana|support", "lux|support", "lux|mid",
  ]);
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
      assert.ok(refreshedAfterQuarantine.has(key), `unexpected active role with stale history: ${key}`);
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

  assert.equal(blockCount, 147);
  assert.equal(new Set([...snapshots.matchAll(blockPattern)].map(([, , champion]) => champion)).size, 118);
  assert.equal(totalRowCount, 438);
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
    currentLaneSlotsConfirmed: 63,
    staleLaneObservations: 81,
    previouslyPublishedLaneSlotsSkipped: 19,
    otherLaneSlotsUnconfirmed: 557,
    acceptedFullSixItemFiveRuneSpellLoadouts: 0,
  });
  const currentSnapshots = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const confirmed = current.entries.flatMap(({ slug, laneChecks }) => laneChecks
    .filter(({ status }) => status === "confirmed_current_7_3h_core_triples")
    .map(({ lane, statsUpdated, rank, region, rows }) => ({ slug, lane, statsUpdated, rank, region, rows })));
  assert.equal(confirmed.length, 63);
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
    ["mordekaiser", "Baron", "top", "https://wrchina.gg/c/mordekaiser/", [
      [10.8, "10,8%", ["Riftmaker","Dusk and Dawn","Void Staff"]],
      [7.28, "7,28%", ["Riftmaker","Hextech Rocketbelt","Void Staff"]],
      [5.88, "5,88%", ["Dusk and Dawn","Abyssal Mask","Riftmaker"]],
    ]],
    ["mel", "Mid", "mid", "https://wrchina.gg/c/mel/", [
      [16.2, "16,2%", ["Blackfire Torch","Liandry's Torment","Void Staff"]],
      [9.48, "9,48%", ["Luden's Echo","Cryptbloom","Rabadon's Deathcap"]],
      [8.69, "8,69%", ["Blackfire Torch","Cryptbloom","Rabadon's Deathcap"]],
    ]],
    ["master-yi", "Jungle", "jungle", "https://wrchina.gg/c/master-yi/", [
      [33.17, "33,17%", ["Kraken Slayer","Guinsoo's Rageblade","Blade of The Ruined King"]],
      [5.67, "5,67%", ["Kraken Slayer","Guinsoo's Rageblade","Black Cleaver"]],
      [2.59, "2,59%", ["Blade of The Ruined King","The Collector","Lord Dominik's Regards"]],
    ]],
    ["caitlyn", "Duo (ADC)", "adc", "https://wrchina.gg/c/caitlyn/", [
      [15.56, "15,56%", ["The Collector","Hexoptics C44","Infinity Edge"]],
      [8.83, "8,83%", ["The Collector","Stormrazor","Mortal Reminder"]],
      [6.88, "6,88%", ["Yun Tal Wildarrows","Infinity Edge","Lord Dominik's Regards"]],
    ]],
    ["ashe", "Duo (ADC)", "adc", "https://wrchina.gg/c/ashe/", [
      [15.96, "15,96%", ["Stormrazor","Yun Tal Wildarrows","Infinity Edge"]],
      [7.59, "7,59%", ["Kraken Slayer","Stormrazor","Lord Dominik's Regards"]],
      [4.3, "4,3%", ["Stormrazor","Runaan's Hurricane","Infinity Edge"]],
    ]],
    ["darius", "Baron", "top", "https://wrchina.gg/c/darius/", [
      [14.72, "14,72%", ["Stridebreaker","Sterak's Gage","Sundered Sky"]],
      [10.03, "10,03%", ["Stridebreaker","Sterak's Gage","Amaranth Twinguard"]],
      [7.37, "7,37%", ["Stridebreaker","Mortal Reminder","Sterak's Gage"]],
    ]],
    ["darius", "Jungle", "jungle", "https://wrchina.gg/c/darius/", [
      [18.27, "18,27%", ["Trinity Force","Sterak's Gage","Amaranth Twinguard"]],
      [9.42, "9,42%", ["Trinity Force","The Collector","Galeforce"]],
      [5.55, "5,55%", ["Trinity Force","Sterak's Gage","Death's Dance"]],
    ]],
    ["maokai", "Support", "support", "https://wrchina.gg/c/maokai/", [
      [24.42, "24,42%", ["Bulwark of the Mountain","Fimbulwinter","Radiant Virtue"]],
      [11.76, "11,76%", ["Bulwark of the Mountain","Warmog's Armor","Thornmail"]],
      [3.31, "3,31%", ["Bulwark of the Mountain","Hollow Radiance","Zeke's Convergence"]],
    ]],
    ["wukong", "Baron", "top", "https://wrchina.gg/c/wukong/", [
      [6.78, "6,78%", ["Sunfire Aegis","Divine Sunderer","Thornmail"]],
      [3.83, "3,83%", ["Hollow Radiance","Divine Sunderer","Thornmail"]],
      [2.56, "2,56%", ["Trinity Force","Eclipse","Mortal Reminder"]],
    ]],
    ["wukong", "Jungle", "jungle", "https://wrchina.gg/c/wukong/", [
      [20.59, "20,59%", ["Trinity Force","Sundered Sky","Black Cleaver"]],
      [7.94, "7,94%", ["Eclipse","Sundered Sky","Mortal Reminder"]],
      [7.91, "7,91%", ["Trinity Force","Serpent's Fang","Mortal Reminder"]],
    ]],
    ["volibear", "Baron", "top", "https://wrchina.gg/c/volibear/", [
      [18.71, "18,71%", ["Heartsteel","Statikk Shiv","Dusk and Dawn"]],
      [3.91, "3,91%", ["Heartsteel","Hullbreaker","Unending Despair"]],
      [3.51, "3,51%", ["Heartsteel","Dusk and Dawn","Guinsoo's Rageblade"]],
    ]],
    ["volibear", "Jungle", "jungle", "https://wrchina.gg/c/volibear/", [
      [15.35, "15,35%", ["Dusk and Dawn","Guinsoo's Rageblade","Death's Dance"]],
      [6.69, "6,69%", ["Statikk Shiv","Dusk and Dawn","Riftmaker"]],
      [3.75, "3,75%", ["Dusk and Dawn","Navori Quickblades","Hullbreaker"]],
    ]],
    ["amumu", "Jungle", "jungle", "https://wrchina.gg/c/amumu/", [
      [8.58, "8,58%", ["Thornmail", "Kaenic Rookern", "Randuin's Omen"]],
      [7.27, "7,27%", ["Hollow Radiance", "Thornmail", "Amaranth Twinguard"]],
      [6.45, "6,45%", ["Radiant Virtue", "Thornmail", "Mantle of the Twelfth Hour"]],
    ]],
    ["jhin", "Duo (ADC)", "adc", "https://wrchina.gg/c/jhin/", [
      [19.42, "19,42%", ["The Collector", "Infinity Edge", "Rapid Firecannon"]],
      [19.17, "19,17%", ["The Collector", "Stormrazor", "Infinity Edge"]],
      [7.69, "7,69%", ["The Collector", "Stormrazor", "Lord Dominik's Regards"]],
    ]],
    ["morgana", "Mid", "mid", "https://wrchina.gg/c/morgana/", [
      [47.06, "47,06%", ["Blackfire Torch", "Liandry's Torment", "Rylai's Crystal Scepter"]],
      [4.93, "4,93%", ["Liandry's Torment", "Rylai's Crystal Scepter", "Infinity Orb"]],
      [4.42, "4,42%", ["Blackfire Torch", "Liandry's Torment", "Morellonomicon"]],
    ]],
    ["aatrox", "Baron", "top", "https://wrchina.gg/c/aatrox/", [
      [16.38, "16,38%", ["Eclipse", "Death's Dance", "Serylda's Grudge"]],
      [8.64, "8,64%", ["Eclipse", "Sundered Sky", "Serylda's Grudge"]],
      [6.32, "6,32%", ["Eclipse", "Sundered Sky", "Death's Dance"]],
    ]],
    ["lux", "Support", "support", "https://wrchina.gg/c/lux/", [
      [24.52, "24,52%", ["Black Mist Scythe", "Luden's Echo", "Horizon Focus"]],
      [13.81, "13,81%", ["Black Mist Scythe", "Luden's Echo", "Infinity Orb"]],
      [8.48, "8,48%", ["Black Mist Scythe", "Infinity Orb", "Echoes of Helia"]],
    ]],
    ["morgana", "Support", "support", "https://wrchina.gg/c/morgana/", [
      [24.92, "24,92%", ["Black Mist Scythe", "Blackfire Torch", "Liandry's Torment"]],
      [19.63, "19,63%", ["Black Mist Scythe", "Blackfire Torch", "Rylai's Crystal Scepter"]],
      [6.59, "6,59%", ["Black Mist Scythe", "Diadem of Songs", "Echoes of Helia"]],
    ]],
    ["aatrox", "Jungle", "jungle", "https://wrchina.gg/c/aatrox/", [
      [15.24, "15,24%", ["Stridebreaker", "The Collector", "Lord Dominik's Regards"]],
      [14.43, "14,43%", ["Youmuu's Ghostblade", "Sundered Sky", "Lord Dominik's Regards"]],
      [5.87, "5,87%", ["Eclipse", "Serylda's Grudge", "Death's Dance"]],
    ]],
    ["lux", "Mid", "mid", "https://wrchina.gg/c/lux/", [
      [59.32, "59,32%", ["Luden's Echo", "Infinity Orb", "Rabadon's Deathcap"]],
      [5.64, "5,64%", ["Luden's Echo", "Infinity Orb", "Zhonya's Hourglass"]],
      [4.7, "4,7%", ["Luden's Echo", "Infinity Orb", "Morellonomicon"]],
    ]],
    ["camille", "Baron", "top", "https://wrchina.gg/c/camille/", [
      [20.82, "20,82%", ["Trinity Force", "Hullbreaker", "Serpent's Fang"]],
      [7.93, "7,93%", ["Trinity Force", "Eclipse", "Spear of Shojin"]],
      [6, "6%", ["Trinity Force", "Hullbreaker", "Sterak’s Gage"]],
    ]],
    ["corki", "Duo (ADC)", "adc", "https://wrchina.gg/c/corki/", [
      [20.74, "20,74%", ["Essence Reaver", "Stormrazor", "Lord Dominik's Regards"]],
      [17.85, "17,85%", ["Essence Reaver", "Stormrazor", "Infinity Edge"]],
      [16.83, "16,83%", ["Essence Reaver", "Stormrazor", "Mortal Reminder"]],
    ]],
    ["leona", "Support", "support", "https://wrchina.gg/c/leona/", [
      [20.83, "20,83%", ["Bulwark of the Mountain", "Heartsteel", "Radiant Virtue"]],
      [10.24, "10,24%", ["Bulwark of the Mountain", "Sunfire Aegis", "Radiant Virtue"]],
      [5.29, "5,29%", ["Bulwark of the Mountain", "Dawnshroud", "Gargoyle Stoneplate"]],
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
    ["akshan", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["diana", "Jungle", "7.3f", "2026-12-09", "2026-12-09"],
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
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-10").length, 46);
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-09").length, 17);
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
