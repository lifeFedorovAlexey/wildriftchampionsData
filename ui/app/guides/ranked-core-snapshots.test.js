import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("active ranked core snapshot dates stay within the verified window", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const active = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const dates = [...active.matchAll(/^    date: "([^"]+)",$/gm)].map(([, date]) => date);
  assert.equal(dates.length, 38);
  assert.equal(dates.filter((date) => date === "2026-12-09").length, 18);
  assert.equal(dates.filter((date) => date === "2026-12-10").length, 20);
  assert.ok(dates.every((date) => ["2026-12-09", "2026-12-10"].includes(date)));
});

test("active ranked cores match current 7.3h or previously published coverage", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const active = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  const matrix = JSON.parse(readFileSync(new URL("../../../research/coverage/wrchina-73h-lane-matrix-2026-12-10.json", import.meta.url), "utf8"));
  const laneBySnapshot = { top: "Baron", jungle: "Jungle", mid: "Mid", adc: "Duo (ADC)", support: "Support" };
  const roleStatus = new Map(matrix.entries.flatMap((entry) => entry.laneChecks.map((cell) => [
    entry.slug + "|" + Object.entries(laneBySnapshot).find(([, label]) => label === cell.lane)?.[0],
    cell,
  ])));
  const blockPattern = /  \{\n    date: "([^"]+)",\n    champion: "([^"]+)", lane: "([^"]+)", source: "([^"]+)",\n    cores: \[\n([\s\S]*?)\n    \],\n  \},/g;
  const activeBlocks = [...active.matchAll(blockPattern)];
  const activeKeys = new Set(activeBlocks.map(([, , champion, lane]) => champion + "|" + lane));
  assert.equal(activeKeys.size, activeBlocks.length);
  assert.equal(activeBlocks.length, 38);

  const normalize = (value) => value.normalize("NFKC").toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();
  const parseRows = (coreBlock) => [...coreBlock.matchAll(/^\s+\["([^"]+)", "([^"]+)"(?:, \[[^\]]*\])?\],?$/gm)].map(([, share, items]) => ({
    share: Number.parseFloat(share.replace(",", ".").replace("%", "")),
    items: items.split(/\s+\+\s+/).map(normalize),
  }));

  for (const [, date, champion, lane, source, coreBlock] of activeBlocks) {
    const cell = roleStatus.get(champion + "|" + lane);
    assert.ok(
      cell?.status === "confirmed_current_7_3h_core_triples" || cell?.status === "skipped_previously_published",
      "active snapshot lacks current evidence: " + champion + " " + lane,
    );
    if (cell.status !== "confirmed_current_7_3h_core_triples") continue;
    assert.equal(date, cell.statsUpdated, champion + " " + lane + " source date");
    assert.equal(source, cell.sourceUrl, champion + " " + lane + " source URL");
    assert.deepEqual(
      parseRows(coreBlock),
      cell.rows.map((row) => ({
        share: row.usageSharePercent,
        items: row.itemsInSourceDisplayOrder.map(normalize),
      })),
      champion + " " + lane + " core triples",
    );
  }

  const confirmed = matrix.entries.flatMap((entry) => entry.laneChecks
    .filter((cell) => cell.status === "confirmed_current_7_3h_core_triples")
    .map((cell) => entry.slug + "|" + Object.entries(laneBySnapshot).find(([, label]) => label === cell.lane)?.[0]));
  assert.equal(confirmed.length, 34);
  for (const roleKey of confirmed) assert.ok(activeKeys.has(roleKey), "confirmed role missing active snapshot: " + roleKey);
});

