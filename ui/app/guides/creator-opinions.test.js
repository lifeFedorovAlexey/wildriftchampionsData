import { catalogCreators } from "./creator-catalog.js";
import { internationalCreators, internationalRegionSource } from "./international-creators.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { archiveOpinions, archivePatch, creators, groupOpinionsByCreator, opinionPatchesByAuthor, opinionStatsByPatch, opinionsForChampion, opinionsForPatch } from "./creator-opinions.js";
import { creatorProfiles } from "./creator-profiles.js";
import { advanceOpinionIndex, isOpinionVisible, OPINION_CAROUSEL_INTERVAL_MS, shouldAutoAdvance } from "../patch-notes/[version]/patch-creator-opinion-carousel.js";

test("guide opinions share one author block without losing timestamps or crossing patches", () => {
  const opinions = opinionsForChampion("ambessa");
  const groups = groupOpinionsByCreator(opinions);
  assert.equal(groups.length, new Set(opinions.map(({ author }) => author.id)).size);
  const unfr = groups.find(({ author }) => author.id === "unfr");
  assert.ok(unfr);
  const unfrOpinions = opinions.filter(({ author }) => author.id === "unfr");
  assert.ok(unfrOpinions.length > 1);
  for (const group of groups) {
    for (const [patch, entries] of group.patches) {
      assert.deepEqual(entries, opinions.filter(({ author, patchVersion }) =>
        author.id === group.author.id && patchVersion === patch));
    }
  }
  const current = { ...unfrOpinions[0], patchVersion: "7.3h" };
  const [split] = groupOpinionsByCreator([current, ...unfrOpinions]);
  assert.deepEqual([...split.patches.keys()], ["7.3h", archivePatch]);
  assert.deepEqual(split.patches.get("7.3h"), [current]);
  assert.deepEqual(split.patches.get(archivePatch), unfrOpinions);
});

test("creator catalog has distinct public channel links and original invitations", () => {
  assert.equal(creators.length, 21);
  for (const key of ["id", "channelUrl", "headline", "invitation"]) {
    assert.equal(new Set(creators.map((creator) => creator[key])).size, creators.length);
  }
  for (const creator of creators) {
    assert.match(creator.channelUrl, /^https:\/\/www\.youtube\.com\/@[\w-]+$/);
    assert.ok(creator.invitation.length > 20);
  }
});

test("the public catalog omits dropped channels without removing their source records", () => {
  assert.deepEqual(catalogCreators.map(({ id }) => id), [
    "inq", "kp4", "kazur", "rebengga", "personazh", "infirst",
    "valhalla", "pooh", "unfr", "usaty", "sosa", "sharp",
  ]);
  assert.equal(creators.length, 21);
  const page = readFileSync(new URL("./creators/page.tsx", import.meta.url), "utf8");
  assert.match(page, /catalogCreators\.map/);
});

test("only the champion's verified archival opinions are shown, with exact source links", () => {
  assert.equal(archivePatch, "7.3g");
  assert.deepEqual(opinionsForChampion("akali").filter(({ patchVersion }) => patchVersion === archivePatch).map(({ author, time, publishedDate, sourceUrl }) =>
    [author.id, time, publishedDate, sourceUrl]), [[
    "sosa", "30:40", "2026-12-03", "https://www.youtube.com/watch?v=cLrTjk9OHM0&t=1840s",
  ]]);
  assert.equal(new Set(archiveOpinions.map(([slug, author, videoId, seconds]) => `${slug}:${author}:${videoId}:${seconds}`)).size, archiveOpinions.length);
  for (const [slug, authorId, videoId, seconds, opinion] of archiveOpinions) {
    const expectedSourceUrl = `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`;
    const entry = opinionsForPatch(archivePatch).find(({ championSlug, author, sourceUrl }) =>
      championSlug === slug && author.id === authorId && sourceUrl === expectedSourceUrl);
    assert.ok(entry);
    assert.equal(entry.opinion, opinion);
    assert.equal(entry.sourceUrl, `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`);
  }
  assert.deepEqual(opinionsForChampion("garen").filter(({ patchVersion }) => patchVersion === archivePatch).map(({ time }) => time), ["52:30", "4:54", "2:37", "1:10", "1:10"]);
  const krchStream = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "kp4" && sourceUrl.includes("AUV-vjrLl3c"));
  assert.deepEqual(krchStream.map(({ championSlug, time, publishedDate }) =>
    [championSlug, time, publishedDate]), [
    ["irelia", "8:26", "2026-12-06"],
    ["reksai", "2:43:28", "2026-12-06"],
    ["heimerdinger", "3:43:57", "2026-12-06"],
    ["heimerdinger", "3:47:55", "2026-12-06"],
    ["lee-sin", "4:17:29", "2026-12-06"],
  ]);
  const krchDec5 = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "kp4" && sourceUrl.includes("hkL-HebqEwo"));
  assert.deepEqual(krchDec5.map(({ championSlug, time, publishedDate }) =>
    [championSlug, time, publishedDate]), [
    ["aurora", "30:16", "2026-12-05"],
  ]);
  const krchDec7 = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "kp4" && sourceUrl.includes("6su5RMxWyPI"));
  assert.deepEqual(krchDec7.map(({ championSlug, time, publishedDate }) =>
    [championSlug, time, publishedDate]), [
    ["reksai", "27:26", "2026-12-07"],
    ["darius", "1:52:02", "2026-12-07"],
    ["pantheon", "2:22:02", "2026-12-07"],
    ["senna", "2:49:44", "2026-12-07"],
  ]);
});

test("SOSASUMBA’s November 28 stream adds one verified, dated Olaf opinion", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "sosa" && new URL(sourceUrl).searchParams.get("v") === "44VCr9krWBs");
  assert.equal(entries.length, 1);
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) =>
    [championSlug, time, publishedDate, sourceUrl]), [[
    "olaf", "1:40:42", "2026-11-28",
    "https://www.youtube.com/watch?v=44VCr9krWBs&t=6042s",
  ]]);
  assert.match(entries[0].opinion, /Олафа/);
});

test("Усатый’s December 8 stream adds two dated, contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "usaty" && new URL(sourceUrl).searchParams.get("v") === "yrO7LGDqyl8")
    .sort((a, b) => Number(new URL(a.sourceUrl).searchParams.get("t").slice(0, -1)) -
      Number(new URL(b.sourceUrl).searchParams.get("t").slice(0, -1)));
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["khazix", "10:59", "2026-12-08", "659s"],
    ["khazix", "17:05", "2026-12-08", "1025s"],
    ["varus", "38:35", "2026-12-08", "2315s"],
  ]);
  assert.match(entries[1].opinion, /выгоднее прокачать E/);
  assert.match(entries[2].opinion, /Варуса/);
});

