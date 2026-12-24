"use client";

import { useMemo, useState } from "react";
import LaneFilter, { type LaneKey } from "@/components/LaneFilter";
import ChampionAvatar from "@/components/ui/ChampionAvatar";
import SearchField from "@/components/ui/SearchField";
import guideShared from "@/shared/guides-shared.js";
import GuideBuildStatus from "./GuideBuildStatus.js";

import { compareLatestBalancePatch } from "./guide-catalog-changes.js";
import styles from "./index.module.css";

const {
  normalizeGuideText,
  toGuideLaneKey,
  localizeGuideLane,
} = guideShared;

type GuideListItem = {
  slug: string;
  name: string;
  localizedName?: string | null;
  hasGuide?: boolean;
  title?: string | null;
  iconUrl?: string | null;
  patch?: string | null;
  buildStatus?: string;
  lastBalancePatch: string | null;
  tier?: string | null;
  recommendedRole?: string | null;
  roles: string[];
  availableLanes?: LaneKey[];
  laneKeys?: LaneKey[];
  buildCount: number;
};

const normalize = normalizeGuideText;

const LANE_FILTER_OPTIONS: ReadonlyArray<{ key: LaneKey; label: string }> = [
  { key: "top", label: "Барон" },
  { key: "jungle", label: "Лес" },
  { key: "mid", label: "Мид" },
  { key: "adc", label: "Дракон" },
  { key: "support", label: "Саппорт" },
];

const LANE_SORT_ORDER: Record<string, number> = {
  top: 0,
  jungle: 1,
  mid: 2,
  adc: 3,
  support: 4,
};

const TIER_SORT_ORDER: Record<string, number> = {
  "s+": 0,
  s: 1,
  "a+": 2,
  a: 3,
  "b+": 4,
  b: 5,
  "c+": 6,
  c: 7,
  "d+": 8,
  d: 9,
};

function getLaneKeys(item: GuideListItem): LaneKey[] {
  if (Array.isArray(item.laneKeys) && item.laneKeys.length) {
    return Array.from(new Set(item.laneKeys));
  }

  if (Array.isArray(item.availableLanes) && item.availableLanes.length) {
    return Array.from(new Set(item.availableLanes));
  }

  const directKeys = [
    ...item.roles.map((role) => toGuideLaneKey(role) as LaneKey | null),
    toGuideLaneKey(item.recommendedRole || "") as LaneKey | null,
  ].filter(Boolean) as LaneKey[];

  if (directKeys.length) {
    return Array.from(new Set(directKeys));
  }

  return [];
}

function getPrimaryLaneKey(item: GuideListItem): LaneKey | null {
  return getLaneKeys(item)[0] || null;
}

function getDisplayLanes(item: GuideListItem) {
  const laneLabels = getLaneKeys(item)
    .map((laneKey) => localizeGuideLane(laneKey))
    .filter(Boolean);

  if (laneLabels.length) {
    return Array.from(new Set(laneLabels));
  }

  const fallbackLane = localizeGuideLane(item.recommendedRole || "");
  return fallbackLane ? [fallbackLane] : [];
}

function getTierSortValue(tier?: string | null) {
  const normalized = normalize(String(tier || ""));
  if (!normalized) return 99;
  return TIER_SORT_ORDER[normalized] ?? 50;
}

