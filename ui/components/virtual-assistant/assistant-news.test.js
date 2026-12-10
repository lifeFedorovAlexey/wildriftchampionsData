import assert from "node:assert/strict";
import { test } from "node:test";

import { buildAssistantNews } from "./assistant-news.js";

const now = Date.parse("2026-12-09T15:00:00Z");
const published = "2026-12-09T12:00:00Z";
const note = (version, rest = {}) => ({ version, publishedAt: published, ...rest });

test("uses the latest published Riot patch and the verified site update", () => {
  const [patch, site] = buildAssistantNews([
    note("7.3g"),
    note("7.3h"),
    note("7.4", { publishedAt: "2026-12-10T12:00:00Z" }),
    note("bogus"),
  ], now);
  assert.equal(patch.href, "/patch-notes/7.3h");
  assert.match(patch.text, /180 секунд вместо 150.*8% до 9%/);
  assert.equal(site.href, "/guides/creators");
  assert.equal(site.linkLabel, "Мнение с канала стримеров");
  assert.match(site.text, /мнения с каналов стримеров/);
});

test("summarizes real ranked changes only and never guesses a future patch", () => {
  const [patch] = buildAssistantNews([
    note("7.3i", { effectiveRegion: "GLOBAL", effectiveDate: "2026-12-10T12:00:00Z" }),
    note("7.3g", { iconPreviews: {
      buff: [
        { entityKind: "champion", entityName: "Вейн" },
        { entityKind: "champion", entityName: "Вейн" },
        { entityKind: "champion", entityName: "Эвелинн", scope: { type: "game-mode" } },
        { entityKind: "item", entityName: "Гинсу" },
      ],
    } }),
  ], now);
  assert.equal(patch.href, "/patch-notes/7.3g");
  assert.equal(patch.text, "Усилили: Вейн.");
  assert.deepEqual(buildAssistantNews([], now).map(({ label }) => label), ["На сайте"]);
});
