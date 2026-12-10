/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { parseGuideSources } = require("./parse-wildriftfire-guide.cjs");
const expected = JSON.parse(
  fs.readFileSync(path.join(__dirname, "fixtures", "wildriftfire-guide-minimal.expected.json"), "utf8"),
);

test("offline WildRiftFire guide fixture produces the legacy parser JSON baseline", () => {
  const guideHtml = fs.readFileSync(
    path.join(__dirname, "fixtures", "wildriftfire-guide-minimal.html"),
    "utf8",
  );
  const { guide, officialData } = parseGuideSources({
    slug: "braum",
    guideHtml,
    guideUrl: "https://www.wildriftfire.com/guide/braum",
    riotHtml: null,
  });
  guide.source.fetchedAt = "<generated>";

  assert.equal(officialData, null);
  assert.equal(guide.champion.name, "Braum");
  assert.equal(guide.metadata.patch, "7.3h");
  assert.equal(guide.variants.length, 1);
  assert.equal(guide.variants[0].lane, "Baron");
  assert.equal(guide.variants[0].itemBuild.finalBuild.length, 2);
  assert.equal(guide.variants[0].spellsAndRunes.summonerSpells[0].name, "Flash");
  assert.equal(guide.variants[0].counters[0].name, "Vayne");
  assert.equal(guide.variants[0].synergies[0].name, "Jinx");

  assert.deepStrictEqual(guide, expected);
});
