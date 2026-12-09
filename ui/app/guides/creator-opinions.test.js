import assert from "node:assert/strict";
import test from "node:test";
import { archiveOpinions, archivePatch, creators, opinionsForChampion, opinionsForPatch } from "./creator-opinions.js";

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
  assert.deepEqual(opinionsForChampion("garen").map(({ time }) => time), ["4:54", "2:37", "1:10"]);
});

test("patch opinions match the six guides and are never copied to later patches", () => {
  const opinions = opinionsForPatch("7.3g");
  assert.equal(opinions.length, 18);
  const slugs = [...new Set(opinions.map(({ championSlug }) => championSlug))].sort();
  assert.deepEqual(slugs, ["aurora", "garen", "irelia", "smolder", "sylas", "vayne"]);
  for (const slug of slugs) {
    const forChampion = opinions.filter(({ championSlug }) => championSlug === slug);
    assert.equal(forChampion.length, 3);
    assert.deepEqual(forChampion, opinionsForChampion(slug));
  }
  const next = opinionsForPatch("7.3h");
  assert.deepEqual(next.map(({ championSlug, time }) => [championSlug, time]), [
    ["tryndamere", "1:32"], ["fizz", "3:30"], ["lulu", "5:51"], ["nocturne", "10:28"], ["reksai", "12:49"],
  ]);
  assert.ok(next.every(({ author, patchVersion }) => author.id === "inq" && patchVersion === "7.3h"));
  assert.deepEqual(next.map(({ sourceUrl }) => new URL(sourceUrl).searchParams.get("t")), [
    "92s", "210s", "351s", "628s", "769s",
  ]);
  assert.deepEqual(opinionsForPatch("7.3i"), []);
});