test("Усатый’s December 2 stream has five new contextual claims with exact timestamps", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "usaty" && new URL(sourceUrl).searchParams.get("v") === "9kbPa6H4x84")
    .sort((a, b) => Number(new URL(a.sourceUrl).searchParams.get("t").slice(0, -1)) -
      Number(new URL(b.sourceUrl).searchParams.get("t").slice(0, -1)));
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["malphite", "15:38", "2026-12-02", "938s"],
    ["ahri", "1:21:43", "2026-12-02", "4903s"],
    ["urgot", "3:22:40", "2026-12-02", "12160s"],
    ["braum", "4:06:04", "2026-12-02", "14764s"],
    ["master-yi", "4:25:04", "2026-12-02", "15904s"],
    ["wukong", "5:32:16", "2026-12-02", "19936s"],
    ["graves", "6:17:24", "2026-12-02", "22644s"],
  ]);
  assert.match(entries[0].opinion, /80%/);
  assert.match(entries[2].opinion, /пентакил/);
  assert.match(entries[4].opinion, /идеальным саппортом/);
  assert.match(entries[5].opinion, /против Пантеона/);
  assert.match(entries[6].opinion, /конкретной игры/);
});

test("patch opinions match their guides and are never copied to later patches", () => {
  const opinions = opinionsForPatch("7.3g");
  assert.equal(opinions.length, 147);
  const slugs = [...new Set(opinions.map(({ championSlug }) => championSlug))].sort();
  assert.deepEqual(slugs, ["ahri","akali","ambessa","ashe","aurora","brand","braum","caitlyn","chogath","corki","darius","draven","ekko","ezreal","galio","garen","graves","heimerdinger","irelia","jarvan-iv","jayce","jhin","jinx","kaisa","kalista","khazix","kindred","kogmaw","ksante","lee-sin","leona","lissandra","lucian","malphite","master-yi","miss-fortune","mordekaiser","nidalee","olaf","pantheon","poppy","reksai","riven","samira","senna","sett","shen","sivir","smolder","sylas","syndra","tristana","tryndamere","twisted-fate","twitch","urgot","varus","vayne","vi","volibear","wukong","xayah","yasuo","yone","yuumi","zed","zeri"]);
  for (const slug of slugs) {
    const forChampion = opinions.filter(({ championSlug }) => championSlug === slug);
    const expectedCounts = {
      akali: 1, ahri: 2, ashe: 3, aurora: 5, braum: 2, caitlyn: 1, chogath: 1, corki: 1, darius: 3, draven: 1, ekko: 1,
      ezreal: 1, galio: 2, garen: 5, graves: 2, heimerdinger: 3, irelia: 6, "jarvan-iv": 1, jayce: 1, jhin: 1, jinx: 1, kaisa: 2,
      kalista: 2, khazix: 2, kindred: 3, kogmaw: 1, ksante: 1, "lee-sin": 2, lucian: 2, malphite: 1, "master-yi": 7, "miss-fortune": 1, mordekaiser: 1, nidalee: 1, olaf: 1, urgot: 1,
      pantheon: 2, poppy: 1, reksai: 18, riven: 1, samira: 1, senna: 1, sett: 1, shen: 2, sivir: 1, smolder: 8, sylas: 6, syndra: 1,
      ambessa: 3, brand: 2, leona: 1, lissandra: 1,
      tristana: 1, tryndamere: 1, twitch: 1, "twisted-fate": 1, varus: 2, vayne: 6, vi: 3, volibear: 1, wukong: 2, xayah: 2, yasuo: 1, yone: 1, yuumi: 1, zed: 1, zeri: 1,
    };
    assert.equal(forChampion.length, expectedCounts[slug]);
    assert.deepEqual(forChampion, opinionsForChampion(slug).filter(({ patchVersion }) => patchVersion === archivePatch));
  }
  const [stream] = opinionsForChampion("khazix");
  assert.equal(stream.author.id, "usaty");
  assert.equal(stream.sourceUrl, "https://www.youtube.com/watch?v=yrO7LGDqyl8&t=659s");
  assert.equal(stream.patchVersion, "7.3g");
  assert.equal(opinionsForChampion("twisted-fate")[0].sourceUrl, "https://www.youtube.com/watch?v=jG4tOOwtFkM&t=3881s");
  const sosaAurora = opinionsForChampion("aurora").find(({ author, sourceUrl }) =>
    author.id === "sosa" && new URL(sourceUrl).searchParams.get("v") === "jG4tOOwtFkM");
  assert.ok(sosaAurora);
  assert.deepEqual([sosaAurora.time, sosaAurora.publishedDate, sosaAurora.sourceUrl], [
    "40:10", "2026-12-06", "https://www.youtube.com/watch?v=jG4tOOwtFkM&t=2410s",
  ]);
  assert.match(sosaAurora.opinion, /Аврора/);
  assert.equal(opinionsForChampion("ahri")[0].sourceUrl, "https://www.youtube.com/watch?v=9kbPa6H4x84&t=4903s");
  assert.equal(opinionsForChampion("braum").find(({ patchVersion }) => patchVersion === archivePatch).sourceUrl, "https://www.youtube.com/watch?v=COWPzm1vHLk&t=3226s");
  const next = opinionsForPatch("7.3h");
  assert.equal(next.length, 40);
  assert.ok(next.every(({ patchVersion }) => patchVersion === "7.3h"));
  const inq = next.filter(({ author }) => author.id === "inq");
  const personazh = next.filter(({ author }) => author.id === "personazh");
  assert.deepEqual(inq.map(({ championSlug, time }) => [championSlug, time]), [
    ["tryndamere", "1:32"], ["fizz", "3:30"], ["viego", "4:28"], ["lulu", "5:51"],
    ["tristana", "5:58"], ["nasus", "7:29"], ["vladimir", "8:39"],
    ["nocturne", "10:28"], ["reksai", "12:49"],
  ]);
  assert.deepEqual(inq.map(({ sourceUrl }) => new URL(sourceUrl).searchParams.get("t")), [
    "92s", "210s", "268s", "351s", "358s", "449s", "519s", "628s", "769s",
  ]);
  assert.deepEqual(personazh.map(({ championSlug, time }) => [championSlug, time]), [
    ["fizz", "1:37"], ["viego", "3:05"], ["lulu", "4:47"], ["hwei", "7:07"],
  ]);
  assert.deepEqual(personazh.map(({ sourceUrl }) => sourceUrl), [97, 185, 287, 427]
    .map((seconds) => `https://www.youtube.com/watch?v=-NXTR7jX88k&t=${seconds}s`));
  for (const [authorId, videoId, expected] of [
    ["kazur", "kcDbdtg3nkM", [["tryndamere", 60], ["fizz", 89], ["lulu", 147], ["hwei", 253], ["nocturne", 281], ["reksai", 371]]],
    ["rebengga", "pSn-xlh0m5Q", [["tryndamere", 19], ["fizz", 60], ["lulu", 146], ["nasus", 193], ["nocturne", 284], ["reksai", 381]]],
  ]) {
    assert.deepEqual(next.filter(({ author, sourceUrl }) => author.id === authorId && new URL(sourceUrl).searchParams.get("v") === videoId)
      .map(({ championSlug, sourceUrl }) => [championSlug, sourceUrl]), expected
      .map(([slug, seconds]) => [slug, `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`]));
  }
  const rebenggaShort = opinions.filter(({ author, sourceUrl }) => {
    const url = new URL(sourceUrl);
    return author.id === "rebengga" && url.searchParams.get("v") === "6uV4STwjxfw";
  });
  assert.deepEqual(rebenggaShort.map(({ championSlug, time }) => [championSlug, time]), [
    ["vayne", "0:00"], ["irelia", "0:07"], ["garen", "1:10"], ["smolder", "0:29"],
    ["sylas", "0:38"], ["kaisa", "1:19"], ["reksai", "1:10"],
  ]);
  assert.ok(rebenggaShort.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.ok(opinionsForPatch("7.3i").every(({ patchVersion }) => patchVersion === "7.3i"));
});

test("Rebengga’s full 7.3g overview adds five nonduplicate, dated opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "rebengga" && new URL(sourceUrl).searchParams.get("v") === "K3m08KgVl8c");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["irelia", "1:40", "2026-11-25", "100s"],
    ["sylas", "3:30", "2026-11-25", "210s"],
    ["yone", "4:03", "2026-11-25", "243s"],
    ["graves", "4:15", "2026-11-25", "255s"],
    ["kalista", "5:17", "2026-11-25", "317s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
});

test("Rebengga’s fully reviewed December 5 Rek’Sai guide keeps five distinct contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "rebengga" && new URL(sourceUrl).searchParams.get("v") === "d9L3OfjQyFE");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["reksai", "0:51", "2026-12-05", "51s"],
    ["reksai", "3:18", "2026-12-05", "198s"],
    ["reksai", "5:46", "2026-12-05", "346s"],
    ["reksai", "10:10", "2026-12-05", "610s"],
    ["reksai", "16:21", "2026-12-05", "981s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
});

test("original publication dates sort newest first without inventing missing times", () => {
  for (const version of ["7.3g", "7.3h", "7.3i"]) {
    const entries = opinionsForPatch(version);
    assert.ok(entries.every(({ publishedDate, publishedLabel }) => publishedDate && publishedLabel));
    const dates = entries.map(({ publishedDate }) => publishedDate);
    assert.deepEqual(dates, [...dates].sort((a, b) => b.localeCompare(a)));

    const byDate = new Map();
    for (const entry of entries) {
      const group = byDate.get(entry.publishedDate) || [];
      group.push(entry);
      byDate.set(entry.publishedDate, group);
    }
    for (const group of byDate.values()) {
      if (!group.every(({ publishedAt }) => publishedAt)) continue;
      const timestamps = group.map(({ publishedAt }) => Date.parse(publishedAt));
      assert.deepEqual(timestamps, [...timestamps].sort((a, b) => b - a));
    }
  }

  const short = opinionsForPatch("7.3g").find(({ sourceUrl }) =>
    new URL(sourceUrl).searchParams.get("v") === "6uV4STwjxfw");
  assert.ok(short);
  assert.equal(short.publishedAt, null);
  assert.equal(short.publishedDate, "2026-11-25");
  assert.ok(short.publishedLabel);

  const currentGaren = opinionsForChampion("garen");
  assert.deepEqual([currentGaren[0].patchVersion, currentGaren[0].publishedDate, currentGaren[0].time], ["7.3i", "2026-12-28", "22:28"]);
  const garen = currentGaren.filter(({ patchVersion }) => patchVersion === archivePatch);
  assert.deepEqual(garen.map(({ author }) => author.id), ["inq", "inq", "kp4", "kazur", "rebengga"]);
  assert.ok(garen.every(({ patchVersion }) => patchVersion === "7.3g"));
  const streamOpinion = garen.find(({ sourceUrl }) => sourceUrl.includes("v=-JxMsd34i88"));
  assert.ok(streamOpinion);
  assert.equal(streamOpinion.time, "52:30");
  assert.equal(streamOpinion.publishedDate, "2026-12-05");
  assert.match(streamOpinion.opinion, /не связывает оценку с конкретной правкой 7\.3g/);
  assert.equal(garen.filter(({ publishedDate }) => publishedDate === "2026-11-25").length, 4);
});

test("personazh’s fully reviewed Rek’Sai guide records nine transcript-backed opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "personazh" && new URL(sourceUrl).searchParams.get("v") === "62sPlBFk5FU");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) =>
    [championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t")]), [
    ["reksai", "1:06", "2026-12-05", "66s"],
    ["reksai", "2:10", "2026-12-05", "130s"],
    ["reksai", "3:27", "2026-12-05", "207s"],
    ["reksai", "4:29", "2026-12-05", "269s"],
    ["reksai", "11:19", "2026-12-05", "679s"],
    ["reksai", "13:21", "2026-12-05", "801s"],
    ["reksai", "21:20", "2026-12-05", "1280s"],
    ["reksai", "24:02", "2026-12-05", "1442s"],
    ["sylas", "30:12", "2026-12-05", "1812s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
});

test("Kazur’s fully reviewed December 2 stream keeps four contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "kazur" && new URL(sourceUrl).searchParams.get("v") === "dDl6gRiojm8");
  const actual = entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]).sort((a, b) => Number(a[3].slice(0, -1)) - Number(b[3].slice(0, -1)));
  assert.deepEqual(actual, [
    ["heimerdinger", "9:44", "2026-12-02", "584s"],
    ["smolder", "1:13:27", "2026-12-02", "4407s"],
    ["lee-sin", "1:44:08", "2026-12-02", "6248s"],
    ["yuumi", "2:15:13", "2026-12-02", "8113s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  const byChampion = new Map(entries.map(({ championSlug, opinion }) => [championSlug, opinion]));
  assert.match(byChampion.get("heimerdinger") ?? "", /бана Хеймердингера/);
  assert.match(byChampion.get("smolder") ?? "", /бесконечному скейлингу/);
  assert.match(byChampion.get("lee-sin") ?? "", /Амуму или Раммуса/);
  assert.match(byChampion.get("yuumi") ?? "", /повторных нерфов/);
});

test("personazh’s fully reviewed 7.3g sources keep their exact dates, champions, and anchors", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) => author.id === "personazh" && !sourceUrl.includes("62sPlBFk5FU"));
  const expected = [
    ["jarvan-iv", "acMCkml2wU8", "0:30", "2026-12-07"],
    ["smolder", "LxLnYGpbgP0", "0:44", "2026-11-29"],
    ["smolder", "LxLnYGpbgP0", "2:06", "2026-11-29"],
    ["xayah", "LxLnYGpbgP0", "2:40", "2026-11-29"],
    ["xayah", "LxLnYGpbgP0", "4:02", "2026-11-29"],
    ["kogmaw", "LxLnYGpbgP0", "4:55", "2026-11-29"],
    ["kalista", "LxLnYGpbgP0", "5:45", "2026-11-29"],
    ["twitch", "LxLnYGpbgP0", "6:44", "2026-11-29"],
    ["vayne", "LxLnYGpbgP0", "7:31", "2026-11-29"],
    ["kaisa", "LxLnYGpbgP0", "8:06", "2026-11-29"],
    ["tristana", "LxLnYGpbgP0", "9:29", "2026-11-29"],
    ["ezreal", "LxLnYGpbgP0", "10:07", "2026-11-29"],
    ["draven", "LxLnYGpbgP0", "12:20", "2026-11-29"],
    ["caitlyn", "LxLnYGpbgP0", "16:02", "2026-11-29"],
    ["lucian", "LxLnYGpbgP0", "17:44", "2026-11-29"],
    ["corki", "LxLnYGpbgP0", "18:36", "2026-11-29"],
    ["ashe", "LxLnYGpbgP0", "19:29", "2026-11-29"],
    ["sivir", "LxLnYGpbgP0", "20:10", "2026-11-29"],
    ["jinx", "LxLnYGpbgP0", "21:28", "2026-11-29"],
    ["samira", "LxLnYGpbgP0", "21:52", "2026-11-29"],
    ["jhin", "LxLnYGpbgP0", "22:30", "2026-11-29"],
    ["miss-fortune", "LxLnYGpbgP0", "24:12", "2026-11-29"],
    ["varus", "LxLnYGpbgP0", "25:04", "2026-11-29"],
    ["zeri", "LxLnYGpbgP0", "25:37", "2026-11-29"],
  ];
  assert.equal(entries.length, expected.length);
  assert.deepEqual(entries.map(({ championSlug, sourceUrl, time, publishedDate }) => {
    const source = new URL(sourceUrl);
    return [championSlug, source.searchParams.get("v"), time, publishedDate];
  }), expected);
});

