export const rankedCoreSnapshotPatch = "7.3h";

export const rankedCoreSnapshots = [
  {
    champion: "janna", lane: "support", source: "https://wrchina.gg/?champ=10075",
    cores: [
      ["20,62%", "Black Mist Scythe + Ardent Censer + Harmonic Echo"],
      ["9,77%", "Bulwark of the Mountain + Diadem of Songs + Warmog’s Armor"],
      ["8,48%", "Bulwark of the Mountain + Imperial Mandate + Ardent Censer"],
    ],
  },
  {
    champion: "vayne", lane: "top", source: "https://wrchina.gg/c/vayne/",
    cores: [
      ["8,43%", "Phantom Dancer + Blade of the Ruined King + Terminus"],
      ["5,75%", "Kraken Slayer + Guinsoo’s Rageblade + Blade of the Ruined King"],
    ],
  },
  {
    champion: "vayne", lane: "adc", source: "https://wrchina.gg/c/vayne/",
    cores: [
      ["21,75%", "Kraken Slayer + Guinsoo’s Rageblade + Blade of the Ruined King"],
      ["11,08%", "Kraken Slayer + Guinsoo’s Rageblade + Terminus"],
      ["7,59%", "Kraken Slayer + Stormrazor + Bloodthirster"],
    ],
  },
  {
    champion: "nocturne", lane: "jungle", source: "https://wrchina.gg/c/nocturne/",
    cores: [
      ["44,37%", "Duskblade of Draktharr + The Collector + Lord Dominik’s Regards"],
      ["7,79%", "Duskblade of Draktharr + The Collector + Mortal Reminder"],
      ["3,74%", "Duskblade of Draktharr + The Collector + Serylda’s Grudge"],
    ],
  },
  {
    champion: "katarina", lane: "mid", source: "https://wrchina.gg/c/katarina/",
    cores: [
      ["11,13%", "Stormsurge + Infinity Orb + Rabadon’s Deathcap"],
      ["10,17%", "Infinity Orb + Rabadon’s Deathcap + Zhonya’s Hourglass"],
      ["8,76%", "Infinity Orb + Rabadon’s Deathcap + Void Staff"],
    ],
  },
  {
    champion: "renekton", lane: "top", source: "https://wrchina.gg/c/renekton/",
    cores: [
      ["13,60%", "Hullbreaker + Radiant Virtue + Amaranth Twinguard", ["hullbreaker", "radiant-virtue", "amaranth-twinguard"]],
      ["12,76%", "Blade of the Ruined King + Mortal Reminder + Hullbreaker", ["blade-of-the-ruined-king", "mortal-reminder", "hullbreaker"]],
    ],
  },
  {
    champion: "vex", lane: "mid", source: "https://wrchina.gg/?champ=10141",
    cores: [
      ["27,39%", "Luden's Echo + Stormsurge + Infinity Orb", ["ludens-echo", "stormsurge", "infinity-orb"]],
      ["19,53%", "Stormsurge + Infinity Orb + Rabadon's Deathcap", ["stormsurge", "infinity-orb", "rabadons-deathcap"]],
      ["7,69%", "Stormsurge + Infinity Orb + Zhonya's Hourglass", ["stormsurge", "infinity-orb", "zhonyas-hourglass"]],
    ],
  },
  {
    champion: "twisted-fate", lane: "mid", source: "https://wrchina.gg/c/twisted-fate/",
    cores: [
      ["20,17%", "Nashor's Tooth + Lich Bane + Rapid Firecannon", ["nashors-tooth", "lich-bane", "rapid-firecannon"]],
      ["9,5%", "Hextech Rocketbelt + Lich Bane + Rapid Firecannon", ["hextech-rocketbelt", "lich-bane", "rapid-firecannon"]],
      ["7,42%", "Nashor's Tooth + Stormsurge + Infinity Orb", ["nashors-tooth", "stormsurge", "infinity-orb"]],
    ],
  },
  {
    champion: "varus", lane: "adc", source: "https://wrchina.gg/c/varus/",
    cores: [
      ["43,51%", "Blade of the Ruined King + Guinsoo's Rageblade + Terminus", ["blade-of-the-ruined-king", "guinsoos-rageblade", "terminus"]],
      ["6,57%", "Guinsoo's Rageblade + Infinity Orb + Terminus", ["guinsoos-rageblade", "infinity-orb", "terminus"]],
      ["6,42%", "Blade of the Ruined King + Guinsoo's Rageblade + Runaan's Hurricane", ["blade-of-the-ruined-king", "guinsoos-rageblade", "runaans-hurricane"]],
    ],
  },
] as const;

export function hasRankedCoreSnapshot(championSlug: string) {
  return rankedCoreSnapshots.some(({ champion }) => champion === championSlug);
}
