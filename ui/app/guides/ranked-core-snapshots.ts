import december13Evidence from "./ranked-core-evidence-2026-12-13.json";
import december15Evidence from "./ranked-core-evidence-2026-12-15.json";
import december16Evidence from "./ranked-core-evidence-2026-12-16.json";
import december17Evidence from "./ranked-core-evidence-2026-12-17.json";

export const rankedCoreSnapshotPatch = "7.3h";

export const rankedCoreSnapshots = [
  {
    date: "2026-12-10",
    champion: "janna", lane: "support", source: "https://wrchina.gg/c/janna/",
    cores: [
      ["19,45%", "Black Mist Scythe + Ardent Censer + Harmonic Echo"],
      ["9,59%", "Bulwark of the Mountain + Diadem of Songs + Warmog's Armor"],
      ["7,86%", "Bulwark of the Mountain + Ardent Censer + Harmonic Echo"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "rammus", lane: "jungle", source: "https://wrchina.gg/c/rammus/",
    cores: [
      ["19,61%", "Thornmail + Iceborn Gauntlet + Amaranth Twinguard"],
      ["17,29%", "Thornmail + Dawnshroud + Iceborn Gauntlet"],
      ["5,55%", "Thornmail + Frozen Heart + Amaranth Twinguard"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "vayne", lane: "top", source: "https://wrchina.gg/c/vayne/",
    cores: [
      ["8,43%", "Phantom Dancer + Blade of the Ruined King + Terminus"],
      ["5,75%", "Kraken Slayer + Guinsoo’s Rageblade + Blade of the Ruined King"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "vayne", lane: "adc", source: "https://wrchina.gg/c/vayne/",
    cores: [
      ["21,75%", "Kraken Slayer + Guinsoo’s Rageblade + Blade of the Ruined King"],
      ["11,08%", "Kraken Slayer + Guinsoo’s Rageblade + Terminus"],
      ["7,59%", "Kraken Slayer + Stormrazor + Bloodthirster"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ezreal", lane: "adc", source: "https://wrchina.gg/c/ezreal/",
    cores: [
      ["23,83%", "Muramana + Trinity Force + Serylda's Grudge"],
      ["12,09%", "Muramana + Essence Reaver + Mortal Reminder"],
      ["9,51%", "Muramana + Trinity Force + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "nocturne", lane: "jungle", source: "https://wrchina.gg/c/nocturne/",
    cores: [
      ["46,34%", "Duskblade of Draktharr + The Collector + Lord Dominik's Regards"],
      ["7,69%", "Duskblade of Draktharr + The Collector + Mortal Reminder"],
      ["3,08%", "Duskblade of Draktharr + Serpent's Fang + Fiendhunter Bolts"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "katarina", lane: "mid", source: "https://wrchina.gg/c/katarina/",
    cores: [
      ["11,13%", "Stormsurge + Infinity Orb + Rabadon’s Deathcap"],
      ["10,17%", "Infinity Orb + Rabadon’s Deathcap + Zhonya’s Hourglass"],
      ["8,76%", "Infinity Orb + Rabadon’s Deathcap + Void Staff"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "renekton", lane: "top", source: "https://wrchina.gg/c/renekton/",
    cores: [
      ["13,60%", "Hullbreaker + Radiant Virtue + Amaranth Twinguard", ["hullbreaker", "radiant-virtue", "amaranth-twinguard"]],
      ["12,76%", "Blade of the Ruined King + Mortal Reminder + Hullbreaker", ["blade-of-the-ruined-king", "mortal-reminder", "hullbreaker"]],
    ],
  },
  {
    date: "2026-12-09",
    champion: "vex", lane: "mid", source: "https://wrchina.gg/?champ=10141",
    cores: [
      ["27,39%", "Luden's Echo + Stormsurge + Infinity Orb", ["ludens-echo", "stormsurge", "infinity-orb"]],
      ["19,53%", "Stormsurge + Infinity Orb + Rabadon's Deathcap", ["stormsurge", "infinity-orb", "rabadons-deathcap"]],
      ["7,69%", "Stormsurge + Infinity Orb + Zhonya's Hourglass", ["stormsurge", "infinity-orb", "zhonyas-hourglass"]],
    ],
  },
  {
    date: "2026-12-09",
    champion: "twisted-fate", lane: "mid", source: "https://wrchina.gg/c/twisted-fate/",
    cores: [
      ["20,17%", "Nashor's Tooth + Lich Bane + Rapid Firecannon", ["nashors-tooth", "lich-bane", "rapid-firecannon"]],
      ["9,5%", "Hextech Rocketbelt + Lich Bane + Rapid Firecannon", ["hextech-rocketbelt", "lich-bane", "rapid-firecannon"]],
      ["7,42%", "Nashor's Tooth + Stormsurge + Infinity Orb", ["nashors-tooth", "stormsurge", "infinity-orb"]],
    ],
  },
  {
    date: "2026-12-09",
    champion: "varus", lane: "adc", source: "https://wrchina.gg/c/varus/",
    cores: [
      ["43,51%", "Blade of the Ruined King + Guinsoo's Rageblade + Terminus", ["blade-of-the-ruined-king", "guinsoos-rageblade", "terminus"]],
      ["6,57%", "Guinsoo's Rageblade + Infinity Orb + Terminus", ["guinsoos-rageblade", "infinity-orb", "terminus"]],
      ["6,42%", "Blade of the Ruined King + Guinsoo's Rageblade + Runaan's Hurricane", ["blade-of-the-ruined-king", "guinsoos-rageblade", "runaans-hurricane"]],
    ],
  },
  {
    date: "2026-12-09",
    champion: "lissandra", lane: "mid", source: "https://wrchina.gg/c/lissandra/",
    cores: [
      ["21,23%", "Malignance + Stormsurge + Void Staff", ["malignance", "stormsurge", "void-staff"]],
      ["15,23%", "Malignance + Imperial Mandate + Cryptobloom", ["malignance", "imperial-mandate", null]],
      ["5,93%", "Malignance + Cryptobloom + Rabadon's Deathcap", ["malignance", null, "rabadons-deathcap"]],
    ],
  },
  {
    date: "2026-12-09",
    champion: "xayah", lane: "adc", source: "https://wrchina.gg/c/xayah/",
    cores: [
      ["25,47%", "Essence Reaver + Navori Quickblades + Mortal Reminder"],
      ["19,14%", "Essence Reaver + Yun Tal Wildarrows + Infinity Edge"],
      ["4,11%", "Stormrazor + Yun Tal Wildarrows + Infinity Edge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "urgot", lane: "top", source: "https://wrchina.gg/c/urgot/",
    cores: [
      ["11,36%", "Black Cleaver + Thornmail + Gargoyle Stoneplate"],
      ["8,05%", "Heartsteel + Titanic Hydra + Mantle of the Twelfth Hour"],
      ["6,13%", "Heartsteel + Titanic Hydra + Gargoyle Stoneplate"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "poppy", lane: "top", source: "https://wrchina.gg/c/poppy/",
    cores: [
      ["17,09%", "Heartsteel + Sunfire Aegis + Thornmail"],
      ["7,29%", "Heartsteel + Sunfire Aegis + Force of Nature"],
      ["4,44%", "Sunfire Aegis + Thornmail + Unending Despair"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "garen", lane: "top", source: "https://wrchina.gg/c/garen/",
    cores: [
      ["16,35%", "Black Cleaver + Hullbreaker + Dead Man's Plate"],
      ["2,85%", "Black Cleaver + Hullbreaker + Thornmail"],
      ["2,34%", "Black Cleaver + Hullbreaker + Force of Nature"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "mordekaiser", lane: "top", source: "https://wrchina.gg/c/mordekaiser/",
    cores: [
      ["10,75%", "Riftmaker + Dusk and Dawn + Void Staff"],
      ["6,59%", "Riftmaker + Hextech Rocketbelt + Void Staff"],
      ["5,79%", "Dusk and Dawn + Abyssal Mask + Riftmaker"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "ahri", lane: "mid", source: "https://wrchina.gg/c/ahri/",
    cores: [
      ["45,45%", "Luden's Echo + Lich Bane + Rabadon's Deathcap"],
      ["11,85%", "Malignance + Infinity Orb + Rabadon's Deathcap"],
      ["3,37%", "Luden's Echo + Malignance + Rabadon's Deathcap"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "kaisa", lane: "adc", source: "https://wrchina.gg/c/kaisa/",
    cores: [
      ["50,63%", "Kraken Slayer + Guinsoo's Rageblade + Terminus"],
      ["10,73%", "Kraken Slayer + Blade of The Ruined King + Guinsoo's Rageblade"],
      ["3,79%", "Kraken Slayer + Guinsoo's Rageblade + Runaan's Hurricane"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "reksai", lane: "jungle", source: "https://wrchina.gg/c/reksai/",
    cores: [
      ["12,43%", "The Collector + Mortal Reminder + Infinity Edge"],
      ["9,43%", "Trinity Force + Stridebreaker + Black Cleaver"],
      ["4,2%", "Trinity Force + Stridebreaker + Death's Dance"],
    ],
  },

  {
    date: "2026-12-10",
    champion: "fizz", lane: "jungle", source: "https://wrchina.gg/c/fizz/",
    cores: [
      ["47,8%", "Lich Bane + Rabadon's Deathcap + Infinity Orb"],
      ["7,09%", "Lich Bane + Stormsurge + Rabadon's Deathcap"],
      ["6,24%", "Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "fizz", lane: "mid", source: "https://wrchina.gg/c/fizz/",
    cores: [
      ["20,93%", "Lich Bane + Rabadon's Deathcap + Void Staff"],
      ["18,07%", "Lich Bane + Rabadon's Deathcap + Infinity Orb"],
      ["8,26%", "Lich Bane + Rabadon's Deathcap + Zhonya's Hourglass"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "yunara", lane: "adc", source: "https://wrchina.gg/c/yunara/",
    cores: [
      ["16,31%", "Stormrazor + Yun Tal Wildarrows + Infinity Edge"],
      ["10,49%", "Stormrazor + Runaan's Hurricane + Infinity Edge"],
      ["7,52%", "Kraken Slayer + Runaan's Hurricane + Infinity Edge"],
    ],
  },




  {
    date: "2026-12-10",
    champion: "vladimir", lane: "mid", source: "https://wrchina.gg/c/vladimir/",
    cores: [
      ["30,92%", "Stormsurge + Cosmic Drive + Rabadon's Deathcap"],
      ["8,04%", "Stormsurge + Infinity Orb + Rabadon's Deathcap"],
      ["7,18%", "Stormsurge + Infinity Orb + Cryptbloom"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "vladimir", lane: "top", source: "https://wrchina.gg/c/vladimir/",
    cores: [
      ["18%", "Cosmic Drive + Hextech Rocketbelt + Rabadon's Deathcap"],
      ["13,32%", "Stormsurge + Cosmic Drive + Rabadon's Deathcap"],
      ["2,87%", "Stormsurge + Infinity Orb + Rabadon's Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "zyra", lane: "support", source: "https://wrchina.gg/c/zyra/",
    cores: [
      ["25,15%", "Black Mist Scythe + Liandry's Torment + Rylai's Crystal Scepter"],
      ["14,38%", "Black Mist Scythe + Liandry's Torment + Morellonomicon"],
      ["9,46%", "Black Mist Scythe + Blackfire Torch + Liandry's Torment"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "zyra", lane: "mid", source: "https://wrchina.gg/c/zyra/",
    cores: [
      ["23,25%", "Liandry's Torment + Rylai's Crystal Scepter + Cryptbloom"],
      ["13,52%", "Blackfire Torch + Liandry's Torment + Rylai's Crystal Scepter"],
      ["8%", "Liandry's Torment + Rylai's Crystal Scepter + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "zed", lane: "jungle", source: "https://wrchina.gg/c/zed/",
    cores: [
      ["45,19%", "Youmuu's Ghostblade + Eclipse + Serylda's Grudge"],
      ["7,19%", "Eclipse + Serpent's Fang + Serylda's Grudge"],
      ["4,49%", "Youmuu's Ghostblade + Eclipse + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "zed", lane: "mid", source: "https://wrchina.gg/c/zed/",
    cores: [
      ["22,95%", "Eclipse + Serpent's Fang + Serylda's Grudge"],
      ["13,52%", "Eclipse + Trinity Force + Serylda's Grudge"],
      ["10,37%", "Youmuu's Ghostblade + Eclipse + Serylda's Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "braum", lane: "support", source: "https://wrchina.gg/c/braum/",
    cores: [
      ["24,99%", "Bulwark of the Mountain + Knight's Vow + Radiant Virtue"],
      ["11,5%", "Bulwark of the Mountain + Warmog's Armor + Knight's Vow"],
      ["7,57%", "Bulwark of the Mountain + Radiant Virtue + Warmog's Armor"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "smolder", lane: "adc", source: "https://wrchina.gg/c/smolder/",
    cores: [
      ["44,23%", "Muramana + Trinity Force + Serylda's Grudge"],
      ["10,04%", "Muramana + Iceborn Gauntlet + Serylda's Grudge"],
      ["7,44%", "Muramana + Trinity Force + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "smolder", lane: "top", source: "https://wrchina.gg/c/smolder/",
    cores: [
      ["28,92%", "Muramana + Trinity Force + Serylda's Grudge"],
      ["14,82%", "Muramana + Iceborn Gauntlet + Serylda's Grudge"],
      ["4,2%", "Muramana + Trinity Force + Mortal Reminder"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "thresh", lane: "support", source: "https://wrchina.gg/c/thresh/",
    cores: [
      ["14,24%", "Bulwark of the Mountain + Warmog's Armor + Randuin's Omen"],
      ["13,98%", "Bulwark of the Mountain + Warmog's Armor + Force of Nature"],
      ["6,58%", "Bulwark of the Mountain + Fimbulwinter + Warmog's Armor"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "amumu", lane: "jungle", source: "https://wrchina.gg/c/amumu/",
    cores: [
      ["8,66%", "Thornmail + Kaenic Rookern + Randuin's Omen"],
      ["7,23%", "Hollow Radiance + Thornmail + Amaranth Twinguard"],
      ["6,49%", "Radiant Virtue + Thornmail + Mantle of the Twelfth Hour"],
    ],
  },







  {
    date: "2026-12-09",
    champion: "annie", lane: "mid", source: "https://wrchina.gg/c/annie/",
    cores: [
      ["41,06%", "Malignance + Hextech Rocketbelt + Rabadon's Deathcap"],
      ["10,88%", "Luden's Echo + Hextech Rocketbelt + Rabadon's Deathcap"],
      ["3,57%", "Malignance + Hextech Rocketbelt + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "alistar", lane: "support", source: "https://wrchina.gg/c/alistar/",
    cores: [
      ["25,34%", "Bulwark of the Mountain + Zeke's Convergence + Radiant Virtue"],
      ["5,47%", "Bulwark of the Mountain + Radiant Virtue + Warmog's Armor"],
      ["4,8%", "Bulwark of the Mountain + Zeke's Convergence + Thornmail"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "aurelion-sol", lane: "mid", source: "https://wrchina.gg/c/aurelion-sol/",
    cores: [
      ["16,73%", "Rylai's Crystal Scepter + Liandry's Torment + Cryptbloom"],
      ["11,33%", "Rylai's Crystal Scepter + Liandry's Torment + Infinity Orb"],
      ["11,05%", "Rylai's Crystal Scepter + Infinity Orb + Rabadon's Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "blitzcrank", lane: "support", source: "https://wrchina.gg/c/blitzcrank/",
    cores: [
      ["17,48%", "Bulwark of the Mountain + Radiant Virtue + Amaranth Twinguard"],
      ["10,01%", "Bulwark of the Mountain + Yordle Trap + Warmog's Armor"],
      ["9,26%", "Bulwark of the Mountain + Yordle Trap + Dead Man's Plate"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "chogath", lane: "jungle", source: "https://wrchina.gg/c/chogath/",
    cores: [
      ["18,48%", "Heartsteel + Sunfire Aegis + Gargoyle Stoneplate"],
      ["15,01%", "Cosmic Drive + Thornmail + Unending Despair"],
      ["6,91%", "Cosmic Drive + Riftmaker + Thornmail"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "chogath", lane: "top", source: "https://wrchina.gg/c/chogath/",
    cores: [
      ["24,66%", "Heartsteel + Unending Despair + Gargoyle Stoneplate"],
      ["7,52%", "Heartsteel + Hollow Radiance + Thornmail"],
      ["6,65%", "Heartsteel + Unending Despair + Thornmail"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "darius", lane: "top", source: "https://wrchina.gg/c/darius/",
    cores: [
      ["14,29%", "Stridebreaker + Sterak's Gage + Sundered Sky"],
      ["10,35%", "Stridebreaker + Sterak's Gage + Amaranth Twinguard"],
      ["7,43%", "Stridebreaker + Mortal Reminder + Sterak's Gage"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "darius", lane: "jungle", source: "https://wrchina.gg/c/darius/",
    cores: [
      ["17,98%", "Trinity Force + Sterak's Gage + Amaranth Twinguard"],
      ["7,73%", "Trinity Force + The Collector + Galeforce"],
      ["5,62%", "Trinity Force + Sterak's Gage + Death's Dance"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ekko", lane: "jungle", source: "https://wrchina.gg/c/ekko/",
    cores: [
      ["44,9%", "Nashor's Tooth + Dusk and Dawn + Rabadon's Deathcap"],
      ["2,97%", "Nashor's Tooth + Dusk and Dawn + Morellonomicon"],
      ["2,44%", "Dusk and Dawn + Rabadon's Deathcap + Cryptbloom"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ekko", lane: "mid", source: "https://wrchina.gg/c/ekko/",
    cores: [
      ["31,02%", "Dusk and Dawn + Nashor's Tooth + Rabadon's Deathcap"],
      ["7,39%", "Dusk and Dawn + Hextech Rocketbelt + Rabadon's Deathcap"],
      ["2,75%", "Dusk and Dawn + Nashor's Tooth + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "fiora", lane: "top", source: "https://wrchina.gg/c/fiora/",
    cores: [
      ["25,03%", "Eclipse + Trinity Force + Hullbreaker"],
      ["5,25%", "Eclipse + Trinity Force + Blade of the Ruined King"],
      ["4,99%", "Eclipse + Trinity Force + Death's Dance"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "jhin", lane: "adc", source: "https://wrchina.gg/c/jhin/",
    cores: [
      ["19,94%", "The Collector + Stormrazor + Infinity Edge"],
      ["18,53%", "The Collector + Infinity Edge + Rapid Firecannon"],
      ["7,79%", "The Collector + Stormrazor + Lord Dominik's Regards"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "jinx", lane: "adc", source: "https://wrchina.gg/c/jinx/",
    cores: [
      ["9,65%", "The Collector + Stormrazor + Runaan's Hurricane"],
      ["9,41%", "Yun Tal Wildarrows + Infinity Edge + Runaan's Hurricane"],
      ["7,68%", "The Collector + Yun Tal Wildarrows + Lord Dominik's Regards"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "lee-sin", lane: "jungle", source: "https://wrchina.gg/c/lee-sin/",
    cores: [
      ["36,39%", "Eclipse + Sundered Sky + Mortal Reminder"],
      ["9,1%", "Eclipse + Sundered Sky + Death's Dance"],
      ["8,32%", "Youmuu's Ghostblade + Serpent's Fang + Serylda's Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "graves", lane: "jungle", source: "https://wrchina.gg/c/graves/",
    cores: [
      ["34,43%", "The Collector + Stormrazor + Lord Dominik's Regards"],
      ["7,59%", "The Collector + Stormrazor + Mortal Reminder"],
      ["6,82%", "The Collector + Bloodthirster + Lord Dominik's Regards"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "gwen", lane: "jungle", source: "https://wrchina.gg/c/gwen/",
    cores: [
      ["61,32%", "Nashor's Tooth + Dusk and Dawn + Rabadon's Deathcap"],
      ["5,48%", "Nashor's Tooth + Dusk and Dawn + Morellonomicon"],
      ["4,6%", "Nashor's Tooth + Dusk and Dawn + Riftmaker"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "gwen", lane: "top", source: "https://wrchina.gg/c/gwen/",
    cores: [
      ["22,5%", "Dusk and Dawn + Riftmaker + Rabadon's Deathcap"],
      ["5,79%", "Riftmaker + Nashor's Tooth + Rabadon's Deathcap"],
      ["5,26%", "Nashor's Tooth + Dusk and Dawn + Rabadon's Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kassadin", lane: "mid", source: "https://wrchina.gg/c/kassadin/",
    cores: [
      ["38,05%", "Rod of Ages + Seraph's Embrace + Rabadon's Deathcap"],
      ["14,48%", "Rod of Ages + Seraph's Embrace + Malignance"],
      ["3,82%", "Seraph's Embrace + Rod of Ages + Zhonya's Hourglass"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kayle", lane: "top", source: "https://wrchina.gg/c/kayle/",
    cores: [
      ["14,1%", "Nashor's Tooth + Dusk and Dawn + Rabadon's Deathcap"],
      ["12,46%", "Kraken Slayer + Stormrazor + Lord Dominik's Regards"],
      ["6,97%", "Nashor's Tooth + Infinity Orb + Rabadon's Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "khazix", lane: "jungle", source: "https://wrchina.gg/c/khazix/",
    cores: [
      ["22%", "Youmuu's Ghostblade + Serpent's Fang + Serylda's Grudge"],
      ["12,34%", "Youmuu's Ghostblade + Eclipse + Serylda's Grudge"],
      ["6,35%", "Youmuu's Ghostblade + Duskblade of Draktharr + Serylda's Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kogmaw", lane: "adc", source: "https://wrchina.gg/c/kogmaw/",
    cores: [
      ["32,61%", "Guinsoo's Rageblade + Navori Quickblades + Runaan's Hurricane"],
      ["22,61%", "Guinsoo's Rageblade + Navori Quickblades + Terminus"],
      ["6,3%", "Guinsoo's Rageblade + Runaan's Hurricane + Blade of the Ruined King"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "leona", lane: "support", source: "https://wrchina.gg/c/leona/",
    cores: [
      ["20,35%", "Bulwark of the Mountain + Heartsteel + Radiant Virtue"],
      ["10,58%", "Bulwark of the Mountain + Sunfire Aegis + Radiant Virtue"],
      ["5,27%", "Bulwark of the Mountain + Dawnshroud + Gargoyle Stoneplate"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "lillia", lane: "jungle", source: "https://wrchina.gg/c/lillia/",
    cores: [
      ["39,21%", "Liandry's Torment + Blackfire Torch + Rabadon's Deathcap"],
      ["16,21%", "Liandry's Torment + Rabadon's Deathcap + Riftmaker"],
      ["3,12%", "Liandry's Torment + Blackfire Torch + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "lulu", lane: "support", source: "https://wrchina.gg/c/lulu/",
    cores: [
      ["18,9%", "Black Mist Scythe + Ardent Censer + Harmonic Echo"],
      ["13,31%", "Bulwark of the Mountain + Ardent Censer + Mikael's Blessing"],
      ["13,09%", "Bulwark of the Mountain + Ardent Censer + Knight's Vow"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "malphite", lane: "support", source: "https://wrchina.gg/c/malphite/",
    cores: [
      ["18,96%", "Bulwark of the Mountain + Radiant Virtue + Locket of the Iron Solari"],
      ["14,63%", "Bulwark of the Mountain + Zeke's Convergence + Thornmail"],
      ["6,76%", "Black Mist Scythe + Luden's Echo + Malignance"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "malphite", lane: "top", source: "https://wrchina.gg/c/malphite/",
    cores: [
      ["26,6%", "Thornmail + Iceborn Gauntlet + Frozen Heart"],
      ["5,08%", "Thornmail + Iceborn Gauntlet + Force of Nature"],
      ["3,33%", "Thornmail + Iceborn Gauntlet + Amaranth Twinguard"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "master-yi", lane: "jungle", source: "https://wrchina.gg/c/master-yi/",
    cores: [
      ["31,71%", "Kraken Slayer + Guinsoo's Rageblade + Blade of the Ruined King"],
      ["6,44%", "Kraken Slayer + Guinsoo's Rageblade + Black Cleaver"],
      ["3,02%", "Blade of the Ruined King + The Collector + Lord Dominik's Regards"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "milio", lane: "support", source: "https://wrchina.gg/c/milio/",
    cores: [
      ["37,88%", "Black Mist Scythe + Ardent Censer + Harmonic Echo"],
      ["22,79%", "Bulwark of the Mountain + Ardent Censer + Harmonic Echo"],
      ["5,44%", "Black Mist Scythe + Ardent Censer + Mikael's Blessing"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "miss-fortune", lane: "adc", source: "https://wrchina.gg/c/miss-fortune/",
    cores: [
      ["25,21%", "Duskblade of Draktharr + The Collector + Mortal Reminder"],
      ["7,54%", "The Collector + Essence Reaver + Infinity Edge"],
      ["7,48%", "The Collector + Stormrazor + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "nami", lane: "support", source: "https://wrchina.gg/c/nami/",
    cores: [
      ["19,7%", "Black Mist Scythe + Diadem of Songs + Echoes of Helia"],
      ["17,73%", "Black Mist Scythe + Echoes of Helia + Ardent Censer"],
      ["5,78%", "Black Mist Scythe + Imperial Mandate + Ardent Censer"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "nasus", lane: "top", source: "https://wrchina.gg/c/nasus/",
    cores: [
      ["14,79%", "Divine Sunderer + Sundered Sky + Serylda’s Grudge"],
      ["7,51%", "Sundered Sky + Trinity Force + Thornmail"],
      ["4,09%", "Sundered Sky + Trinity Force + Serylda’s Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "nautilus", lane: "support", source: "https://wrchina.gg/c/nautilus/",
    cores: [
      ["14,94%", "Bulwark of the Mountain + Zeke’s Convergence + Frozen Heart"],
      ["13,8%", "Bulwark of the Mountain + Warmog’s Armor + Zeke’s Convergence"],
      ["10,33%", "Bulwark of the Mountain + Warmog’s Armor + Frozen Heart"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "nautilus", lane: "top", source: "https://wrchina.gg/c/nautilus/",
    cores: [
      ["22,04%", "Thornmail + Hollow Radiance + Frozen Heart"],
      ["4,6%", "Heartsteel + Thornmail + Hollow Radiance"],
      ["4%", "Sunfire Aegis + Frozen Heart + Force of Nature"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "nidalee", lane: "jungle", source: "https://wrchina.gg/c/nidalee/",
    cores: [
      ["39,6%", "Lich Bane + Infinity Orb + Rabadon's Deathcap"],
      ["19,55%", "Lich Bane + Stormsurge + Infinity Orb"],
      ["2,45%", "Lich Bane + Infinity Orb + Zhonya's Hourglass"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "norra", lane: "mid", source: "https://wrchina.gg/c/norra/",
    cores: [
      ["16,68%", "Luden’s Echo + Horizon Focus + Rabadon’s Deathcap"],
      ["15,93%", "Luden’s Echo + Horizon Focus + Banshee’s Veil"],
      ["11,02%", "Luden’s Echo + Infinity Orb + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "nunu-and-willump", lane: "jungle", source: "https://wrchina.gg/c/nunu-willump/",
    cores: [
      ["8,89%", "Sunfire Aegis + Randuin’s Omen + Force of Nature"],
      ["8,85%", "Heartsteel + Radiant Virtue + Frozen Heart"],
      ["5,11%", "Lich Bane + Rabadon’s Deathcap + Infinity Orb"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "olaf", lane: "jungle", source: "https://wrchina.gg/c/olaf/",
    cores: [
      ["32,18%", "Trinity Force + Zeke’s Convergence + Death’s Dance"],
      ["12,35%", "Trinity Force + Death’s Dance + Sterak’s Gage"],
      ["3,19%", "Trinity Force + Zeke’s Convergence + Force of Nature"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "olaf", lane: "top", source: "https://wrchina.gg/c/olaf/",
    cores: [
      ["20,86%", "Trinity Force + Zeke’s Convergence + Hullbreaker"],
      ["5,33%", "Trinity Force + Zeke’s Convergence + Goredrinker"],
      ["3,9%", "Trinity Force + Zeke’s Convergence + Sterak’s Gage"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ornn", lane: "top", source: "https://wrchina.gg/c/ornn/",
    cores: [
      ["21,67%", "Heartsteel + Sunfire Aegis + Thornmail"],
      ["8,34%", "Sunfire Aegis + Radiant Virtue + Warmog’s Armor"],
      ["2,99%", "Heartsteel + Sunfire Aegis + Kaenic Rookern"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ornn", lane: "support", source: "https://wrchina.gg/c/ornn/",
    cores: [
      ["19,32%", "Bulwark of the Mountain + Warmog’s Armor + Radiant Virtue"],
      ["8,64%", "Bulwark of the Mountain + Heartsteel + Sunfire Aegis"],
      ["5,3%", "Bulwark of the Mountain + Heartsteel + Hollow Radiance"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "pantheon", lane: "jungle", source: "https://wrchina.gg/c/pantheon/",
    cores: [
      ["10,72%", "Eclipse + Black Cleaver + Sundered Sky"],
      ["10,53%", "Youmuu’s Ghostblade + Eclipse + Mortal Reminder"],
      ["9,18%", "Duskblade of Draktharr + Blade of the Ruined King + Mortal Reminder"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "aurora", lane: "mid", source: "https://wrchina.gg/c/aurora/",
    cores: [
      ["27,64%", "Luden's Echo + Stormsurge + Rabadon's Deathcap"],
      ["14,32%", "Infinity Orb + Stormsurge + Rabadon's Deathcap"],
      ["9,5%", "Infinity Orb + Luden's Echo + Rabadon's Deathcap"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "irelia", lane: "top", source: "https://wrchina.gg/c/irelia/",
    cores: [
      ["10,89%", "Trinity Force + Blade of The Ruined King + Death's Dance"],
      ["8,35%", "Blade of The Ruined King + Hullbreaker + Kraken Slayer"],
      ["6,28%", "Blade of The Ruined King + Hullbreaker + Terminus"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "jayce", lane: "top", source: "https://wrchina.gg/c/jayce/",
    cores: [
      ["12,49%", "Eclipse + Hullbreaker + Serylda's Grudge"],
      ["11,49%", "Eclipse + Serpent's Fang + Serylda's Grudge"],
      ["3,72%", "Muramana + Serpent's Fang + Serylda's Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "jayce", lane: "mid", source: "https://wrchina.gg/c/jayce/",
    cores: [
      ["9,79%", "The Collector + Essence Reaver + Infinity Edge"],
      ["7,17%", "Youmuu's Ghostblade + Serpent's Fang + Serylda's Grudge"],
      ["6,85%", "Youmuu's Ghostblade + Edge of Night + Serpent's Fang"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "rakan", lane: "support", source: "https://wrchina.gg/c/rakan/",
    cores: [
      ["24,28%", "Bulwark of the Mountain + Zeke's Convergence + Warmog's Armor"],
      ["5,74%", "Bulwark of the Mountain + Imperial Mandate + Warmog's Armor"],
      ["3,29%", "Bulwark of the Mountain + Imperial Mandate + Hextech Rocketbelt"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "senna", lane: "support", source: "https://wrchina.gg/c/senna/",
    cores: [
      ["9,78%", "Black Mist Scythe + Statikk Shiv + Rapid Firecannon"],
      ["8,98%", "Black Mist Scythe + Stormrazor + Hexoptics C44"],
      ["8,88%", "Bulwark of the Mountain + Iceborn Gauntlet + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "sion", lane: "top", source: "https://wrchina.gg/c/sion/",
    cores: [
      ["8,12%", "Unending Despair + Warmog's Armor + Thornmail"],
      ["7,03%", "Sunfire Aegis + Thornmail + Unending Despair"],
      ["5,35%", "Thornmail + Hollow Radiance + Unending Despair"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "syndra", lane: "mid", source: "https://wrchina.gg/c/syndra/",
    cores: [
      ["23,35%", "Stormsurge + Infinity Orb + Rabadon's Deathcap"],
      ["19,5%", "Stormsurge + Rabadon's Deathcap + Void Staff"],
      ["17,34%", "Stormsurge + Infinity Orb + Cryptbloom"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "samira", lane: "adc", source: "https://wrchina.gg/c/samira/",
    cores: [
      ["41,19%", "The Collector + Infinity Edge + Lord Dominik's Regards"],
      ["23,74%", "The Collector + Infinity Edge + Mortal Reminder"],
      ["4,46%", "The Collector + Infinity Edge + Bloodthirster"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "soraka", lane: "support", source: "https://wrchina.gg/?champ=10097",
    cores: [
      ["15,58%", "Black Mist Scythe + Diadem of Songs + Harmonic Echo"],
      ["12,89%", "Black Mist Scythe + Diadem of Songs + Ardent Censer"],
      ["10,13%", "Bulwark of the Mountain + Harmonic Echo + Ardent Censer"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "rell", lane: "support", source: "https://wrchina.gg/c/rell/",
    cores: [
      ["16,67%", "Bulwark of the Mountain + Zeke's Convergence + Radiant Virtue"],
      ["13,87%", "Bulwark of the Mountain + Zeke's Convergence + Gargoyle Stoneplate"],
      ["10,17%", "Bulwark of the Mountain + Radiant Virtue + Warmog's Armor"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "taliyah", lane: "mid", source: "https://wrchina.gg/c/taliyah/",
    cores: [
      ["36,37%", "Luden's Echo + Infinity Orb + Rabadon's Deathcap"],
      ["11,29%", "Infinity Orb + Rabadon's Deathcap + Cryptbloom"],
      ["3,1%", "Luden's Echo + Infinity Orb + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "sylas", lane: "jungle", source: "https://wrchina.gg/c/sylas/",
    cores: [
      ["21,8%", "Lich Bane + Hextech Rocketbelt + Rabadon's Deathcap"],
      ["20,45%", "Lich Bane + Infinity Orb + Rabadon's Deathcap"],
      ["6,35%", "Essence Reaver + The Collector + Infinity Edge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "sylas", lane: "mid", source: "https://wrchina.gg/c/sylas/",
    cores: [
      ["20,53%", "Lich Bane + Infinity Orb + Rabadon's Deathcap"],
      ["10,41%", "Hextech Rocketbelt + Cosmic Drive + Riftmaker"],
      ["6,78%", "Lich Bane + Rabadon's Deathcap + Void Staff"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "sylas", lane: "top", source: "https://wrchina.gg/c/sylas/",
    cores: [
      ["15,63%", "Hextech Rocketbelt + Riftmaker + Rabadon's Deathcap"],
      ["6,62%", "Riftmaker + Dusk and Dawn + Unending Despair"],
      ["6,24%", "Hextech Rocketbelt + Riftmaker + Cosmic Drive"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "hwei", lane: "mid", source: "https://wrchina.gg/c/hwei/",
    cores: [
      ["20,03%", "Blackfire Torch + Infinity Orb + Liandry’s Torment"],
      ["15,18%", "Blackfire Torch + Rabadon’s Deathcap + Infinity Orb"],
      ["7,87%", "Luden’s Echo + Cryptbloom + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "hwei", lane: "support", source: "https://wrchina.gg/c/hwei/",
    cores: [
      ["31,04%", "Black Mist Scythe + Blackfire Torch + Horizon Focus"],
      ["12,86%", "Black Mist Scythe + Blackfire Torch + Infinity Orb"],
      ["5,56%", "Black Mist Scythe + Blackfire Torch + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "tristana", lane: "adc", source: "https://wrchina.gg/c/tristana/",
    cores: [
      ["13,9%", "Stormrazor + Yun Tal Wildarrows + Infinity Edge"],
      ["8,34%", "Stormrazor + Yun Tal Wildarrows + Mortal Reminder"],
      ["7,95%", "Kraken Slayer + Guinsoo's Rageblade + Blade of The Ruined King"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "tryndamere", lane: "jungle", source: "https://wrchina.gg/c/tryndamere/",
    cores: [
      ["23,51%", "Blade of The Ruined King + Stormrazor + Infinity Edge"],
      ["10,1%", "Yun Tal Wildarrows + Fiendhunter Bolts + Blade of The Ruined King"],
      ["4,43%", "Stormrazor + The Collector + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "tryndamere", lane: "top", source: "https://wrchina.gg/c/tryndamere/",
    cores: [
      ["25,42%", "Blade of The Ruined King + Mortal Reminder + Stormrazor"],
      ["8,21%", "Blade of The Ruined King + Phantom Dancer + Infinity Edge"],
      ["5,47%", "Blade of The Ruined King + Stormrazor + Infinity Edge"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "viego", lane: "jungle", source: "https://wrchina.gg/c/viego/",
    cores: [
      ["43,23%", "Essence Reaver + The Collector + Lord Dominik's Regards"],
      ["15,15%", "The Collector + Infinity Edge + Lord Dominik's Regards"],
      ["6,12%", "Essence Reaver + The Collector + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "yuumi", lane: "support", source: "https://wrchina.gg/c/yuumi/",
    cores: [
      ["28,46%", "Black Mist Scythe + Ardent Censer + Harmonic Echo"],
      ["25,99%", "Black Mist Scythe + Diadem of Songs + Ardent Censer"],
      ["9,77%", "Black Mist Scythe + Ardent Censer + Mikael’s Blessing"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "camille", lane: "top", source: "https://wrchina.gg/c/camille/",
    cores: [
      ["20,37%", "Trinity Force + Hullbreaker + Serpent’s Fang"],
      ["9,36%", "Trinity Force + Eclipse + Spear of Shojin"],
      ["6%", "Trinity Force + Hullbreaker + Sterak’s Gage"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "karma", lane: "support", source: "https://wrchina.gg/c/karma/",
    cores: [
      ["11,42%", "Black Mist Scythe + Echoes of Helia + Ardent Censer"],
      ["7,02%", "Black Mist Scythe + Luden’s Echo + Morellonomicon"],
      ["5,5%", "Black Mist Scythe + Ardent Censer + Mikael’s Blessing"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kayn", lane: "jungle", source: "https://wrchina.gg/c/kayn/",
    cores: [
      ["12,21%", "Serpent’s Fang + Eclipse + Serylda’s Grudge"],
      ["8,26%", "Duskblade of Draktharr + Serpent’s Fang + Serylda’s Grudge"],
      ["6,48%", "Youmuu’s Ghostblade + Muramana + Serpent’s Fang"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "corki", lane: "adc", source: "https://wrchina.gg/c/corki/",
    cores: [
      ["20,04%", "Essence Reaver + Stormrazor + Lord Dominik’s Regards"],
      ["16,87%", "Essence Reaver + Stormrazor + Infinity Edge"],
      ["16,83%", "Essence Reaver + Stormrazor + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "draven", lane: "adc", source: "https://wrchina.gg/c/draven/",
    cores: [
      ["19,84%", "Essence Reaver + The Collector + Infinity Edge"],
      ["9,6%", "The Collector + Essence Reaver + Lord Dominik’s Regards"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "evelynn", lane: "jungle", source: "https://wrchina.gg/c/evelynn/",
    cores: [
      ["29,75%", "Lich Bane + Rabadon’s Deathcap + Infinity Orb"],
      ["21,76%", "Lich Bane + Stormsurge + Rabadon’s Deathcap"],
      ["11,51%", "Lich Bane + Infinity Orb + Hextech Rocketbelt"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "yone", lane: "top", source: "https://wrchina.gg/c/yone/",
    cores: [
      ["21,77%", "Blade of the Ruined King + Lord Dominik’s Regards + Infinity Edge"],
      ["6,27%", "Blade of the Ruined King + Yun Tal Wildarrows + Mortal Reminder"],
      ["5,31%", "Blade of the Ruined King + Mortal Reminder + Infinity Edge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "yone", lane: "mid", source: "https://wrchina.gg/c/yone/",
    cores: [
      ["18,5%", "Blade of the Ruined King + Essence Reaver + Navori Quickblades"],
      ["11,02%", "Blade of the Ruined King + Navori Quickblades + Lord Dominik’s Regards"],
      ["7,84%", "Blade of the Ruined King + Yun Tal Wildarrows + Lord Dominik’s Regards"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "yone", lane: "jungle", source: "https://wrchina.gg/c/yone/",
    cores: [
      ["21,07%", "Blade of the Ruined King + Immortal Shieldbow + Lord Dominik’s Regards"],
      ["13,02%", "Blade of the Ruined King + Immortal Shieldbow + Mortal Reminder"],
      ["10,55%", "Blade of the Ruined King + Mortal Reminder + Navori Quickblades"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "sona", lane: "support", source: "https://wrchina.gg/c/sona/",
    cores: [
      ["19,93%", "Black Mist Scythe + Diadem of Songs + Staff of Flowing Water"],
      ["11,55%", "Black Mist Scythe + Diadem of Songs + Ardent Censer"],
      ["9,13%", "Bulwark of the Mountain + Diadem of Songs + Ardent Censer"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "fiddlesticks", lane: "jungle", source: "https://wrchina.gg/c/fiddlesticks/",
    cores: [
      ["14,44%", "Hextech Rocketbelt + Liandry’s Torment + Thornmail"],
      ["8,9%", "Hextech Rocketbelt + Infinity Orb + Hollow Radiance"],
      ["7,03%", "Hextech Rocketbelt + Malignance + Liandry’s Torment"],
    ],
  },

  {
    date: "2026-12-09",
    champion: "hecarim", lane: "jungle", source: "https://wrchina.gg/c/hecarim/",
    cores: [
      ["32,15%", "Muramana + Black Cleaver + Spear of Shojin"],
      ["17,08%", "Muramana + Black Cleaver + Death’s Dance"],
      ["11,45%", "Muramana + Trinity Force + Black Cleaver"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "jarvan-iv", lane: "jungle", source: "https://wrchina.gg/c/jarvan-iv/",
    cores: [
      ["15,95%", "Trinity Force + Radiant Virtue + Force of Nature"],
      ["9,51%", "Trinity Force + Sundered Sky + Black Cleaver"],
      ["7,51%", "Youmuu’s Ghostblade + Trinity Force + Serylda’s Grudge"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "kennen", lane: "top", source: "https://wrchina.gg/c/kennen/",
    cores: [
      ["11,5%", "Kraken Slayer + Blade of the Ruined King + Terminus"],
      ["10,39%", "Kraken Slayer + Blade of the Ruined King + Guinsoo’s Rageblade"],
      ["7,04%", "Infinity Orb + Banshee’s Veil + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kennen", lane: "mid", source: "https://wrchina.gg/c/kennen/",
    cores: [
      ["15,46%", "Stormsurge + Hextech Rocketbelt + Rabadon’s Deathcap"],
      ["11,95%", "Infinity Orb + Hextech Rocketbelt + Rabadon’s Deathcap"],
      ["7,83%", "Infinity Orb + Banshee’s Veil + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "pyke", lane: "support", source: "https://wrchina.gg/c/pyke/",
    cores: [
      ["33,95%", "Black Mist Scythe + Youmuu’s Ghostblade + Serpent’s Fang"],
      ["21,64%", "Black Mist Scythe + Youmuu’s Ghostblade + Duskblade of Draktharr"],
      ["7,3%", "Black Mist Scythe + Youmuu’s Ghostblade + Edge of Night"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "zilean", lane: "support", source: "https://wrchina.gg/c/zilean/",
    cores: [
      ["21,13%", "Black Mist Scythe + Luden’s Echo + Horizon Focus"],
      ["15,15%", "Black Mist Scythe + Echoes of Helia + Ardent Censer"],
      ["11,93%", "Black Mist Scythe + Luden’s Echo + Imperial Mandate"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "rumble", lane: "top", source: "https://wrchina.gg/c/rumble/",
    cores: [
      ["16,77%", "Liandry’s Torment + Stormsurge + Infinity Orb"],
      ["7,42%", "Liandry’s Torment + Hextech Rocketbelt + Bloodletter’s Curse"],
      ["6,65%", "Liandry’s Torment + Infinity Orb + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ryze", lane: "mid", source: "https://wrchina.gg/c/ryze/",
    cores: [
      ["34,81%", "Seraph’s Embrace + Rod of Ages + Rabadon’s Deathcap"],
      ["12,67%", "Seraph’s Embrace + Infinity Orb + Rabadon’s Deathcap"],
      ["7,8%", "Seraph’s Embrace + Rod of Ages + Banshee’s Veil"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "seraphine", lane: "support", source: "https://wrchina.gg/c/seraphine/",
    cores: [
      ["20,84%", "Black Mist Scythe + Echoes of Helia + Ardent Censer"],
      ["20,71%", "Black Mist Scythe + Imperial Mandate + Rylai’s Crystal Scepter"],
      ["2,93%", "Bulwark of the Mountain + Imperial Mandate + Rylai’s Crystal Scepter"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "velkoz", lane: "mid", source: "https://wrchina.gg/c/velkoz/",
    cores: [
      ["25,54%", "Stormsurge + Infinity Orb + Rabadon’s Deathcap"],
      ["22,4%", "Luden’s Echo + Infinity Orb + Rabadon’s Deathcap"],
      ["9,04%", "Blackfire Torch + Infinity Orb + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "velkoz", lane: "support", source: "https://wrchina.gg/c/velkoz/",
    cores: [
      ["21,77%", "Black Mist Scythe + Horizon Focus + Infinity Orb"],
      ["16,35%", "Black Mist Scythe + Luden’s Echo + Infinity Orb"],
      ["4,5%", "Black Mist Scythe + Horizon Focus + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "vi", lane: "jungle", source: "https://wrchina.gg/c/vi/",
    cores: [
      ["19,83%", "Trinity Force + Sundered Sky + Death’s Dance"],
      ["7,18%", "Trinity Force + Death’s Dance + Mortal Reminder"],
      ["6,25%", "Trinity Force + Sterak’s Gage + Serylda’s Grudge"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "kindred", lane: "jungle", source: "https://wrchina.gg/c/kindred/",
    cores: [
      ["19,13%", "Essence Reaver + Stormrazor + Mortal Reminder"],
      ["15,25%", "Essence Reaver + The Collector + Rapid Firecannon"],
      ["7,91%", "Kraken Slayer + The Collector + Mortal Reminder"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "dr-mundo", lane: "top", source: "https://wrchina.gg/c/dr-mundo/",
    cores: [
      ["22,62%", "Heartsteel + Sunfire Aegis + Thornmail"],
      ["8,82%", "Heartsteel + Unending Despair + Thornmail"],
      ["6,07%", "Heartsteel + Hollow Radiance + Thornmail"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "dr-mundo", lane: "jungle", source: "https://wrchina.gg/c/dr-mundo/",
    cores: [
      ["48,01%", "Heartsteel + Sunfire Aegis + Thornmail"],
      ["3,48%", "Heartsteel + Sunfire Aegis + Mantle of the Twelfth Hour"],
      ["3,29%", "Heartsteel + Sunfire Aegis + Unending Despair"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "gnar", lane: "top", source: "https://wrchina.gg/c/gnar/",
    cores: [
      ["34%", "Trinity Force + Black Cleaver + Sterak’s Gage"],
      ["4,38%", "Trinity Force + Black Cleaver + Thornmail"],
      ["3,39%", "Trinity Force + Black Cleaver + Amaranth Twinguard"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "heimerdinger", lane: "mid", source: "https://wrchina.gg/c/heimerdinger/",
    cores: [
      ["28,1%", "Malignance + Stormsurge + Rabadon’s Deathcap"],
      ["5,53%", "Rylai’s Crystal Scepter + Liandry’s Torment + Banshee’s Veil"],
      ["3,63%", "Malignance + Stormsurge + Morellonomicon"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ksante", lane: "top", source: "https://wrchina.gg/c/ksante/",
    cores: [
      ["22,18%", "Iceborn Gauntlet + Unending Despair + Amaranth Twinguard"],
      ["8,28%", "Thornmail + Iceborn Gauntlet + Unending Despair"],
      ["7,23%", "Thornmail + Gargoyle Stoneplate + Amaranth Twinguard"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "orianna", lane: "mid", source: "https://wrchina.gg/c/orianna/",
    cores: [
      ["14,36%", "Luden’s Echo + Stormsurge + Infinity Orb"],
      ["13,79%", "Seraph’s Embrace + Liandry’s Torment + Rabadon’s Deathcap"],
      ["12,42%", "Seraph’s Embrace + Blackfire Torch + Rabadon’s Deathcap"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "rengar", lane: "jungle", source: "https://wrchina.gg/c/rengar/",
    cores: [
      ["27,99%", "Essence Reaver + Infinity Edge + Lord Dominik’s Regards"],
      ["12,37%", "Essence Reaver + The Collector + Lord Dominik’s Regards"],
      ["4,66%", "Essence Reaver + Infinity Edge + Mortal Reminder"],
    ],
  },


  {
    date: "2026-12-09",
    champion: "skarner", lane: "jungle", source: "https://wrchina.gg/c/skarner/",
    cores: [
      ["17,73%", "Fimbulwinter + Unending Despair + Warmog’s Armor"],
      ["10,44%", "Unending Despair + Warmog’s Armor + Thornmail"],
      ["3,84%", "Unending Despair + Warmog’s Armor + Amaranth Twinguard"],
    ],
  },




  {
    date: "2026-12-09",
    champion: "warwick", lane: "jungle", source: "https://wrchina.gg/c/warwick/",
    cores: [
      ["52,55%", "Kraken Slayer + Blade of the Ruined King + Dusk and Dawn"],
      ["5,06%", "Kraken Slayer + Blade of the Ruined King + Terminus"],
      ["3,72%", "Kraken Slayer + Heartsteel + Blade of the Ruined King"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "xin-zhao", lane: "jungle", source: "https://wrchina.gg/c/xin-zhao/",
    cores: [
      ["21,89%", "Eclipse + Serpent’s Fang + Death’s Dance"],
      ["7,62%", "Trinity Force + Hullbreaker + Lord Dominik’s Regards"],
      ["6,16%", "Youmuu’s Ghostblade + Trinity Force + Edge of Night"],
    ],
  },
  {
    date: "2026-12-09",
    champion: "ziggs", lane: "mid", source: "https://wrchina.gg/c/ziggs/",
    cores: [
      ["24,2%", "Blackfire Torch + Horizon Focus + Malignance"],
      ["20,43%", "Blackfire Torch + Horizon Focus + Rabadon’s Deathcap"],
      ["5,76%", "Luden’s Echo + Horizon Focus + Rabadon’s Deathcap"],
    ],
  },

  {
    date: "2026-12-10",
    champion: "shyvana", lane: "jungle", source: "https://wrchina.gg/c/shyvana/",
    cores: [
      ["16,93%", "Trinity Force + Blade of the Ruined King + Death’s Dance"],
      ["12,81%", "Kraken Slayer + Radiant Virtue + Unending Despair"],
      ["4,91%", "Trinity Force + Blade of the Ruined King + Amaranth Twinguard"],
    ],
  },
  {
    date: "2026-12-10",
    champion: "talon", lane: "jungle", source: "https://wrchina.gg/c/talon/",
    cores: [
      ["16,89%", "Youmuu’s Ghostblade + Serpent’s Fang + Serylda’s Grudge"],
      ["10,82%", "Youmuu’s Ghostblade + Duskblade of Draktharr + Edge of Night"],
      ["10,33%", "Youmuu’s Ghostblade + Serpent’s Fang + Lord Dominik’s Regards"],
    ],
  },
] as const;

export const quarantinedRankedCoreSnapshots = [
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3h",
    champion: "wukong", lane: "top", source: "https://wrchina.gg/c/wukong/",
    reason: "The verified Diamond+ role block is dated 2026-12-03, before the 7.3h release.",
    cores: [
      ["7,07%", "Sunfire Aegis + Divine Sunderer + Thornmail"],
      ["3,85%", "Hollow Radiance + Divine Sunderer + Thornmail"],
      ["2,49%", "Divine Sunderer + Hollow Radiance + Amaranth Twinguard"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3h",
    champion: "wukong", lane: "jungle", source: "https://wrchina.gg/c/wukong/",
    reason: "The verified Diamond+ role block is dated 2026-12-03, before the 7.3h release.",
    cores: [
      ["21,14%", "Trinity Force + Sundered Sky + Black Cleaver"],
      ["8,01%", "Trinity Force + Serpent's Fang + Mortal Reminder"],
      ["7,36%", "Eclipse + Sundered Sky + Mortal Reminder"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3h",
    champion: "brand", lane: "mid", source: "https://wrchina.gg/c/brand/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-08, before the 7.3h release.",
    cores: [
      ["20,08%", "Liandry's Torment + Infinity Orb + Rabadon's Deathcap"],
      ["19,19%", "Blackfire Torch + Liandry's Torment + Void Staff"],
      ["5,09%", "Blackfire Torch + Liandry's Torment + Morellonomicon"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3h",
    champion: "brand", lane: "support", source: "https://wrchina.gg/c/brand/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-08, before the 7.3h release.",
    cores: [
      ["39,21%", "Black Mist Scythe + Liandry's Torment + Rylai's Crystal Scepter"],
      ["8,46%", "Black Mist Scythe + Blackfire Torch + Liandry's Torment"],
      ["6,58%", "Black Mist Scythe + Liandry's Torment + Infinity Orb"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "rammus", lane: "jungle", source: "https://wrchina.gg/?champ=10064",
    reason: "Role block is dated 2026-12-09 but source dataset is patch 7.3g.",
    cores: [
      ["19,44%", "Thornmail + Iceborn Gauntlet + Amaranth Twinguard"],
      ["17,38%", "Thornmail + Dawnshroud + Iceborn Gauntlet"],
      ["5,58%", "Thornmail + Frozen Heart + Amaranth Twinguard"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "7.3f",
    champion: "lux", lane: "support", source: "https://wrchina.gg/c/lux/",
    reason: "Latest visible Diamond+ role block is dated 2026-12-06; source page is patch 7.3f.",
    cores: [
      ["24,05%", "Black Mist Scythe + Luden's Echo + Horizon Focus"],
      ["13,5%", "Black Mist Scythe + Luden's Echo + Infinity Orb"],
      ["9,6%", "Black Mist Scythe + Infinity Orb + Echoes of Helia"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "7.3f",
    champion: "lux", lane: "mid", source: "https://wrchina.gg/c/lux/",
    reason: "Latest visible Diamond+ role block is dated 2026-12-06; source page is patch 7.3f.",
    cores: [
      ["58,19%", "Luden's Echo + Infinity Orb + Rabadon's Deathcap"],
      ["6,18%", "Luden's Echo + Infinity Orb + Zhonya's Hourglass"],
      ["5%", "Luden's Echo + Infinity Orb + Morellonomicon"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "7.3f",
    champion: "morgana", lane: "mid", source: "https://wrchina.gg/c/morgana/",
    reason: "Latest visible Diamond+ role block is dated 2026-12-06; source page is patch 7.3f.",
    cores: [
      ["45,84%", "Blackfire Torch + Liandry's Torment + Rylai's Crystal Scepter"],
      ["4,43%", "Liandry's Torment + Rylai's Crystal Scepter + Infinity Orb"],
      ["4,3%", "Blackfire Torch + Liandry's Torment + Morellonomicon"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "7.3f",
    champion: "morgana", lane: "support", source: "https://wrchina.gg/c/morgana/",
    reason: "Latest visible Diamond+ role block is dated 2026-12-06; source page is patch 7.3f.",
    cores: [
      ["24,57%", "Black Mist Scythe + Blackfire Torch + Liandry's Torment"],
      ["20,44%", "Black Mist Scythe + Blackfire Torch + Rylai's Crystal Scepter"],
      ["6,71%", "Black Mist Scythe + Diadem of Songs + Echoes of Helia"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "ambessa", lane: "top", source: "https://wrchina.gg/c/ambessa/",
    reason: "Source page is patch 7.3f; data timestamp is 2026-12-03.",
    cores: [
      ["34,77%", "Eclipse + Serylda's Grudge + Death's Dance"],
      ["5,47%", "Eclipse + Sundered Sky + Spear of Shojin"],
      ["5,35%", "Eclipse + Serylda's Grudge + Spear of Shojin"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "ambessa", lane: "jungle", source: "https://wrchina.gg/c/ambessa/",
    reason: "Source page is patch 7.3f; data timestamp is 2026-12-03.",
    cores: [
      ["20,97%", "Eclipse + Death's Dance + Serylda's Grudge"],
      ["14,6%", "Eclipse + Spear of Shojin + Serylda's Grudge"],
      ["4,85%", "Eclipse + Sundered Sky + Serylda's Grudge"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "sett", lane: "top", source: "https://wrchina.gg/?champ=10068",
    reason: "Role block is dated 2026-12-09 but source dataset is patch 7.3g.",
    cores: [
      ["25,3%", "Stridebreaker + Hullbreaker + Overlord's Bloodmail"],
      ["6,05%", "Heartsteel + Overlord's Bloodmail + Stridebreaker"],
      ["2,8%", "Stridebreaker + Black Cleaver + Overlord's Bloodmail"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "sett", lane: "support", source: "https://wrchina.gg/?champ=10068",
    reason: "Role block is dated 2026-12-09 but source dataset is patch 7.3g.",
    cores: [
      ["45,82%", "Bulwark of the Mountain + Heartsteel + Overlord's Bloodmail"],
      ["12,03%", "Bulwark of the Mountain + Stridebreaker + Overlord's Bloodmail"],
      ["3,77%", "Bulwark of the Mountain + Heartsteel + Stridebreaker"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "kalista", lane: "top", source: "https://wrchina.gg/c/kalista/",
    reason: "Source page is patch 7.3f; data timestamp is 2026-12-03.",
    cores: [
      ["36,55%", "Blade of the Ruined King + Guinsoo’s Rageblade + Runaan’s Hurricane"],
      ["12,4%", "Blade of the Ruined King + Guinsoo’s Rageblade + Terminus"],
      ["2,6%", "Blade of the Ruined King + Runaan’s Hurricane + Terminus"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "kalista", lane: "adc", source: "https://wrchina.gg/c/kalista/",
    reason: "Source page is patch 7.3f; data timestamp is 2026-12-03.",
    cores: [
      ["45,39%", "Blade of the Ruined King + Guinsoo’s Rageblade + Runaan’s Hurricane"],
      ["18,12%", "Blade of the Ruined King + Guinsoo’s Rageblade + Terminus"],
      ["2,98%", "Blade of the Ruined King + Runaan’s Hurricane + Terminus"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-05", sourcePatch: "7.3f",
    champion: "twitch", lane: "adc", source: "https://wrchina.gg/c/twitch/",
    reason: "Diamond+ role block is dated 2026-12-05; source page is patch 7.3f.",
    cores: [
      ["37,9%", "The Collector + Runaan’s Hurricane + Blade of the Ruined King"],
      ["10,24%", "The Collector + Runaan’s Hurricane + Mortal Reminder"],
      ["4,81%", "The Collector + Runaan’s Hurricane + Infinity Edge"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-05", sourcePatch: "7.3f",
    champion: "twitch", lane: "jungle", source: "https://wrchina.gg/c/twitch/",
    reason: "Diamond+ role block is dated 2026-12-05; source page is patch 7.3f.",
    cores: [
      ["28,78%", "The Collector + Runaan’s Hurricane + Blade of the Ruined King"],
      ["13,08%", "The Collector + Runaan’s Hurricane + Fiendhunter Bolts"],
      ["7,69%", "The Collector + Runaan’s Hurricane + Mortal Reminder"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "shen", lane: "jungle", source: "https://wrchina.gg/?champ=10118",
    reason: "Role block is dated 2026-12-08 and source dataset is patch 7.3g.",
    cores: [
      ["15,96%", "Heartsteel + Sunfire Aegis + Thornmail"],
      ["9,86%", "Heartsteel + Divine Sunderer + Amaranth Twinguard"],
      ["7,72%", "Hollow Radiance + Heartsteel + Unending Despair"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "shen", lane: "top", source: "https://wrchina.gg/?champ=10118",
    reason: "Role block is dated 2026-12-08 and source dataset is patch 7.3g.",
    cores: [
      ["13,02%", "Heartsteel + Sunfire Aegis + Mantle of the Twelfth Hour"],
      ["12,39%", "Heartsteel + Hollow Radiance + Divine Sunderer"],
      ["8,8%", "Heartsteel + Sunfire Aegis + Thornmail"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "talon", lane: "jungle", source: "https://wrchina.gg/?champ=10128",
    reason: "Role block is dated 2026-12-09 but source dataset is patch 7.3g.",
    cores: [
      ["15,17%", "Youmuu’s Ghostblade + Serpent’s Fang + Serylda’s Grudge"],
      ["11,02%", "Youmuu’s Ghostblade + Duskblade of Draktharr + Edge of Night"],
      ["9,66%", "Youmuu’s Ghostblade + Serpent’s Fang + Lord Dominik’s Regards"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3h",
    champion: "volibear", lane: "top", source: "https://wrchina.gg/c/volibear/",
    reason: "The verified Diamond+ role block is dated 2026-12-03, before the 7.3h release.",
    cores: [
      ["18,61%", "Heartsteel + Statikk Shiv + Dusk and Dawn"],
      ["3,8%", "Heartsteel + Hullbreaker + Unending Despair"],
      ["3,4%", "Heartsteel + Dusk and Dawn + Guinsoo’s Rageblade"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3h",
    champion: "volibear", lane: "jungle", source: "https://wrchina.gg/c/volibear/",
    reason: "The verified Diamond+ role block is dated 2026-12-03, before the 7.3h release.",
    cores: [
      ["13,95%", "Dusk and Dawn + Guinsoo’s Rageblade + Death’s Dance"],
      ["9,71%", "Statikk Shiv + Dusk and Dawn + Riftmaker"],
      ["3,37%", "Heartsteel + Warmog’s Armor + Unending Despair"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "yasuo", lane: "mid", source: "https://wrchina.gg/?champ=10037",
    reason: "The Diamond+ role block is dated 2026-12-08 and the source dataset is explicitly 7.3g.",
    cores: [
      ["21,73%", "Blade of the Ruined King + Essence Reaver + Mortal Reminder"],
      ["7,62%", "Blade of the Ruined King + Essence Reaver + Lord Dominik’s Regards"],
      ["3,4%", "Stormrazor + Goredrinker + Mortal Reminder"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "yasuo", lane: "top", source: "https://wrchina.gg/?champ=10037",
    reason: "The Diamond+ role block is dated 2026-12-08 and the source dataset is explicitly 7.3g.",
    cores: [
      ["11,1%", "Yun Tal Wildarrows + Blade of the Ruined King + Mortal Reminder"],
      ["7,41%", "Blade of the Ruined King + Essence Reaver + Mortal Reminder"],
      ["6,65%", "Blade of the Ruined King + Essence Reaver + Lord Dominik’s Regards"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-04", sourcePatch: "7.3g",
    champion: "galio", lane: "mid", source: "https://wrchina.gg/?champ=10099",
    reason: "The Diamond+ role block is dated 2026-12-04 under source patch 7.3g.",
    cores: [
      ["23,39%", "Hollow Radiance + Thornmail + Unending Despair"],
      ["13,12%", "Luden's Echo + Rabadon's Deathcap + Infinity Orb"],
      ["3,69%", "Imperial Mandate + Hollow Radiance + Unending Despair"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-04", sourcePatch: "7.3g",
    champion: "galio", lane: "support", source: "https://wrchina.gg/?champ=10099",
    reason: "The Diamond+ role block is dated 2026-12-04 under source patch 7.3g.",
    cores: [
      ["46,75%", "Bulwark of the Mountain + Hollow Radiance + Thornmail"],
      ["5,54%", "Bulwark of the Mountain + Shurelya's Battlesong + Force of Nature"],
      ["3,59%", "Bulwark of the Mountain + Hollow Radiance + Unending Despair"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-04", sourcePatch: "not shown",
    champion: "caitlyn", lane: "adc", source: "https://wrchina.gg/c/caitlyn/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-04, before the 7.3h release; the block has no patch label.",
    cores: [
      ["15,54%", "The Collector + Hexoptics C44 + Infinity Edge"],
      ["8,38%", "The Collector + Stormrazor + Mortal Reminder"],
      ["7,53%", "Yun Tal Wildarrows + Infinity Edge + Lord Dominik’s Regards"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-11-15", sourcePatch: "7.3f",
    champion: "lucian", lane: "adc", source: "https://wrchina.gg/c/lucian/",
    reason: "The source page is patch 7.3f and the Diamond+ role block is dated 2026-11-15.",
    cores: [
      ["22,03%", "Stormrazor + Essence Reaver + Lord Dominik’s Regards"],
      ["11,77%", "Essence Reaver + Stormrazor + Mortal Reminder"],
      ["7,62%", "Essence Reaver + Rapid Firecannon + Infinity Edge"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "teemo", lane: "top", source: "https://wrchina.gg/?champ=10046",
    reason: "The Diamond+ role block is dated 2026-12-08 under source patch 7.3g.",
    cores: [
      ["13,61%", "Liandry's Torment + Nashor's Tooth + Cryptbloom"],
      ["6,43%", "Liandry's Torment + Nashor's Tooth + Rabadon's Deathcap"],
      ["5,22%", "Liandry's Torment + Statikk Shiv + Blackfire Torch"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "7.3g",
    champion: "teemo", lane: "mid", source: "https://wrchina.gg/?champ=10046",
    reason: "The Diamond+ role block is dated 2026-12-08 under source patch 7.3g.",
    cores: [
      ["10,46%", "Liandry's Torment + Statikk Shiv + Rabadon's Deathcap"],
      ["9,61%", "Liandry's Torment + Blackfire Torch + Malignance"],
      ["6,98%", "Liandry's Torment + Cryptbloom + Nashor's Tooth"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-08", sourcePatch: "not shown",
    champion: "ashe", lane: "adc", source: "https://wrchina.gg/c/ashe/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-08, before the 7.3h release; no patch label is shown with the block.",
    cores: [
      ["15,63%", "Stormrazor + Yun Tal Wildarrows + Infinity Edge"],
      ["7,31%", "Kraken Slayer + Stormrazor + Lord Dominik's Regards"],
      ["4,48%", "Stormrazor + Runaan's Hurricane + Infinity Edge"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "not shown",
    champion: "jax", lane: "top", source: "https://wrchina.gg/c/jax/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-06, before the 7.3h release.",
    cores: [
      ["12,1%", "Dusk and Dawn + Riftmaker + Sterak's Gage"],
      ["11,79%", "Dusk and Dawn + Blade of the Ruined King + Hullbreaker"],
      ["10,89%", "Divine Sunderer + Blade of the Ruined King + Hullbreaker"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "not shown",
    champion: "jax", lane: "jungle", source: "https://wrchina.gg/c/jax/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-06, before the 7.3h release.",
    cores: [
      ["15,79%", "Blade of the Ruined King + Trinity Force + Unending Despair"],
      ["12,78%", "Dusk and Dawn + Blade of the Ruined King + Hullbreaker"],
      ["11,64%", "Dusk and Dawn + Nashor's Tooth + Rabadon's Deathcap"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "maokai", lane: "support", source: "https://wrchina.gg/c/maokai/",
    reason: "The source page is patch 7.3f and the Diamond+ role block is dated 2026-12-03.",
    cores: [
      ["22,84%", "Bulwark of the Mountain + Fimbulwinter + Radiant Virtue"],
      ["11,73%", "Bulwark of the Mountain + Warmog's Armor + Thornmail"],
      ["3,22%", "Bulwark of the Mountain + Hollow Radiance + Zeke's Convergence"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-11-30", sourcePatch: "7.3f",
    champion: "zeri", lane: "adc", source: "https://wrchina.gg/c/zeri/",
    reason: "The role block is dated 2026-11-30 and the source page is patch 7.3f.",
    cores: [
      ["16,22%", "Essence Reaver + Navori Quickblades + Lord Dominik’s Regards"],
      ["7,93%", "Yun Tal Wildarrows + Essence Reaver + Mortal Reminder"],
      ["7,23%", "Essence Reaver + Runaan’s Hurricane + Lord Dominik’s Regards"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "not shown",
    champion: "sivir", lane: "adc", source: "https://wrchina.gg/c/sivir/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-03, before the 7.3h release.",
    cores: [
      ["28,66%", "The Collector + Navori Quickblades + Mortal Reminder"],
      ["14,28%", "Yun Tal Wildarrows + Navori Quickblades + Infinity Edge"],
      ["8,89%", "Yun Tal Wildarrows + Navori Quickblades + Mortal Reminder"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "veigar", lane: "mid", source: "https://wrchina.gg/?champ=10122",
    reason: "The Diamond+ role block is dated 2026-12-09 but the source dataset is explicitly 7.3g.",
    cores: [
      ["28,03%", "Stormsurge + Cryptbloom + Rabadon’s Deathcap"],
      ["7,57%", "Rod of Ages + Rabadon’s Deathcap + Infinity Orb"],
      ["6,69%", "Stormsurge + Rabadon’s Deathcap + Horizon Focus"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "veigar", lane: "support", source: "https://wrchina.gg/?champ=10122",
    reason: "The Diamond+ role block is dated 2026-12-09 but the source dataset is explicitly 7.3g.",
    cores: [
      ["36,19%", "Black Mist Scythe + Cryptbloom + Rabadon’s Deathcap"],
      ["5,29%", "Black Mist Scythe + Stormsurge + Cryptbloom"],
      ["4,52%", "Black Mist Scythe + Rod of Ages + Rabadon’s Deathcap"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "viktor", lane: "mid", source: "https://wrchina.gg/?champ=10144",
    reason: "The Diamond+ role block is dated 2026-12-09 but the source dataset is explicitly 7.3g.",
    cores: [
      ["13,56%", "Blackfire Torch + Liandry’s Torment + Void Staff"],
      ["10,4%", "Stormsurge + Infinity Orb + Lich Bane"],
      ["7,89%", "Luden’s Echo + Infinity Orb + Rabadon’s Deathcap"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "mel", lane: "mid", source: "https://wrchina.gg/?champ=10139",
    reason: "The Diamond+ role block is dated 2026-12-09 but the source dataset is explicitly 7.3g.",
    cores: [
      ["16,78%", "Blackfire Torch + Liandry's Torment + Void Staff"],
      ["9,29%", "Blackfire Torch + Cryptbloom + Rabadon's Deathcap"],
      ["8,77%", "Luden's Echo + Cryptbloom + Infinity Orb"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-07", sourcePatch: "7.3g",
    champion: "aatrox", lane: "top", source: "https://wrchina.gg/?champ=10002",
    reason: "The current Diamond+ role block is dated 2026-12-07 under source patch 7.3g.",
    cores: [
      ["17,05%", "Eclipse + Death's Dance + Serylda's Grudge"],
      ["8,22%", "Eclipse + Sundered Sky + Serylda's Grudge"],
      ["5,55%", "Eclipse + Sundered Sky + Death's Dance"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-07", sourcePatch: "7.3g",
    champion: "aatrox", lane: "jungle", source: "https://wrchina.gg/?champ=10002",
    reason: "The current Diamond+ role block is dated 2026-12-07 under source patch 7.3g.",
    cores: [
      ["15,1%", "Youmuu's Ghostblade + Sundered Sky + Lord Dominik's Regards"],
      ["15,01%", "Stridebreaker + The Collector + Lord Dominik's Regards"],
      ["5,17%", "Eclipse + Serylda's Grudge + Death's Dance"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "akali", lane: "mid", source: "https://wrchina.gg/c/akali/",
    reason: "The source page is patch 7.3f and its data timestamp is 2026-12-03.",
    cores: [
      ["16,39%", "Lich Bane + Stormsurge + Rabadon's Deathcap"],
      ["14,77%", "Infinity Orb + Rabadon's Deathcap + Void Staff"],
      ["6,26%", "Infinity Orb + Cryptbloom + Rabadon's Deathcap"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-03", sourcePatch: "7.3f",
    champion: "akali", lane: "top", source: "https://wrchina.gg/c/akali/",
    reason: "The source page is patch 7.3f and its data timestamp is 2026-12-03.",
    cores: [
      ["13,68%", "Lich Bane + Infinity Orb + Rabadon's Deathcap"],
      ["7,17%", "Riftmaker + Spear of Shojin + Liandry's Torment"],
      ["5,84%", "Stormsurge + Infinity Orb + Void Staff"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "not shown",
    champion: "riven", lane: "top", source: "https://wrchina.gg/c/riven/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-06, before the 7.3h release.",
    cores: [
      ["25,88%", "Eclipse + Death's Dance + Serylda's Grudge"],
      ["11,02%", "Eclipse + Death's Dance + Mortal Reminder"],
      ["6,74%", "Eclipse + Sundered Sky + Death's Dance"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-06", sourcePatch: "not shown",
    champion: "riven", lane: "jungle", source: "https://wrchina.gg/c/riven/",
    reason: "The latest visible Diamond+ role block is dated 2026-12-06, before the 7.3h release.",
    cores: [
      ["30,25%", "Eclipse + Trinity Force + Death's Dance"],
      ["12,67%", "The Collector + Essence Reaver + Lord Dominik's Regards"],
      ["11,39%", "Eclipse + Death's Dance + Mortal Reminder"],
    ],
  },
  {
    capturedDate: "2026-12-09",
    sourceDate: "2026-12-09", sourcePatch: "7.3g",
    champion: "shyvana", lane: "jungle", source: "https://wrchina.gg/?champ=10049",
    reason: "The Diamond+ role block is dated 2026-12-09 but the source dataset is explicitly 7.3g.",
    cores: [
      ["17,44%", "Trinity Force + Blade of the Ruined King + Death’s Dance"],
      ["12,08%", "Kraken Slayer + Radiant Virtue + Unending Despair"],
      ["5,32%", "Trinity Force + Blade of the Ruined King + Amaranth Twinguard"],
    ],
  },
] as const;

export function hasRankedCoreSnapshot(championSlug: string) {
  return currentRankedCoreSnapshots.some(({ champion }) => champion === championSlug);
}

// Evidence status for the active catalogue, reconciled against the dated research matrix.
// A historical observation is not proof of the origin of the published trio.
export type RankedCoreEvidenceStatus = "confirmed" | "prior_pr_evidence" | "historical_observation" | "published_unrechecked" | "unconfirmed";
export const rankedCoreSnapshotEvidence: Readonly<Record<string, RankedCoreEvidenceStatus>> = {
  "ahri|mid": "confirmed",
  "alistar|support": "unconfirmed",
  "amumu|jungle": "historical_observation",
  "annie|mid": "historical_observation",
  "aurelion-sol|mid": "unconfirmed",
  "aurora|mid": "unconfirmed",
  "blitzcrank|support": "historical_observation",
  "braum|support": "unconfirmed",
  "camille|top": "historical_observation",
  "chogath|jungle": "historical_observation",
  "chogath|top": "historical_observation",
  "corki|adc": "historical_observation",
  "darius|jungle": "historical_observation",
  "darius|top": "historical_observation",
  "dr-mundo|jungle": "unconfirmed",
  "dr-mundo|top": "historical_observation",
  "draven|adc": "confirmed",
  "ekko|jungle": "prior_pr_evidence",
  "ekko|mid": "prior_pr_evidence",
  "evelynn|jungle": "unconfirmed",
  "ezreal|adc": "confirmed",
  "fiddlesticks|jungle": "unconfirmed",
  "fiora|top": "confirmed",
  "fizz|jungle": "confirmed",
  "fizz|mid": "confirmed",
  "garen|top": "confirmed",
  "gnar|top": "unconfirmed",
  "graves|jungle": "historical_observation",
  "gwen|jungle": "historical_observation",
  "gwen|top": "prior_pr_evidence",
  "hecarim|jungle": "unconfirmed",
  "heimerdinger|mid": "unconfirmed",
  "hwei|mid": "confirmed",
  "hwei|support": "confirmed",
  "irelia|top": "confirmed",
  "janna|support": "confirmed",
  "jarvan-iv|jungle": "unconfirmed",
  "jayce|mid": "historical_observation",
  "jayce|top": "historical_observation",
  "jhin|adc": "prior_pr_evidence",
  "jinx|adc": "confirmed",
  "kaisa|adc": "confirmed",
  "karma|support": "unconfirmed",
  "kassadin|mid": "prior_pr_evidence",
  "katarina|mid": "confirmed",
  "kayle|top": "unconfirmed",
  "kayn|jungle": "unconfirmed",
  "kennen|mid": "unconfirmed",
  "kennen|top": "unconfirmed",
  "khazix|jungle": "unconfirmed",
  "kindred|jungle": "unconfirmed",
  "kogmaw|adc": "prior_pr_evidence",
  "ksante|top": "unconfirmed",
  "lee-sin|jungle": "confirmed",
  "leona|support": "historical_observation",
  "lillia|jungle": "prior_pr_evidence",
  "lissandra|mid": "confirmed",
  "lulu|support": "confirmed",
  "malphite|support": "unconfirmed",
  "malphite|top": "prior_pr_evidence",
  "master-yi|jungle": "prior_pr_evidence",
  "milio|support": "unconfirmed",
  "miss-fortune|adc": "historical_observation",
  "mordekaiser|top": "historical_observation",
  "nami|support": "historical_observation",
  "nasus|top": "confirmed",
  "nautilus|support": "historical_observation",
  "nautilus|top": "historical_observation",
  "nidalee|jungle": "historical_observation",
  "nocturne|jungle": "confirmed",
  "norra|mid": "unconfirmed",
  "nunu-and-willump|jungle": "unconfirmed",
  "olaf|jungle": "historical_observation",
  "olaf|top": "historical_observation",
  "orianna|mid": "confirmed",
  "ornn|support": "unconfirmed",
  "ornn|top": "unconfirmed",
  "pantheon|jungle": "unconfirmed",
  "poppy|top": "confirmed",
  "pyke|support": "unconfirmed",
  "rakan|support": "historical_observation",
  "rammus|jungle": "confirmed",
  "reksai|jungle": "confirmed",
  "rell|support": "historical_observation",
  "renekton|top": "confirmed",
  "rengar|jungle": "historical_observation",
  "rumble|top": "historical_observation",
  "ryze|mid": "historical_observation",
  "samira|adc": "historical_observation",
  "senna|support": "confirmed",
  "seraphine|support": "unconfirmed",
  "shyvana|jungle": "confirmed",
  "sion|top": "historical_observation",
  "skarner|jungle": "confirmed",
  "smolder|adc": "historical_observation",
  "smolder|top": "historical_observation",
  "sona|support": "historical_observation",
  "soraka|support": "confirmed",
  "sylas|jungle": "historical_observation",
  "sylas|mid": "historical_observation",
  "sylas|top": "historical_observation",
  "syndra|mid": "historical_observation",
  "taliyah|mid": "historical_observation",
  "talon|jungle": "confirmed",
  "thresh|support": "historical_observation",
  "tristana|adc": "confirmed",
  "tryndamere|jungle": "confirmed",
  "tryndamere|top": "confirmed",
  "twisted-fate|mid": "confirmed",
  "urgot|top": "confirmed",
  "varus|adc": "confirmed",
  "vayne|adc": "published_unrechecked",
  "vayne|top": "published_unrechecked",
  "velkoz|mid": "historical_observation",
  "velkoz|support": "historical_observation",
  "vex|mid": "confirmed",
  "viego|jungle": "confirmed",
  "vi|jungle": "historical_observation",
  "vladimir|mid": "confirmed",
  "vladimir|top": "confirmed",
  "warwick|jungle": "historical_observation",
  "xayah|adc": "confirmed",
  "xin-zhao|jungle": "historical_observation",
  "yone|jungle": "historical_observation",
  "yone|mid": "historical_observation",
  "yone|top": "historical_observation",
  "yunara|adc": "confirmed",
  "yuumi|support": "confirmed",
  "zed|jungle": "historical_observation",
  "zed|mid": "historical_observation",
  "ziggs|mid": "confirmed",
  "zilean|support": "historical_observation",
  "zyra|mid": "historical_observation",
  "zyra|support": "prior_pr_evidence",
};

const formatRankedShare = (value: number) => `${String(value).replace(".", ",")}%`;

export const rankedEvidenceSlug = (name: string) => name.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const rankedRoleKey = ({ champion, lane }: { champion: string; lane: string }) => `${champion}|${lane}`;
const freshestRowsByRole = new Map(
  [...december13Evidence.rows, ...december15Evidence.rows, ...december16Evidence.rows, ...december17Evidence.rows]
    .sort((a, b) => a.statsUpdated.localeCompare(b.statsUpdated))
    .map((entry) => [rankedRoleKey(entry), entry] as const),
);
const freshRankedRows = [...freshestRowsByRole.values()];
const refreshedRankedCores = freshRankedRows.map(({ champion, lane, statsUpdated, source, cores }) => ({
  champion,
  lane,
  date: statsUpdated,
  source,
  cores: cores.map(([share, , names]) => {
    const items = names as string[];
    return [formatRankedShare(share as number), items.join(" + "), items.map(rankedEvidenceSlug)] as const;
  }),
}));

// Keep the 10 December reconciled catalogue as history; a newer verified block replaces only its exact role.
export const currentRankedCoreSnapshots = [
  ...refreshedRankedCores,
  ...rankedCoreSnapshots.filter((entry) => !freshestRowsByRole.has(rankedRoleKey(entry))),
];
export const currentRankedCoreSnapshotEvidence: Readonly<Record<string, RankedCoreEvidenceStatus>> = {
  ...rankedCoreSnapshotEvidence,
  ...Object.fromEntries(freshRankedRows.map((entry) => [rankedRoleKey(entry), "confirmed" as const])),
};

export function getCurrentRankedRunePages(champion: string, lane: string) {
  return freshRankedRows.find((entry) => entry.champion === champion && entry.lane === lane)
    ?.runePages.map(([share, , names]) => [formatRankedShare(share as number), names as string[]] as const) ?? [];
}