test("patch statistics count a source video only once across its opinions", () => {
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"),
    { version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147 });
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3h"),
    { version: "7.3h", authors: 6, videos: 13, champions: 22, opinions: 40 });
});

test("creator badges include only versions with verified entries, newest first and without duplicates", () => {
  const badges = opinionPatchesByAuthor();
  assert.deepEqual(badges.get("inq"), ["7.3i", "7.3h", "7.3g"]);
  assert.deepEqual(badges.get("kp4"), ["7.3i", "7.3g"]);
  assert.deepEqual(badges.get("kazur"), ["7.3h", "7.3g"]);
  assert.deepEqual(badges.get("personazh"), ["7.3h", "7.3g"]);
  assert.deepEqual(badges.get("rebengga"), ["7.3i", "7.3h", "7.3g"]);
  assert.deepEqual(badges.get("pooh"), ["7.3g"]);
  assert.deepEqual(badges.get("infirst"), ["7.3g"]);
});

test("Fizz 7.3h opinions stay newest first and keep exact source links", () => {
  const fizz = opinionsForPatch("7.3h").filter(({ championSlug }) => championSlug === "fizz");
  assert.deepEqual(fizz.map(({ author, sourceUrl }) => [author.id, sourceUrl]), [
    ["emerok", "https://www.youtube.com/watch?v=RCm5AdQH504&t=301s"],
    ["personazh", "https://www.youtube.com/watch?v=-NXTR7jX88k&t=97s"],
    ["kazur", "https://www.youtube.com/watch?v=kcDbdtg3nkM&t=89s"],
    ["inq", "https://www.youtube.com/watch?v=kIO2JD5gXpw&t=210s"],
    ["rebengga", "https://www.youtube.com/watch?v=pSn-xlh0m5Q&t=60s"],
  ]);
});

