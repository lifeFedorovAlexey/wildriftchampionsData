import assert from "node:assert/strict";
import test from "node:test";
import { championBalancePatches, compareLatestBalancePatch } from "./guide-catalog-changes.js";

const now = Date.parse("2026-12-09T18:00:00Z");
const row = (version, previews, timing) => ({
  version,
  publishedAt: "2026-12-09T12:00:00Z",
  iconPreviews: { buff: previews },
  ...timing,
});
const preview = (entitySlug, entityKind = "champion") => ({ entityKind, entitySlug });

test("takes newest published champion changes rather than row order or item changes", () => {
  const actual = championBalancePatches([
    row("7.3h", [preview("leesin"), preview("garen", "item")]),
    row("7.3g", [preview("garen"), preview("leesin")]),
    row("7.3h", [preview("garen")], {
      effectiveRegion: "GLOBAL",
      effectiveDate: "2026-12-10T10:00:00Z",
    }),
    row("7.4", [preview("irelia"), preview("leesin")], { publishedAt: "2026-12-10T12:00:00Z" }),
    row("7.2f", [preview("garen"), preview(null), preview("rek-sai", "skin")]),
  ], now);
  assert.deepEqual(Object.fromEntries(actual), { garen: "7.3g", leesin: "7.3h" });
});

test("sorts patch numbers and suffixes correctly with missing changes last", () => {
  assert.deepEqual(
    ["7.3g", "7.3", "7.3h", null, "7.10", "10.1", "7.4"].sort(compareLatestBalancePatch),
    ["10.1", "7.10", "7.4", "7.3h", "7.3g", "7.3", null],
  );
});
