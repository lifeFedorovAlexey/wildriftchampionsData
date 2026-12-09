import assert from "node:assert/strict";
import test from "node:test";
import { archiveOpinions, archivePatch, creators, opinionPatchesByAuthor, opinionStatsByPatch, opinionsForChampion, opinionsForPatch } from "./creator-opinions.js";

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

test("only the champion's verified archival opinions are shown, with exact source links", () => {
  assert.equal(archivePatch, "7.3g");
  assert.deepEqual(opinionsForChampion("akali"), []);
  assert.equal(new Set(archiveOpinions.map(([slug, author]) => slug + ":" + author)).size, archiveOpinions.length);
  for (const [slug, authorId, videoId, seconds, opinion] of archiveOpinions) {
    const entry = opinionsForChampion(slug).find(({ author }) => author.id === authorId);
    assert.ok(entry);
    assert.equal(entry.opinion, opinion);
    assert.equal(entry.sourceUrl, `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`);
  }
  assert.deepEqual(opinionsForChampion("garen").map(({ time }) => time), ["1:10", "4:54", "2:37"]);
});

test("patch opinions match their guides and are never copied to later patches", () => {
  const opinions = opinionsForPatch("7.3g");
  assert.equal(opinions.length, 22);
  const slugs = [...new Set(opinions.map(({ championSlug }) => championSlug))].sort();
  assert.deepEqual(slugs, ["ahri", "aurora", "braum", "garen", "irelia", "khazix", "smolder", "sylas", "twisted-fate", "vayne"]);
  for (const slug of slugs) {
    const forChampion = opinions.filter(({ championSlug }) => championSlug === slug);
    assert.equal(forChampion.length, ["ahri", "braum", "khazix", "twisted-fate"].includes(slug) ? 1 : 3);
    assert.deepEqual(forChampion, opinionsForChampion(slug));
  }
  const [stream] = opinionsForChampion("khazix");
  assert.equal(stream.author.id, "usaty");
  assert.equal(stream.sourceUrl, "https://www.youtube.com/watch?v=yrO7LGDqyl8&t=659s");
  assert.equal(stream.patchVersion, "7.3g");
  assert.equal(opinionsForChampion("twisted-fate")[0].sourceUrl, "https://www.youtube.com/watch?v=jG4tOOwtFkM&t=3881s");
  assert.equal(opinionsForChampion("ahri")[0].sourceUrl, "https://www.youtube.com/watch?v=9kbPa6H4x84&t=4903s");
  assert.equal(opinionsForChampion("braum")[0].sourceUrl, "https://www.youtube.com/watch?v=9kbPa6H4x84&t=14764s");
  const next = opinionsForPatch("7.3h");
  assert.equal(next.length, 25);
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
    assert.deepEqual(next.filter(({ author }) => author.id === authorId)
      .map(({ championSlug, sourceUrl }) => [championSlug, sourceUrl]), expected
      .map(([slug, seconds]) => [slug, `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`]));
  }
  assert.deepEqual(opinionsForPatch("7.3i"), []);
});

test("verified opinions use original publication dates and sort newest first within the patch", () => {
  for (const version of ["7.3g", "7.3h"]) {
    const entries = opinionsForPatch(version);
    assert.ok(entries.every(({ publishedAt, publishedLabel }) => publishedAt && publishedLabel));
    const timestamps = entries.map(({ publishedAt }) => Date.parse(publishedAt));
    assert.deepEqual(timestamps, [...timestamps].sort((a, b) => b - a));
  }
  const garen = opinionsForChampion("garen");
  assert.deepEqual(garen.map(({ author }) => author.id), ["kazur", "inq", "kp4"]);
  assert.ok(garen.every(({ patchVersion, publishedAt }) => patchVersion === "7.3g" && publishedAt.startsWith("2026-11-25")));
});

test("patch statistics count a source video only once across its opinions", () => {
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3g"),
    { version: "7.3g", authors: 5, videos: 6, champions: 10, opinions: 22 });
  assert.deepEqual(opinionStatsByPatch().find(({ version }) => version === "7.3h"),
    { version: "7.3h", authors: 4, videos: 4, champions: 10, opinions: 25 });
});

test("creator badges include only versions with verified entries, newest first and without duplicates", () => {
  const badges = opinionPatchesByAuthor();
  assert.deepEqual(badges.get("inq"), ["7.3h", "7.3g"]);
  assert.deepEqual(badges.get("kp4"), ["7.3g"]);
  assert.deepEqual(badges.get("kazur"), ["7.3h", "7.3g"]);
  assert.deepEqual(badges.get("personazh"), ["7.3h"]);
  assert.deepEqual(badges.get("rebengga"), ["7.3h"]);
  assert.equal(badges.has("infirst"), false);
});