export default function GuidesIndexClient({
  items,
  latestPatch,
}: {
  items: GuideListItem[];
  latestPatch: string | null;
}) {
  const [query, setQuery] = useState("");
  const [laneFilter, setLaneFilter] = useState<"all" | LaneKey>("all");
  const [sortBy, setSortBy] = useState<"role" | "balancePatch">("role");

  const filteredItems = useMemo(() => {
    const needle = normalize(query);
    return items
      .filter((item) => {
        const laneKeys = getLaneKeys(item);
        if (laneFilter !== "all" && !laneKeys.includes(laneFilter)) {
          return false;
        }

        if (!needle) {
          return true;
        }

        const roles = getDisplayLanes(item);
        const haystack = [
          item.name,
          item.localizedName || "",
          item.title || "",
          item.slug,
          roles.join(" "),
          item.recommendedRole || "",
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(needle);
      })
      .slice()
      .sort((left, right) => {
        if (sortBy === "balancePatch") {
          const patchOrder = compareLatestBalancePatch(left.lastBalancePatch, right.lastBalancePatch);
          if (patchOrder) return patchOrder;
        }

        const leftLane = laneFilter === "all" ? getPrimaryLaneKey(left) : laneFilter;
        const rightLane = laneFilter === "all" ? getPrimaryLaneKey(right) : laneFilter;
        const leftLaneOrder = leftLane ? (LANE_SORT_ORDER[leftLane] ?? 99) : 99;
        const rightLaneOrder = rightLane ? (LANE_SORT_ORDER[rightLane] ?? 99) : 99;
        if (leftLaneOrder !== rightLaneOrder) {
          return leftLaneOrder - rightLaneOrder;
        }

        const leftTier = getTierSortValue(left.tier);
        const rightTier = getTierSortValue(right.tier);
        if (leftTier !== rightTier) {
          return leftTier - rightTier;
        }

        if (left.hasGuide !== right.hasGuide) {
          return left.hasGuide ? -1 : 1;
        }

        return (left.localizedName || left.name).localeCompare(right.localizedName || right.name, "ru");
      });
  }, [items, laneFilter, query, sortBy]);

  return (
    <section className={styles.page}>
      <div className={styles.searchWrap}>
        <SearchField
          className={styles.search}
          value={query}
          onChange={setQuery}
          placeholder="Найти чемпиона или роль"
          ariaLabel="Поиск по гайдам"
        />

        <div className={styles.filtersRow}>
          <LaneFilter
            value={laneFilter}
            onChange={(key) => setLaneFilter(key === laneFilter ? "all" : key)}
            options={LANE_FILTER_OPTIONS}
          />
          <label className={styles.sortLabel}>
            Сортировка
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value === "balancePatch" ? "balancePatch" : "role")}
            >
              <option value="role">По роли</option>
              <option value="balancePatch">Сначала свежие правки</option>
            </select>
          </label>
        </div>

        <div className={styles.meta}>
          {filteredItems.length} из {items.length}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredItems.map((item) => {
        const lanes = getDisplayLanes(item).slice(0, 2);
        const cardClassName = `${styles.card} ${item.hasGuide === false ? styles.cardDisabled : ""}`;

          const content = (
            <>
              <div className={styles.cardTop}>
                <ChampionAvatar
                  name={item.name}
                  src={item.iconUrl}
                  mobileSize={48}
                  desktopSize={48}
                  mobileRadius={12}
                  desktopRadius={12}
                  className={styles.icon}
                  fallbackClassName={styles.iconFallback}
                />

                <div className={styles.titleWrap}>
                  <h2 className={styles.name}>{item.name}</h2>
                  {item.title ? <p className={styles.title}>{item.title}</p> : null}
                </div>
              </div>

                <div className={styles.cardBottom}>
                  <div className={styles.roleRow}>
                  {lanes.map((lane) => (
                    <span key={`${item.slug}-${lane}`} className={styles.roleChip}>
                      {lane}
                    </span>
                  ))}
                  </div>

                <div className={styles.stats}>
                  {item.lastBalancePatch ? (
                    <div className={`${styles.stat} ${item.lastBalancePatch === latestPatch ? styles.latestBalance : ""}`}
                      title="Последнее изменение чемпиона, не считая отдельных игровых режимов">
                      <span className={styles.statLabel}>{item.lastBalancePatch === latestPatch ? "Новое ·" : "Правки"}</span>
                      <strong className={styles.statValue}>{item.lastBalancePatch}</strong>
                    </div>
                  ) : null}

                  {item.patch ? (
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>Патч записи</span>
                      <strong className={styles.statValue}>{item.patch}</strong>
                    </div>
                  ) : null}

                  <GuideBuildStatus
                    status={item.buildStatus}
                    className={styles.stat}
                    labelClassName={styles.statLabel}
                    valueClassName={styles.statValue}
                  />
                </div>
              </div>
            </>
          );

          if (item.hasGuide === false) {
            return (
              <div key={item.slug} className={cardClassName} aria-disabled="true">
                {content}
              </div>
            );
          }

          return (
            <a key={item.slug} className={cardClassName} href={`/guides/${item.slug}`}>
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}