test("patch opinion carousel wraps and exposes only the active row until expanded", () => {
  assert.equal(OPINION_CAROUSEL_INTERVAL_MS, 10_000);
  assert.equal(advanceOpinionIndex(0, 4), 1);
  assert.equal(advanceOpinionIndex(3, 4), 0);
  assert.equal(advanceOpinionIndex(0, 4, -1), 3);
  assert.equal(advanceOpinionIndex(0, 1), 0);
  assert.equal(advanceOpinionIndex(0, 0), 0);

  const collapsed = [0, 1, 2, 3].filter((index) => isOpinionVisible(index, 2, false));
  const expanded = [0, 1, 2, 3].filter((index) => isOpinionVisible(index, 2, true));
  assert.deepEqual(collapsed, [2]);
  assert.deepEqual(expanded, [0, 1, 2, 3]);
});

test("patch opinion autoplay respects interaction, visibility, and motion preference", () => {
  const ready = {
    entryCount: 4,
    autoEnabled: true,
    expanded: false,
    hovered: false,
    visible: true,
    reducedMotion: false,
  };
  assert.equal(shouldAutoAdvance(ready), true);
  for (const key of ["autoEnabled", "visible"]) {
    assert.equal(shouldAutoAdvance({ ...ready, [key]: false }), false, key);
  }
  for (const key of ["expanded", "hovered", "reducedMotion"]) {
    assert.equal(shouldAutoAdvance({ ...ready, [key]: true }), false, key);
  }
  assert.equal(shouldAutoAdvance({ ...ready, entryCount: 1 }), false);
});

