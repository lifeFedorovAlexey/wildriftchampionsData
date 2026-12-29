import { pathToFileURL } from "node:url";
import { catalogCreators } from "../ui/app/guides/creator-catalog.js";
import { internationalCreators } from "../ui/app/guides/international-creators.js";
import source from "../research/cherkess.json" with { type: "json" };

// The editorial queue includes PC sources. Never export it to published WR opinions.
export const roster = [
  ...[...catalogCreators, ...internationalCreators].map(({ id, name, channelUrl }) =>
    ({ id, name, channels: [channelUrl], game: "Wild Rift" })),
  { id: source.id, name: source.name, channels: source.channels, game: source.game },
];

export function review(sources = source.sources) {
  const pairs = new Map();
  for (const item of sources) {
    for (const [against, counters] of Object.entries(item.countersAgainst ?? {})) {
      for (const pick of counters) {
        const key = [item.lane, against, pick].join("/");
        if (!pairs.has(key)) pairs.set(key, {
          lane: item.lane, against, pick, game: source.game, needsWildRiftCheck: true, evidence: [],
        });
        const evidence = pairs.get(key).evidence;
        const url = source.channels[0] + "/status/" + item.post;
        if (!evidence.some(e => e.url === url)) evidence.push({
          url, date: item.date, status: item.status, version: item.version, opinion: item.opinion,
        });
      }
    }
  }
  return [...pairs.values()];
}

export function forGuide(champion, lane) {
  const rows = review().filter(row => row.lane === lane);
  return {
    strongAgainst: rows.filter(row => row.pick === champion),
    weakAgainst: rows.filter(row => row.against === champion),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [champion, lane] = process.argv.slice(2);
  if (champion && !lane) throw new Error("Specify champion and lane, e.g. ambessa top");
  console.log(JSON.stringify(champion ? forGuide(champion, lane) : {
    roster, checked: source.checked,
    pendingVods: source.pendingVods.map(id => "https://www.twitch.tv/videos/" + id),
    unread: source.sources.filter(s => !s.countersAgainst), candidates: review(),
  }, null, 2));
}
