#!/usr/bin/env python3
"""Validate the dated Wild Rift source evidence snapshots."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ROSTER_PATH = ROOT / "snapshots" / "wildriftallstats-champions-2026-12-09.json"
MATRIX_PATH = ROOT / "coverage" / "wrchina-73h-lane-matrix-2026-12-09.json"
PROGRESS_PATH = ROOT / "coverage" / "wrchina-73h-evidence-progress-2026-12-09.json"

def load(path):
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)

roster = load(ROSTER_PATH)
matrix = load(MATRIX_PATH)
progress = load(PROGRESS_PATH)

assert roster["count"] == 144
assert len(roster["entries"]) == 144
assert len({row["slug"] for row in roster["entries"]}) == 144
assert len({row["cnHeroId"] for row in roster["entries"]}) == 144

expected_lanes = matrix["target"]["lanes"]
expected_ids = {row["slug"]: row["cnHeroId"] for row in roster["entries"]}
expected_current_rows = {("renekton", "Baron"), ("vex", "Mid")}
assert matrix["counts"]["champions"] == 144
assert len(matrix["entries"]) == 144
assert {row["slug"] for row in matrix["entries"]} == set(expected_ids)

slot_counts = {}
for champion in matrix["entries"]:
    assert champion["cnHeroId"] == expected_ids[champion["slug"]]
    cells = champion["laneChecks"]
    assert len(cells) == 5
    assert {cell["lane"] for cell in cells} == set(expected_lanes)
    for cell in cells:
        status = cell["status"]
        if status == "confirmed_current_7_3h_core_triples":
            assert (champion["slug"], cell["lane"]) in expected_current_rows
        else:
            assert cell.get("reason"), (champion["slug"], cell["lane"])
        slot_counts[status] = slot_counts.get(status, 0) + 1

assert sum(slot_counts.values()) == 144 * 5
confirmed_rows = {
    (champion["slug"], cell["lane"])
    for champion in matrix["entries"]
    for cell in champion["laneChecks"]
    if cell["status"] == "confirmed_current_7_3h_core_triples"
}
assert confirmed_rows == expected_current_rows
assert slot_counts.get("confirmed_current_7_3h_core_triples", 0) == matrix["counts"]["currentLaneSlotsConfirmed"]
assert slot_counts.get("stale_observation_only", 0) == matrix["counts"]["staleLaneObservations"]
assert slot_counts.get("skipped_previously_published", 0) == matrix["counts"]["previouslyPublishedLaneSlotsSkipped"]
assert slot_counts.get("not_confirmed_for_7_3h", 0) == matrix["counts"]["otherLaneSlotsUnconfirmed"]

accepted = progress["accepted"]
assert len(accepted) == progress["progress"]["acceptedCurrentBuildRows"]
assert len(accepted) == len(expected_current_rows)
assert {(row["slug"], row["lane"]) for row in accepted} == expected_current_rows
for row in accepted:
    assert (row["patch"], row["region"], row["rank"]) == ("7.3h", "China", "Diamond+")
    assert row["statsUpdated"] == matrix["snapshotDate"]
    assert row["dataKind"] == "three-item core combinations with exact combination usage shares; not a complete build"
    for combo in row["sourceRows"]:
        assert len(combo["itemsInSourceDisplayOrder"]) == 3
        assert len(set(combo["itemsInSourceDisplayOrder"])) == 3
        assert 0 < combo["usageSharePercent"] <= 100
        assert 0 <= combo["winRatePercent"] <= 100

assert progress["progress"]["acceptedFullSixItemFiveRuneSpellLoadouts"] == 0
assert matrix["counts"]["acceptedFullSixItemFiveRuneSpellLoadouts"] == 0
assert progress["progress"]["sourcePageReviewAccountedFor"] == 144
assert progress["progress"]["championPageQueries"] + len(progress["progress"]["alreadyPublishedChampionsSkipped"]) == 144

print(f"Validated: 144 champions, 720 lane cells, {len(accepted)} dated 7.3h core-triple rows, 0 accepted full loadouts.")