test("compact opinions expose one list toggle and stop rotation after interaction", () => {
  const component = readFileSync(new URL("../patch-notes/[version]/PatchCreatorOpinions.tsx", import.meta.url), "utf8");
  assert.equal((component.match(/className=\{styles\.controlButton\}/g) ?? []).length, 1);
  assert.match(component, /onFocusCapture=\{\(\) => setAutoEnabled\(false\)\}/);
  assert.match(component, /if \(prefersReducedMotion\) setAutoEnabled\(false\);/);
  assert.match(component, /setAutoEnabled\(false\);\s*setExpanded\(/);
  assert.match(component, /aria-expanded=\{expanded\}/);
  assert.doesNotMatch(component, /Предыдущее мнение|Следующее мнение|Авто:|styles\.position/);
});

test("opinion note is an accessible overlay and mobile width stays within the viewport", () => {
  const component = readFileSync(new URL("../patch-notes/[version]/PatchCreatorOpinions.tsx", import.meta.url), "utf8");
  const css = readFileSync(new URL("../patch-notes/[version]/patch-creator-opinions.module.css", import.meta.url), "utf8");
  assert.match(component, /aria-expanded={infoOpen}/);
  assert.match(component, /role="tooltip"/);
  assert.match(component, /event.key === "Escape"/);
  assert.match(component, /aria-describedby={infoOpen \? tooltipId : undefined}/);
  assert.match(component, /aria-live="off"/);
  assert.doesNotMatch(component, /sourceNote/);
  assert.match(css, /\.tooltip\s*\{[^}]*position:\s*absolute/s);
  assert.match(css, /width:\s*min\(22rem,\s*calc\(100vw - 2rem\),\s*100%\)/);
  assert.match(css, /\.entriesCollapsed\s+\.entry\s*\{[^}]*grid-area:\s*1\s*\/\s*1;/);
  const mobileWidth = Math.min(22 * 16, 390 - 2 * 16, 390 - 24);
  const desktopWidth = Math.min(22 * 16, 1440 - 2 * 16, 1440 - 24);
  assert.ok(mobileWidth <= 390 - 24);
  assert.equal(desktopWidth, 22 * 16);
});


test("compact creator directory uses source-backed descriptions and keeps all 21 channels", () => {
  assert.equal(creatorProfiles.length, 21);
  assert.deepEqual(creatorProfiles.map(({ id }) => id), creators.map(({ id }) => id));

  const verified = creatorProfiles.filter(({ verified }) => verified);
  assert.deepEqual(verified.map(({ id }) => id), creators.map(({ id }) => id));
  assert.equal(new Set(verified.map(({ description }) => description)).size, creators.length);
  assert.doesNotMatch(verified.find(({ id }) => id === "rebengga").description, /Рек[’']?Сай/i);
  for (const profile of verified) {
    assert.ok(profile.description.length > 0 && profile.description.length <= 140);
    assert.match(profile.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(profile.sourceUrls.length > 0);
    assert.ok(profile.sourceUrls.every((url) => url.startsWith("https://www.youtube.com/")));
  }
  assert.ok(creatorProfiles.filter(({ verified }) => !verified)
    .every(({ description, sourceUrls }) => description === "" && sourceUrls.length === 0));

  const page = readFileSync(new URL("./creators/page.tsx", import.meta.url), "utf8");
  const css = readFileSync(new URL("./creator-opinions.module.css", import.meta.url), "utf8");
  const avatar = readFileSync(new URL("./CreatorAvatar.tsx", import.meta.url), "utf8");
  const patchOpinions = readFileSync(new URL("../patch-notes/[version]/PatchCreatorOpinions.tsx", import.meta.url), "utf8");

  assert.match(page, /title="Кого смотреть в Wild Rift"/);
  assert.match(page, /Разборы патчей, гайды и эфиры Wild Rift из разных стран/);
  assert.match(page, /Как устроен каталог/);
  assert.match(page, /Статистика по патчам/);
  assert.ok(page.indexOf("styles.catalogCards") < page.indexOf("styles.catalogMeta"));
  assert.match(css, /\.catalogDisclosureSummary\s*\{[^}]*display:\s*inline-flex/s);
  assert.match(css, /\.catalogDisclosureSummary:focus-visible\s*\{/);
  for (const heading of ["Патч", "Авторы", "Видео", "Чемпионы", "Мнения"]) assert.ok(page.includes(">" + heading + "<"));
  assert.match(page, /Русскоязычные авторы/);
  assert.match(page, /Подписаться ↗/);
  assert.match(page, /aria-label=\{"Подписаться на " \+ author\.name \+ " на YouTube"\}/);
  assert.doesNotMatch(page, /author\.headline|author\.invitation/);

  assert.match(css, /\.catalogCards\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /container:\s*creator-catalog\s*\/\s*inline-size/);
  assert.match(css, /@container creator-catalog \(max-width:\s*55rem\)\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.catalogDescription\s*\{[^}]*overflow-wrap:\s*anywhere/s);
  assert.match(css, /@media\s*\(max-width:\s*40rem\)/);
  assert.match(css, /\.catalogCards\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
  assert.match(css, /content:\s*attr\(data-label\)/);
  assert.match(avatar, /onError=\{\(\) => setImageFailed\(true\)\}/);
  assert.match(avatar, /const channelAvatars/);
  assert.match(patchOpinions, /CreatorAvatar from "@\/app\/guides\/CreatorAvatar"/);
  assert.doesNotMatch(patchOpinions, /const channelAvatars/);
});

test("all catalog creators have a local avatar file", () => {
  const avatar = readFileSync(new URL("./CreatorAvatar.tsx", import.meta.url), "utf8");
  const avatars = new Map(Array.from(
    avatar.matchAll(/^  ([a-z0-9]+): "(\/creator-avatars\/[a-z0-9]+\.(?:webp|jpg|png))",$/gm),
    ([, id, src]) => [id, src],
  ));
  assert.equal(avatars.size, creators.length + internationalCreators.length);
  for (const { id } of [...creators, ...internationalCreators]) {
    assert.ok(avatars.has(id), id);
    assert.ok(readFileSync(new URL("../../public" + avatars.get(id), import.meta.url)).length > 100);
  }
});


test("p0oh's fully reviewed 7.3g match analysis keeps five separate timed opinions and the original date", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author }) => author.id === "pooh");
  assert.deepEqual(entries.map(({ championSlug, sourceUrl, time, publishedDate, publishedAt }) =>
    [championSlug, sourceUrl, time, publishedDate, publishedAt]), [
    ["lucian", "https://www.youtube.com/watch?v=COWPzm1vHLk&t=288s", "4:48", "2026-12-07", null],
    ["ashe", "https://www.youtube.com/watch?v=COWPzm1vHLk&t=3213s", "53:33", "2026-12-07", null],
    ["braum", "https://www.youtube.com/watch?v=COWPzm1vHLk&t=3226s", "53:46", "2026-12-07", null],
    ["poppy", "https://www.youtube.com/watch?v=COWPzm1vHLk&t=4810s", "1:20:10", "2026-12-07", null],
    ["zed", "https://www.youtube.com/watch?v=COWPzm1vHLk&t=5701s", "1:35:01", "2026-12-07", null],
  ]);
  assert.equal(opinionStatsByPatch().find(({ version }) => version === "7.3g")?.opinions, 147);
});

test("international catalog uses sourced regions, local flags, and separate creator links", () => {
  assert.match(internationalRegionSource, /^https:\/\/wildrift\.leagueoflegends\.com\//);
  assert.deepEqual(internationalCreators.map(({ countryCode }) => countryCode), ["kr", "kr", "kr", "hk", "br", "tr"]);
  for (const { country, countryCode, channelUrl, sourceUrls } of internationalCreators) {
    assert.ok(country);
    assert.match(channelUrl, /^https:\/\/www\.youtube\.com\//);
    assert.ok(sourceUrls.length >= 2);
    assert.match(readFileSync(new URL("../../public/creator-flags/" + countryCode + ".svg", import.meta.url), "utf8"), /^<svg/);
  }
  const page = readFileSync(new URL("./creators/page.tsx", import.meta.url), "utf8");
  assert.ok(page.indexOf("Русскоязычные авторы") < page.indexOf("Зарубежные авторы"));
  assert.match(page, /регион, который автор представлял у Riot/);
});

test("catalog flags use public channel country and omit unspecified regions", async () => {
  const { creatorChannelRegions } = await import("./creator-channel-regions.js");
  assert.equal(Object.keys(creatorChannelRegions).length, 18);
  assert.equal(Object.values(creatorChannelRegions).filter(({ code }) => code === "ru").length, 13);
  for (const [id, code] of [["rebengga", "ph"], ["personazh", "ua"], ["lego", "cz"], ["dowiero", "gr"], ["sharp", "tr"]]) {
    assert.equal(creatorChannelRegions[id]?.code, code);
  }
  for (const id of ["sosa", "trak", "anlok"]) assert.equal(creatorChannelRegions[id], undefined);
  for (const [id, { code, label }] of Object.entries(creatorChannelRegions)) {
    assert.ok(creators.some((author) => author.id === id));
    assert.ok(label);
    assert.match(readFileSync(new URL("../../public/creator-flags/" + code + ".svg", import.meta.url), "utf8"), /^<svg/);
  }
  const page = readFileSync(new URL("./creators/page.tsx", import.meta.url), "utf8");
  assert.match(page, /region=\{creatorChannelRegions\[author\.id/);
});

test("Infirst’s fully reviewed 7.3g source keeps four author-attributed evaluations and its original date", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) => author.id === "infirst" && new URL(sourceUrl).searchParams.get("v") === "4ydCXEouXS0");
  assert.deepEqual(entries.map(({ championSlug, sourceUrl, time, publishedDate }) => {
    const source = new URL(sourceUrl);
    return [championSlug, source.searchParams.get("v"), time, publishedDate];
  }), [
    ["shen", "4ydCXEouXS0", "1:08", "2026-12-02"],
    ["wukong", "4ydCXEouXS0", "1:33", "2026-12-02"],
    ["darius", "4ydCXEouXS0", "3:04", "2026-12-02"],
    ["darius", "4ydCXEouXS0", "3:43", "2026-12-02"],
  ]);
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});

test("Infirst’s fully reviewed December 6 commentary keeps five contextual champion opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "infirst" && new URL(sourceUrl).searchParams.get("v") === "scFzrrJV4zw");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["ekko", "2:11", "2026-12-06", "131s"],
    ["volibear", "2:54", "2026-12-06", "174s"],
    ["shen", "8:27", "2026-12-06", "507s"],
    ["mordekaiser", "14:25", "2026-12-06", "865s"],
    ["sett", "14:49", "2026-12-06", "889s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});


test("Infirst’s fully reviewed November 29 commentary keeps five contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "infirst" && new URL(sourceUrl).searchParams.get("v") === "pJVN7c68Zi4");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["brand", "1:55", "2026-11-29", "115s"],
    ["leona", "5:08", "2026-11-29", "308s"],
    ["lissandra", "9:40", "2026-11-29", "580s"],
    ["ambessa", "14:57", "2026-11-29", "897s"],
    ["brand", "17:25", "2026-11-29", "1045s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});

test("Rebengga’s fully reviewed December 6 Master Yi guide keeps six distinct contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "rebengga" && new URL(sourceUrl).searchParams.get("v") === "7jUjsoTrWE0");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["master-yi", "0:47", "2026-12-06", "47s"],
    ["master-yi", "3:36", "2026-12-06", "216s"],
    ["master-yi", "4:26", "2026-12-06", "266s"],
    ["master-yi", "6:08", "2026-12-06", "368s"],
    ["master-yi", "7:55", "2026-12-06", "475s"],
    ["master-yi", "16:06", "2026-12-06", "966s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});


test("SOSASUMBA's December 2 stream keeps three distinct contextual 7.3g opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "sosa" && new URL(sourceUrl).searchParams.get("v") === "gWVVHGePtdA");
  const actual = entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]).sort((a, b) => Number(a[3].slice(0, -1)) - Number(b[3].slice(0, -1)));
  assert.deepEqual(actual, [
    ["yasuo", "41:21", "2026-12-02", "2481s"],
    ["ahri", "1:06:39", "2026-12-02", "3999s"],
    ["syndra", "1:51:57", "2026-12-02", "6717s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.equal(opinionsForPatch("7.3h").some(({ sourceUrl }) => sourceUrl.includes("gWVVHGePtdA")), false);
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});



test("Unfrknown's December 7 stream keeps contextual K'Sante, Ambessa and Jayce opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "unfr" && new URL(sourceUrl).searchParams.get("v") === "1NJ5JUKB-UE");
  const actual = entries.map(({ championSlug, time, publishedDate, sourceUrl }) => [
    championSlug, time, publishedDate, new URL(sourceUrl).searchParams.get("t"),
  ]);
  assert.deepEqual(actual, [
    ["ambessa", "9:48", "2026-12-07", "588s"],
    ["ambessa", "36:51", "2026-12-07", "2211s"],
    ["ksante", "1:55:58", "2026-12-07", "6958s"],
    ["jayce", "5:54:45", "2026-12-07", "21285s"],
  ]);
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.equal(opinionsForPatch("7.3h").some(({ sourceUrl }) => sourceUrl.includes("1NJ5JUKB-UE")), false);
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});


test("Rebengga’s fully reviewed December 7 stream keeps thirteen distinct contextual opinions", () => {
  const entries = opinionsForPatch("7.3g").filter(({ author, sourceUrl }) =>
    author.id === "rebengga" && new URL(sourceUrl).searchParams.get("v") === "XVwuWGc_djk");
  assert.deepEqual(entries.map(({ championSlug, time, publishedDate, publishedAt, sourceUrl }) => [
    championSlug, time, publishedDate, publishedAt, new URL(sourceUrl).searchParams.get("t"),
  ]), [
    ["reksai", "21:14", "2026-12-07", null, "1274s"],
    ["reksai", "24:50", "2026-12-07", null, "1490s"],
    ["galio", "55:08", "2026-12-07", null, "3308s"],
    ["galio", "57:07", "2026-12-07", null, "3427s"],
    ["vi", "1:07:06", "2026-12-07", null, "4026s"],
    ["kindred", "1:09:40", "2026-12-07", null, "4180s"],
    ["kindred", "1:12:59", "2026-12-07", null, "4379s"],
    ["vi", "1:15:08", "2026-12-07", null, "4508s"],
    ["kindred", "1:17:21", "2026-12-07", null, "4641s"],
    ["chogath", "1:38:08", "2026-12-07", null, "5888s"],
    ["riven", "1:41:56", "2026-12-07", null, "6116s"],
    ["vi", "1:57:59", "2026-12-07", null, "7079s"],
    ["smolder", "2:00:21", "2026-12-07", null, "7221s"],
  ]);
  const galioOpinion = entries.find(({ championSlug, time }) => championSlug === "galio" && time === "57:07");
  assert.equal(galioOpinion?.opinion, "Считает Галио естественным контрпиком для AP-ассассинов.");
  assert.ok(entries.every(({ patchVersion }) => patchVersion === "7.3g"));
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"), {
    version: "7.3g", authors: 10, videos: 29, champions: 67, opinions: 147,
  });
});

test("Emerok's Fizz advice resolves to the existing international creator", () => {
  const creator = internationalCreators.find(({ id }) => id === "emerok");
  assert.ok(creator);
  const entries = opinionsForPatch("7.3h").filter(({ author, championSlug }) => author.id === creator.id && championSlug === "fizz");
  assert.equal(entries.length, 1);
  const [entry] = entries;
  assert.equal(entry.championSlug, "fizz");
  assert.equal(entry.author.name, creator.name);
  assert.equal(entry.author.channelUrl, creator.channelUrl);
  assert.equal(entry.publishedDate, "2026-12-12");
  assert.equal(entry.publishedAt, null);
  assert.equal(entry.time, "5:01");
  assert.match(entry.opinion, /прокачивать W до максимума/);
  assert.equal(opinionsForChampion("fizz").filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, entry.sourceUrl);
  assert.deepEqual(opinionPatchesByAuthor().get(creator.id), ["7.3h"]);
});

test("KDU's Rek’Sai opinion keeps the exact date-only metadata, attribution and source", () => {
  const creator = internationalCreators.find(({ id }) => id === "kdu");
  assert.ok(creator);
  const entries = opinionsForPatch("7.3h").filter(({ author, sourceUrl }) =>
    author.id === creator.id && new URL(sourceUrl).searchParams.get("v") === "cVmNX8O_fco");
  assert.equal(entries.length, 1);
  const [entry] = entries;
  assert.deepEqual([
    entry.patchVersion, entry.championSlug, entry.author.name, entry.author.channelUrl,
    entry.publishedDate, entry.publishedAt, entry.time, entry.sourceUrl, entry.opinion,
  ], [
    "7.3h", "reksai", "KDU", creator.channelUrl, "2026-12-13", null, "57:08",
    "https://www.youtube.com/watch?v=cVmNX8O_fco&t=3428s",
    "Считает Рек’Сай на линии Барона сильной после недавнего усиления.",
  ]);
  assert.equal(opinionsForChampion("reksai").filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, entry.sourceUrl);
  assert.deepEqual(opinionPatchesByAuthor().get(creator.id), ["7.3h"]);
  assert.equal(opinionsForPatch(archivePatch).some(({ sourceUrl }) =>
    sourceUrl === entry.sourceUrl), false);
});

test("Emerok’s dated Braum support opinion remains independent of his Fizz entry and the archive", () => {
  const creator = internationalCreators.find(({ id }) => id === "emerok");
  assert.ok(creator);
  const sourceUrl = "https://www.youtube.com/watch?v=vR5ZAFLR_A8&t=532s";
  const entries = opinionsForPatch("7.3h").filter(({ sourceUrl: url }) => url === sourceUrl);
  assert.equal(entries.length, 1);
  const [entry] = entries;
  assert.deepEqual([
    entry.championSlug, entry.author.id, entry.author.channelUrl, entry.patchVersion,
    entry.publishedDate, entry.publishedAt, entry.time,
  ], ["braum", creator.id, creator.channelUrl, "7.3h", "2026-12-14", null, "8:52"]);
  assert.match(entry.opinion, /рядом со стрелком.*автоатаки.*пассивке Браума/);
  assert.match(entry.opinion, /начнёт бой.*Алистара/);
  assert.equal(opinionsForChampion("braum").filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, sourceUrl);
  assert.equal(opinionsForPatch(archivePatch).some(({ sourceUrl: url }) => url === sourceUrl), false);
});

test("KDU’s December 15 replay adds four distinct role opinions under a single original video", () => {
  const videoId = "_gcL6tXqc20";
  const creator = internationalCreators.find(({ id }) => id === "kdu");
  const fromReplay = ({ sourceUrl }) => new URL(sourceUrl).searchParams.get("v") === videoId;
  const entries = opinionsForPatch("7.3h").filter(fromReplay);
  const expected = [
    ["ezreal", 3091, "51:31", /стрелком первого тира.*соло-рейтинге/],
    ["syndra", 13783, "3:49:43", /на мид.*первого тира.*другие маги/],
    ["lee-sin", 13943, "3:52:23", /первого тира.*Ли Сина для леса/],
    ["lulu", 14201, "3:56:41", /надёжным саппортом.*недавнее усиление/],
  ];
  assert.equal(entries.length, expected.length);
  for (const [slug, seconds, time, claim] of expected) {
    const matching = entries.filter(({ championSlug }) => championSlug === slug);
    assert.equal(matching.length, 1);
    const [entry] = matching;
    assert.deepEqual([entry.author.id, entry.author.channelUrl, entry.publishedDate, entry.publishedAt, entry.time],
      ["kdu", creator.channelUrl, "2026-12-15", null, time]);
    assert.equal(entry.sourceUrl, `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`);
    assert.match(entry.opinion, claim);
    assert.equal(opinionsForChampion(slug).filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, entry.sourceUrl);
  }
  assert.equal(opinionsForPatch(archivePatch).some(fromReplay), false);
});

test("Emerok’s December 15 Kindred jungle replay is attributed once, with the observed match context", () => {
  const replay = "kkPxo6zF0UQ";
  const fromReplay = ({ sourceUrl }) => new URL(sourceUrl).searchParams.get("v") === replay;
  const creator = internationalCreators.find(({ id }) => id === "emerok");
  const rows = opinionsForPatch("7.3h").filter(fromReplay);
  assert.equal(rows.length, 1);
  const [entry] = rows;
  assert.deepEqual([
    entry.championSlug, entry.author.id, entry.author.channelUrl, entry.patchVersion,
    entry.publishedDate, entry.publishedAt, entry.time, entry.sourceUrl, entry.opinion,
  ], [
    "kindred", "emerok", creator.channelUrl, "7.3h", "2026-12-15", null, "2:42",
    "https://www.youtube.com/watch?v=kkPxo6zF0UQ&t=162s",
    "В этом матче идёт за верхней меткой Киндред, когда видит вражеского лесника внизу: рассчитывает добраться до метки первым.",
  ]);
  assert.equal(opinionsForChampion("kindred").filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, entry.sourceUrl);
  assert.equal(opinionsForPatch(archivePatch).some(fromReplay), false);
});

test("KDU’s December 17 replay contributes two distinct champion opinions", () => {
  const id = "N8nZ3zj7L9I";
  const fromReplay = ({ sourceUrl }) => new URL(sourceUrl).searchParams.get("v") === id;
  const entries = opinionsForPatch("7.3h").filter(fromReplay);
  assert.equal(entries.length, 2);
  for (const [slug, seconds, time, claim] of [
    ["malphite", 25836, "7:10:36", /танкового Малфита на Барон-линии.*допускает.*первому тиру/],
    ["leona", 26218, "7:16:58", /Леону на саппорте.*Наутилуса.*ульта быстро откатывается.*открывать бой/],
  ]) {
    const [entry] = entries.filter(({ championSlug }) => championSlug === slug);
    assert.ok(entry);
    assert.deepEqual([entry.author.id, entry.publishedDate, entry.publishedAt, entry.time],
      ["kdu", "2026-12-17", null, time]);
    assert.equal(entry.sourceUrl, `https://www.youtube.com/watch?v=${id}&t=${seconds}s`);
    assert.match(entry.opinion, claim);
    assert.equal(opinionsForChampion(slug).filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, entry.sourceUrl);
  }
  assert.equal(opinionsForPatch(archivePatch).some(fromReplay), false);
});

test("December 18 KDU and Rebengga originals stay separate and keep exact chapter links", () => {
  const targets = [
    ["skarner", "kdu", "TKBoCA3QFAA", 4702, "1:18:22", /Барон-линия.*обычной игре.*проще и сильнее Гарена/],
    ["taliyah", "kdu", "TKBoCA3QFAA", 10620, "2:57:00", /Ясуо на миде.*каменное поле.*рывком/],
    ["kassadin", "rebengga", "r_yoJNZEYCk", 4075, "1:07:55", /Кассадине.*волну у своей башни.*13-му уровню/],
    ["warwick", "rebengga", "r_yoJNZEYCk", 6265, "1:44:25", /Варвика.*танков с контролем.*Браум.*оглушением/],
  ];
  for (const [slug, author, id, seconds, time, claim] of targets) {
    const url = `https://www.youtube.com/watch?v=${id}&t=${seconds}s`;
    const rows = opinionsForPatch("7.3h").filter(row => row.sourceUrl === url);
    assert.equal(rows.length, 1);
    const [row] = rows;
    assert.deepEqual([row.championSlug, row.author.id, row.publishedDate, row.publishedAt, row.time],
      [slug, author, "2026-12-18", null, time]);
    assert.match(row.opinion, claim);
    assert.equal(opinionsForChampion(slug).filter(({ patchVersion }) => patchVersion === "7.3h")[0].sourceUrl, url);
    assert.ok(!opinionsForPatch(archivePatch).some(item => item.sourceUrl === url));
  }
});

test("Smolder has one situational 7.3h opinion with the verified source", () => {
  const rows = opinionsForChampion("smolder").filter(({ patchVersion }) => patchVersion === "7.3h");
  assert.deepEqual(rows.map(({ author, patchVersion, publishedDate, time, sourceUrl }) =>
    [author.id, patchVersion, publishedDate, time, sourceUrl]), [
    ["emerok", "7.3h", "2026-12-20", "12:52", "https://www.youtube.com/watch?v=Z_7VwZmLe9Q&t=772s"],
  ]);
  assert.match(rows[0].opinion, /ману.*спокойно разогнаться.*если бы нужно было раньше.*крит/iu);
});

test("7.3i creator opinions retain exact source dates, unique rows and champion placement", () => {
  const rows = opinionsForPatch("7.3i");
  assert.equal(rows.length, 104);
  assert.equal(new Set(rows.map(({ championSlug }) => championSlug)).size, 64);
  const expected = new Map([["JNktSnjCDb0", ["inq", "2026-12-30", 31]], ["bQRGL2NwkEU", ["inq", "2026-12-28", 2]], ["-rI3pdzU7ZA", ["inq", "2026-12-23", 8]], ["i-a8kSk8CO8", ["rebengga", "2026-12-24", 43]], ["duNoFkjz7nI", ["rebengga", "2026-12-23", 8]], ["FGgAGJSrPIQ", ["godiksan", "2026-12-23", 4]], ["ggp4AXHpcsg", ["kp4", "2026-12-23", 8]]]);
  const exact = new Set();
  const counts = new Map();
  for (const row of rows) {
    const url = new URL(row.sourceUrl);
    const id = url.searchParams.get("v");
    const [author, date] = expected.get(id);
    assert.equal(row.author.id, author);
    assert.equal(row.publishedDate, date);
    assert.match(url.searchParams.get("t"), /^\d+s$/);
    const key = row.championSlug + ":" + row.sourceUrl;
    assert.ok(!exact.has(key));
    exact.add(key);
    counts.set(id, (counts.get(id) || 0) + 1);
    assert.ok(opinionsForChampion(row.championSlug).some(item => item.patchVersion === "7.3i" && item.sourceUrl === row.sourceUrl));
    assert.ok(!opinionsForPatch("7.3h").some(item => item.sourceUrl === row.sourceUrl));
  }
  for (const [id, [, , count]] of expected) assert.equal(counts.get(id), count);
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3i"),
    { version: "7.3i", authors: 4, videos: 7, champions: 64, opinions: 104 });
});


test("INQ’s December 30 guide keeps individual role and ban recommendations at their original anchors", () => {
  const entries = opinionsForPatch("7.3i").filter(({ sourceUrl }) => new URL(sourceUrl).searchParams.get("v") === "JNktSnjCDb0");
  const expected = [["ksante",64],["shen",95],["singed",104],["riven",104],["gragas",113],["aatrox",148],["chogath",182],["jayce",189],["reksai",215],["gwen",248],["nidalee",258],["warwick",258],["rengar",272],["talon",272],["master-yi",288],["aatrox",296],["swain",343],["hwei",409],["syndra",416],["kogmaw",427],["caitlyn",457],["smolder",473],["lissandra",503],["yuumi",566],["veigar",572],["milio",572],["swain",572],["lux",572],["nocturne",602],["sylas",614],["lee-sin",621]];
  assert.deepEqual(entries.map(({ championSlug, sourceUrl }) => [championSlug, Number(new URL(sourceUrl).searchParams.get("t").slice(0, -1))]), expected);
  assert.ok(entries.every(row => row.author.id === "inq" && row.publishedDate === "2026-12-30" && row.publishedAt === null));
  assert.ok(entries.every(row => opinionsForChampion(row.championSlug).some(item => item.sourceUrl === row.sourceUrl)));
  assert.match(entries.find(row => row.championSlug === "lissandra").opinion, /ситуативным/);
});


test("INQ Garen vs Renekton and patch review use exact anchors and dates", () => {
  const expected = [["garen","bQRGL2NwkEU",1348],["renekton","bQRGL2NwkEU",178],["fizz","-rI3pdzU7ZA",94],["ezreal","-rI3pdzU7ZA",248],["kayle","-rI3pdzU7ZA",367],["milio","-rI3pdzU7ZA",409],["ziggs","-rI3pdzU7ZA",466],["seraphine","-rI3pdzU7ZA",471],["alistar","-rI3pdzU7ZA",613],["diana","-rI3pdzU7ZA",683]];
  const sourceIds = new Set(["bQRGL2NwkEU", "-rI3pdzU7ZA"]);
  const entries = opinionsForPatch("7.3i").filter(({ sourceUrl }) => sourceIds.has(new URL(sourceUrl).searchParams.get("v")));
  assert.deepEqual(entries.map(({ championSlug, sourceUrl }) => [championSlug, new URL(sourceUrl).searchParams.get("v"), Number(new URL(sourceUrl).searchParams.get("t").slice(0,-1))]), expected);
  assert.ok(entries.every(row => row.author.id === "inq" && row.publishedAt === null));
  assert.match(entries[0].opinion, /условным контрпиком.*пережить первые уровни/);
  assert.match(entries[1].opinion, /ранних разменах.*не рисковать дайвом/);
});