test("Draven 7.3f evidence is excluded from active 7.3h guides", () => {
  const snapshots = readFileSync(new URL("./ranked-core-snapshots.ts", import.meta.url), "utf8");
  const active = snapshots.split("export const quarantinedRankedCoreSnapshots = [")[0];
  assert.doesNotMatch(active, /champion: "draven", lane: "adc"/);

  const coverage = JSON.parse(readFileSync(new URL("../../../research/coverage/wrchina-73h-lane-matrix-2026-12-10.json", import.meta.url), "utf8"));
  const draven = coverage.entries.find((entry) => entry.slug === "draven");
  const duo = draven.laneChecks.find((entry) => entry.lane === "Duo (ADC)");
  assert.equal(duo.status, "stale_observation_only");
  assert.equal(duo.observedPatch, "7.3f");
  assert.equal(duo.sourceDate, "2026-12-08");
  assert.equal(duo.pageStatsUpdatedDate, "2026-12-08");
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
  for (const [, capturedDate, sourceDate, sourcePatch, champion, lane, source] of entries) {
    assert.equal(capturedDate, "2026-12-09");
    assert.ok(sourceDate <= capturedDate);
    assert.match(source, /^https:\/\/wrchina\.gg\//);
    assert.ok(sourcePatch !== "7.3h" || sourceDate < "2026-12-09", `${champion} ${lane} has a post-release 7.3h source date`);
    const key = `${champion}|${lane}`;
    assert.equal(roleKeys.has(key), false, `duplicate quarantine role: ${key}`);
    roleKeys.add(key);
    assert.doesNotMatch(active, new RegExp('champion: "' + champion + '", lane: "' + lane + '"'));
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

  assert.equal(blockCount, 38);
  assert.equal(new Set([...snapshots.matchAll(blockPattern)].map(([, , champion]) => champion)).size, 33);
  assert.equal(totalRowCount, 112);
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
    currentLaneSlotsConfirmed: 34,
    staleLaneObservations: 104,
    previouslyPublishedLaneSlotsSkipped: 19,
    otherLaneSlotsUnconfirmed: 563,
    acceptedFullSixItemFiveRuneSpellLoadouts: 0,
  });
  const confirmed = current.entries.flatMap(({ slug, laneChecks }) => laneChecks
    .filter(({ status }) => status === "confirmed_current_7_3h_core_triples")
    .map(({ lane, statsUpdated, rank, region, rows }) => ({ slug, lane, statsUpdated, rank, region, rows })));
  assert.equal(confirmed.length, 34);
  const expectedStale = [
    ["amumu", "Jungle", "7.3f", "2026-11-26", "2026-11-26"],
    ["jhin", "Duo (ADC)", "7.3f", "2026-11-22", "2026-11-22"],
    ["morgana", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["morgana", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["aatrox", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["darius", "Baron", "7.3f", "2026-12-06", "2026-12-03"],
    ["darius", "Jungle", "7.3f", "2026-12-06", "2026-12-03"],
    ["lux", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["lux", "Support", "7.3f", "2026-12-06", "2026-12-03"],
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
    ["corki", "Duo (ADC)", "7.3f", "2026-12-09", "2026-12-09"],
    ["akshan", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["diana", "Jungle", "7.3f", "2026-12-09", "2026-12-09"],
    ["camille", "Baron", "7.3f", "2026-12-09", "2026-12-09"],
    ["leona", "Support", "7.3f", "2026-12-09", "2026-12-09"],
    ["sion", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["sett", "Baron", "7.3f", "2026-12-03", "2026-12-03"],
    ["sett", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["velkoz", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["velkoz", "Support", "7.3f", "2026-12-03", "2026-12-03"],
    ["viktor", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["taliyah", "Mid", "7.3f", "2026-12-05", "2026-12-05"],
    ["swain", "Mid", "7.3f", "2026-12-03", "2026-12-03"],
    ["talon", "Jungle", "7.3f", "2026-12-09", "2026-12-09"],
    ["shyvana", "Jungle", "7.3f", "2026-12-09", "2026-12-09"],
    ["syndra", "Mid", "7.3f", "2026-12-09", "2026-12-09"],
    ["singed", "Baron", "7.3f", "2026-12-09", "2026-12-09"],
    ["twitch", "Jungle", "7.3f", "2026-12-03", "2026-12-03"],
    ["ashe", "Duo (ADC)", "7.3f", "2026-12-08", "2026-12-08"],
    ["draven", "Duo (ADC)", "7.3f", "2026-12-08", "2026-12-08"],
    ["blitzcrank", "Support", "7.3f", "2026-12-08", "2026-12-08"],
    ["irelia", "Baron", "7.3f", "2026-12-08", "2026-12-08"],
    ["yuumi", "Support", "7.3f", "2026-12-08", "2026-12-08"],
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
  const renektonBaron = confirmed.find(({ slug, lane }) => slug === "renekton" && lane === "Baron");
  assert.deepEqual(renektonBaron.rows.map(({ usageSharePercent }) => usageSharePercent), [13.6, 12.76]);
  assert.match(renektonBaron.rows[1].note, /6.94%.*omit.*do not sum/);
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-10").length, 20);
  assert.equal(confirmed.filter(({ statsUpdated }) => statsUpdated === "2026-12-09").length, 14);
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
