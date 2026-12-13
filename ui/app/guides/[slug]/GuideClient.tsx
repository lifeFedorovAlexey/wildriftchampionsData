"use client";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ChampionAvatar from "@/components/ui/ChampionAvatar";
import { ensureLocalAssetSrc } from "@/lib/asset-safety";
import guideShared from "@/shared/guides-shared.js";

import styles from "./page.module.css";
import { ApprovedGuide, getApprovedGuide, GuideLevels } from "./GuideRevision";
import {
  getRankedCoreSnapshotAvailability,
  mordekaiserBaronPlan,
  selectUnassignedGuideArchive,
} from "../guide-available-content.js";
import {
  currentRankedCoreSnapshotEvidence as rankedCoreSnapshotEvidence,
  currentRankedCoreSnapshots as rankedCoreSnapshots,
  getCurrentRankedRunePages,
  rankedCoreSnapshotPatch,
  rankedEvidenceSlug,
} from "../ranked-core-snapshots";
import { resolveGuideAbilityTooltip } from "../guide-ability-tooltip.js";
import { rankedGearNotes } from "../ranked-patch-gear.js";
import { containsRemovedRankedEntity, rankedGuideNotes } from "../ranked-patch-guide.js";
import { GUIDE_LANES, guideEditionStatus, selectAvailableGuideOption, selectGuideRole, validGuideLevels } from "../guide-role-selection.js";

type EntityTooltip = {
  title?: string | null;
  cost?: string | null;
  stats?: string[];
  lines?: string[];
  imageUrl?: string | null;
};

type GuideEntity = {
  name: string;
  slug: string;
  imageUrl?: string | null;
  lane?: string | null;
  id?: number | null;
  kind?: string | null;
  videoUrl?: string | null;
  tooltip?: EntityTooltip | null;
};

type AbilityContent = {
  name: string;
  slug: string;
  subtitle?: string | null;
  description?: string | null;
  iconUrl?: string | null;
  videoUrl?: string | null;
};

type GuideVariant = {
  guideId: string;
  title: string;
  lane?: string | null;
  tier?: string | null;
  ownTier?: string | null;
  isDefault?: boolean;
  itemBuild: {
    starting: GuideEntity[];
    core: GuideEntity[];
    boots: GuideEntity[];
    finalBuild: GuideEntity[];
  };
  spellsAndRunes: {
    summonerSpells: GuideEntity[];
    runes: GuideEntity[];
  };
  situationalItems: Array<{ label: string; options: GuideEntity[] }>;
  situationalRunes: Array<{ label: string; options: GuideEntity[] }>;
  skillOrder: {
    quickOrder: GuideEntity[];
    rows: Array<{ name: string; slug: string; levels: number[] }>;
  };
  counters: GuideEntity[];
  synergies: GuideEntity[];
};

type RiftGgDictionaryItem = {
  slug: string;
  name: string;
  imageUrl?: string | null;
  tooltipImageUrl?: string | null;
  price?: string | null;
  effects?: string[];
  description?: string[];
};

type RiftGgMatchupEntry = {
  opponentSlug: string;
  opponent?: {
    slug: string;
    name: string;
    iconUrl?: string | null;
    roles?: string[];
  } | null;
  winRate?: number | null;
  pickRate?: number | null;
  winRateRank?: number | null;
  pickRateRank?: number | null;
};

type RiftGgBuildEntry = {
  entrySlugs: string[];
  winRate?: number | null;
  pickRate?: number | null;
  winRateRank?: number | null;
  pickRateRank?: number | null;
};

type RiftGgLaneBlock<TEntry> = {
  rank: string;
  lane: string;
  dataDate?: string | null;
  entries?: TEntry[];
  best?: RiftGgMatchupEntry[];
  worst?: RiftGgMatchupEntry[];
};

const INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT = 5;

const { localizeGuideLane, repairGuideText, toGuideLaneKey } = guideShared;

export type GuideData = {
  champion: {
    name: string;
    slug: string;
    title?: string | null;
    iconUrl?: string | null;
  };
  metadata: {
    patch?: string | null;
    recommendedRole?: string | null;
    tier?: string | null;
    blurb?: string | null;
  };
  availableGuideSlugs?: string[];
  variants?: GuideVariant[];
  buildBreakdown?: {
    featuredItems: GuideEntity[];
    paragraphs: string[];
  } | null;
  official?: {
    champion?: {
      name?: string;
      title?: string;
    };
    roles?: string[];
    difficulty?: string | null;
    heroMedia?: {
      remoteVideoUrl?: string | null;
      localVideoPath?: string | null;
    };
  };
  abilitiesRu?: AbilityContent[];
  dictionaries?: {
    items?: Record<string, GuideEntity>;
    runes?: Record<string, GuideEntity>;
    summonerSpells?: Record<string, GuideEntity>;
    abilities?: Record<string, GuideEntity>;
  };
  riftgg?: {
    source: string;
    availableRanks?: string[];
    availableLanes?: string[];
    matchups?: RiftGgLaneBlock<RiftGgMatchupEntry>[];
    coreItems?: RiftGgLaneBlock<RiftGgBuildEntry>[];
    runes?: RiftGgLaneBlock<RiftGgBuildEntry>[];
    spells?: RiftGgLaneBlock<RiftGgBuildEntry>[];
    dictionaries?: {
      items?: Record<string, RiftGgDictionaryItem>;
      runes?: Record<string, RiftGgDictionaryItem>;
      spells?: Record<string, RiftGgDictionaryItem>;
    };
  } | null;
};

function withTooltip(
  items: GuideEntity[],
  dictionary?: Record<string, GuideEntity>,
): GuideEntity[] {
  return items.map((item) => dictionary?.[item.slug] || item);
}

function formatAbilityHotkey(subtitle?: string | null) {
  const normalized = String(subtitle || "").trim().toUpperCase();

  if (normalized === "ПАССИВНОЕ") return "P";
  if (normalized === "1") return "Q";
  if (normalized === "2") return "W";
  if (normalized === "3") return "E";
  if (normalized === "4" || normalized === "АБСОЛЮТНОЕ") return "R";

  return subtitle || "";
}

function localizeRiftRank(value?: string | null) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "diamond_plus") return "Алмаз";
  if (normalized === "master_plus") return "Мастер";
  if (normalized === "challenger") return "ГМ";
  if (normalized === "super_server") return "Претендент";
  return value || "";
}

function formatPercent(value?: number | null) {
  return typeof value === "number" && Number.isFinite(value) ? `${value.toFixed(1)}%` : "—";
}

function getRiftWinRateClass(value?: number | null) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return styles.riftStatValueNeutral;
  }

  if (value > 50) return styles.riftStatValuePositive;
  if (value < 50) return styles.riftStatValueNegative;
  return styles.riftStatValueNeutral;
}

function isGenericVariantTitle(value?: string | null) {
  const normalized = String(value || "").trim().toLowerCase();
  return /^build\s*\d+$/i.test(normalized) || /^guide\s*\d+$/i.test(normalized);
}

function localizeVariantTitle(variant: GuideVariant) {
  const lane = localizeGuideLane(variant.lane || "");
  if (lane) return lane;

  if (isGenericVariantTitle(variant.title)) {
    return "";
  }

  return variant.title
    .replace(/\s+Build$/i, "")
    .replace(/^Support$/i, "Саппорт")
    .replace(/^Mid$/i, "Мид")
    .replace(/^Jungle$/i, "Лес")
    .replace(/^Baron$/i, "Барон")
    .replace(/^Duo$/i, "Дракон");
}

function getVariantRoleLabel(variant?: GuideVariant) {
  if (!variant) return "";

  const lane = localizeGuideLane(variant.lane || "");
  if (lane) return lane;

  if (isGenericVariantTitle(variant.title)) {
    return "";
  }

  return localizeVariantTitle(variant);
}

function getDisplayedRoleLabel(
  guide: GuideData,
  variant?: GuideVariant,
  selectedRiftLane?: string | null,
) {
  return (
    localizeGuideLane(selectedRiftLane || "") ||
    getVariantRoleLabel(variant) ||
    localizeGuideLane(guide.metadata.recommendedRole || "") ||
    ""
  );
}

function buildOfficialSummary(
  guide: GuideData,
  variant?: GuideVariant,
  selectedRiftLane?: string | null,
) {
  const title = guide.champion.title || guide.official?.champion?.title || "";
  const role = getDisplayedRoleLabel(guide, variant, selectedRiftLane);
  const difficulty = guide.official?.difficulty || "";
  const championName = repairGuideText(guide.champion.name);
  const championTitle = repairGuideText(title);

  return [
    championTitle ? `${championName} — ${championTitle}.` : "",
    role ? `Роль: ${role}.` : "",
    difficulty ? `Сложность освоения: ${difficulty.toLowerCase()}.` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function toRiftTooltip(item?: RiftGgDictionaryItem | null): EntityTooltip | null {
  if (!item) return null;

  const stats = item.price ? [`Стоимость: ${item.price}`] : [];
  const lines = Array.isArray(item.effects) && item.effects.length
    ? item.effects
    : Array.isArray(item.description)
      ? item.description
      : [];

  if (!stats.length && !lines.length) {
    return null;
  }

  return {
    title: repairGuideText(item.name),
    imageUrl: item.tooltipImageUrl || item.imageUrl || null,
    stats,
    lines: lines.map((line) => repairGuideText(line)),
  };
}

function GuideAssetImage({
  alt,
  className,
  height,
  scope,
  src,
  width,
}: {
  alt: string;
  className: string;
  height: number;
  scope: string;
  src?: string | null;
  width: number;
}) {
  const safeSrc = ensureLocalAssetSrc(scope, src);
  if (!safeSrc) return null;

  return (
    <Image
      src={safeSrc}
      alt={repairGuideText(alt)}
      width={width}
      height={height}
      sizes={`${width}px`}
      unoptimized={safeSrc.startsWith("/wr-api/")}
      className={className}
    />
  );
}

function HoverTooltip({
  tooltip,
  fallbackName,
}: {
  tooltip?: EntityTooltip | null;
  fallbackName: string;
}) {
  if (!tooltip) return null;

  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipTop}>
        {tooltip.imageUrl ? (
          <GuideAssetImage
            alt={tooltip.title || fallbackName}
            className={styles.tooltipImage}
            height={52}
            scope="GuideClient.tooltip"
            src={tooltip.imageUrl}
            width={52}
          />
        ) : null}

        <div className={styles.tooltipHead}>
          <div className={styles.tooltipTitle}>{repairGuideText(tooltip.title || fallbackName)}</div>
          {tooltip.cost ? <div className={styles.tooltipCost}>{repairGuideText(tooltip.cost)}</div> : null}
        </div>
      </div>

      {tooltip.stats?.length ? (
        <div className={styles.tooltipStats}>
          {tooltip.stats.map((stat) => (
            <div key={stat} className={styles.tooltipStat}>
              {repairGuideText(stat)}
            </div>
          ))}
        </div>
      ) : null}

      {tooltip.lines?.length ? (
        <div className={styles.tooltipBody}>
          {tooltip.lines.map((line) => (
            <p key={line} className={styles.tooltipLine}>
              {repairGuideText(line)}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function TooltipTrigger({
  tooltip,
  fallbackName,
  children,
}: {
  tooltip?: EntityTooltip | null;
  fallbackName: string;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  if (!tooltip) {
    return <div className={styles.tooltipTrigger}>{children}</div>;
  }

  return (
    <div
      ref={rootRef}
      className={isOpen ? styles.tooltipTriggerActive : styles.tooltipTrigger}
      onClick={() => setIsOpen((value) => !value)}
    >
      {children}
      <HoverTooltip tooltip={tooltip} fallbackName={fallbackName} />
    </div>
  );
}

function OrbCard({
  item,
  compact = false,
}: {
  item: GuideEntity;
  compact?: boolean;
}) {
  return (
    <article className={compact ? styles.orbCardCompact : styles.orbCard}>
      <TooltipTrigger tooltip={item.tooltip} fallbackName={item.name}>
        <div className={styles.orbMediaWrap}>
          {item.imageUrl ? (
            <GuideAssetImage
              alt={item.name}
              className={styles.orbMedia}
              height={56}
              scope="GuideClient.orb"
              src={item.imageUrl}
              width={56}
            />
          ) : null}
        </div>
      </TooltipTrigger>
      <div className={styles.orbName}>{repairGuideText(item.name)}</div>
      {item.lane ? <div className={styles.orbMeta}>{repairGuideText(item.lane)}</div> : null}
    </article>
  );
}

function hasItemsInSections(sections: Array<{ label: string; items: GuideEntity[] }>) {
  return sections.some((section) => section.items.length > 0);
}

function getEntityInitials(value?: string | null) {
  return String(value || "")
    .split(/[\s:-]+/)
    .map((part) => part.trim().charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function splitRiftMatchupPreview(items: RiftGgMatchupEntry[]) {
  const total = items.length;

  if (total <= INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT * 2) {
    const lowerHalfCount = Math.floor(total / 2);
    const upperHalfCount = Math.floor(total / 2);
    const hasMiddleItem = total % 2 === 1;
    const middleIndex = Math.floor(total / 2);
    const middleItem = hasMiddleItem ? items[middleIndex] : null;
    const middleGoesToBest = (middleItem?.winRate ?? 0) >= 50;

    const bestCount = upperHalfCount + (hasMiddleItem && middleGoesToBest ? 1 : 0);
    const worstCount = lowerHalfCount + (hasMiddleItem && !middleGoesToBest ? 1 : 0);

    return {
      best: items.slice(0, bestCount),
      worst: worstCount > 0 ? items.slice(total - worstCount) : [],
    };
  }

  return {
    best: items.slice(0, INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT),
    worst: items.slice(-INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT),
  };
}

function RiftBuildPanel({
  title,
  blocks,
  dictionary,
  selectedRankLabel,
  selectedLaneLabel,
}: {
  title: string;
  blocks: RiftGgLaneBlock<RiftGgBuildEntry>[];
  dictionary?: Record<string, RiftGgDictionaryItem>;
  selectedRankLabel: string;
  selectedLaneLabel: string;
}) {
  const isSpellsPanel = title === "Заклинания";
  const emptyScope = [selectedRankLabel, selectedLaneLabel].filter(Boolean).join(" / ");

  if (!blocks.length) {
    return (
      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>{title}</h2>
        <p className={styles.riftEmptyState}>
          {emptyScope
            ? `Для среза ${emptyScope} RiftGG пока не отдаёт этот блок.`
            : "RiftGG пока не отдаёт этот блок для выбранного среза."}
        </p>
      </section>
    );
  }

  return (
    <section className={styles.panel}>
      <h2 className={styles.panelTitle}>{title}</h2>
      <div className={isSpellsPanel ? styles.riftBuildRowsCompact : styles.riftBuildRows}>
        {blocks[0].entries?.slice(0, 7).map((entry, index) => (
          <article key={`${title}-${index}`} className={styles.riftBuildCard}>
            <div className={styles.riftBuildMeta}>
              {entry.winRateRank ? <div className={styles.riftRankBadge}>#{entry.winRateRank}</div> : null}
              <div className={styles.riftBuildStat}>
                <div className={styles.riftStatLabel}>Процент побед</div>
                <div className={`${styles.riftStatValue} ${getRiftWinRateClass(entry.winRate)}`}>{formatPercent(entry.winRate)}</div>
              </div>
              <div className={styles.riftBuildStat}>
                <div className={styles.riftStatLabel}>Коэффициент выбора</div>
                <div className={styles.riftStatMuted}>{formatPercent(entry.pickRate)}</div>
              </div>
            </div>
            <div className={isSpellsPanel ? styles.riftBuildItemsCompact : styles.riftBuildItems}>
              {entry.entrySlugs.map((slug) => {
                const dictItem = dictionary?.[slug];
                const entity: GuideEntity = {
                  slug,
                  name: dictItem?.name || slug,
                  imageUrl: dictItem?.imageUrl || null,
                  tooltip: toRiftTooltip(dictItem),
                };

                return (
                  <article key={`${title}-${index}-${slug}`} className={styles.riftBuildItem}>
                    <TooltipTrigger tooltip={entity.tooltip} fallbackName={entity.name}>
                      <div className={styles.riftBuildItemMedia}>
                        {entity.imageUrl ? (
                          <GuideAssetImage
                            alt={entity.name}
                            className={styles.riftBuildItemIcon}
                            height={44}
                            scope="GuideClient.riftBuild"
                            src={entity.imageUrl}
                            width={44}
                          />
                        ) : (
                          <div className={styles.riftBuildItemFallback} aria-hidden="true">
                            {getEntityInitials(entity.name)}
                          </div>
                        )}
                      </div>
                    </TooltipTrigger>
                    <div className={styles.riftBuildItemName}>{entity.name}</div>
                  </article>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RiftMatchupCompactCard({
  item,
  availableSlugSet,
}: {
  item: RiftGgMatchupEntry;
  availableSlugSet: Set<string>;
}) {
  const slug = item.opponentSlug;
  const name = item.opponent?.name || slug;
  const hasGuide = availableSlugSet.has(slug);
  const content = (
    <article className={styles.riftMatchupCard}>
      <div className={styles.riftMatchupMetaRow}>
        {item.winRateRank ? (
          <div className={styles.riftCompactRankCircle}>#{item.winRateRank}</div>
        ) : null}
        <div className={styles.riftBuildStat}>
          <div className={styles.riftStatLabel}>Процент побед</div>
          <div className={`${styles.riftStatValue} ${getRiftWinRateClass(item.winRate)}`}>
            {formatPercent(item.winRate)}
          </div>
        </div>
        <div className={styles.riftBuildStat}>
          <div className={styles.riftStatLabel}>Коэффициент выбора</div>
          <div className={styles.riftStatMuted}>{formatPercent(item.pickRate)}</div>
        </div>
      </div>
      <div className={styles.riftMatchupHead}>
        <ChampionAvatar
          name={name}
          src={item.opponent?.iconUrl || null}
          shape="circle"
          mobileSize={48}
          desktopSize={48}
        />
        <div>
          <div className={styles.riftMatchupName}>{name}</div>
          {item.opponent?.roles?.length ? (
            <div className={styles.riftMatchupLane}>{localizeGuideLane(item.opponent.roles[0])}</div>
          ) : null}
        </div>
      </div>
    </article>
  );

  return hasGuide ? (
    <a key={slug} className={styles.riftMatchupLink} href={`/guides/${slug}`}>
      {content}
    </a>
  ) : (
    <div key={slug}>{content}</div>
  );
}

function RiftMatchupsPanel({
  bestItems,
  worstItems,
  availableGuideSlugs = [],
}: {
  bestItems: RiftGgMatchupEntry[];
  worstItems: RiftGgMatchupEntry[];
  availableGuideSlugs?: string[];
}) {
  const availableSlugSet = new Set(availableGuideSlugs);
  const orderedItems = bestItems;
  const preview = splitRiftMatchupPreview(orderedItems);
  const topItems = preview.best;
  const bottomItems = preview.worst;
  const previewKey = `${bestItems.map((item) => item.opponentSlug).join(",")}::${worstItems
    .map((item) => item.opponentSlug)
    .join(",")}`;
  const [expandedPreviewKey, setExpandedPreviewKey] = useState<string | null>(null);
  const isExpanded = expandedPreviewKey === previewKey;

  if (!bestItems.length) {
    return (
      <section className={styles.panel}>
        <h2 className={styles.panelTitle}>Матчапы</h2>
        <div className={styles.sectionEyebrow}>Лучшие</div>
        <p className={styles.riftEmptyState}>Статистика отсутствует для данной позиции.</p>
        <div className={styles.sectionEyebrow}>Худшие</div>
        <p className={styles.riftEmptyState}>Статистика отсутствует для данной позиции.</p>
      </section>
    );
  }

  return (
    <section className={styles.panel}>
      <h2 className={styles.panelTitle}>Матчапы</h2>

      {isExpanded ? (
        <>
          <div className={styles.sectionEyebrow}>Лучшие</div>
          <div className={styles.riftMatchupsGrid}>
            {orderedItems.map((item) => (
              <RiftMatchupCompactCard
                key={`all-${item.opponentSlug}`}
                item={item}
                availableSlugSet={availableSlugSet}
              />
            ))}
          </div>
          <div className={styles.riftMatchupsBottomLabel}>Худшие</div>
        </>
      ) : (
        <>
          <div className={styles.sectionEyebrow}>Лучшие</div>
          <div className={styles.riftMatchupsGrid}>
            {topItems.map((item) => (
              <RiftMatchupCompactCard
                key={`top-${item.opponentSlug}`}
                item={item}
                availableSlugSet={availableSlugSet}
              />
            ))}
          </div>
          {orderedItems.length > INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT ? (
            <div className={styles.riftMatchupsDivider}>
                <button
                  type="button"
                  className={styles.riftMoreButton}
                  onClick={() => setExpandedPreviewKey(previewKey)}
                >
                  {`Весь список (${Math.max(bestItems.length, worstItems.length)})`}
                </button>
            </div>
          ) : null}
          <div className={styles.sectionEyebrow}>Худшие</div>
          <div className={styles.riftMatchupsGrid}>
            {bottomItems.map((item) => (
              <RiftMatchupCompactCard
                key={`bottom-${item.opponentSlug}`}
                item={item}
                availableSlugSet={availableSlugSet}
              />
            ))}
          </div>
        </>
      )}

      {isExpanded && orderedItems.length > INITIAL_RIFT_MATCHUPS_PREVIEW_COUNT ? (
        <div className={styles.riftPanelFooter}>
          <button
            type="button"
            className={styles.riftMoreButton}
            onClick={() =>
              setExpandedPreviewKey((value) =>
                value === previewKey ? null : previewKey,
              )
            }
          >
            {isExpanded ? "Скрыть список" : `Весь список (${Math.max(bestItems.length, worstItems.length)})`}
          </button>
        </div>
      ) : null}
    </section>
  );
}

export default function GuideClient({ guide, latestPatch, rankedContext, creatorOpinions }: {
  guide: GuideData;
  creatorOpinions?: ReactNode;
  latestPatch: string | null;
  rankedContext: Record<string, { date: string; winRate: number; pickRate: number }>;
}) {
  const variants = guide.variants?.length ? guide.variants : [];
  const defaultIndex = Math.max(
    0,
    variants.findIndex((variant) => variant.isDefault),
  );
  const defaultVariant = variants[defaultIndex] || variants[0];

  const itemDict = guide.dictionaries?.items;
  const abilityDict = guide.dictionaries?.abilities;
  const runeDict = guide.dictionaries?.runes;
  const spellDict = guide.dictionaries?.summonerSpells;
  const abilities = guide.abilitiesRu ?? [];
  const heroVideoSrc = guide.official?.heroMedia?.localVideoPath || null;
  const riftgg = guide.riftgg || null;

  const defaultRiftRank =
    riftgg?.availableRanks?.[0] ||
    riftgg?.matchups?.[0]?.rank ||
    "diamond_plus";
  const defaultRiftLane =
    (toGuideLaneKey(
      defaultVariant?.lane ||
        (isGenericVariantTitle(defaultVariant?.title) ? "" : defaultVariant?.title || ""),
    ) || "") ||
    (toGuideLaneKey(guide.metadata.recommendedRole || "") || "") ||
    riftgg?.availableLanes?.[0] ||
    "mid";
  const [preferredRiftRank, setPreferredRiftRank] = useState(defaultRiftRank);
  const [preferredRiftLane, setPreferredRiftLane] = useState(defaultRiftLane);
  const laneOf = (item: GuideVariant) => toGuideLaneKey(item.lane || item.title || "");

  const archivedVariants = variants.filter((item) =>
    !containsRemovedRankedEntity([
      ...Object.values(item.itemBuild).flat(),
      ...(item.spellsAndRunes?.runes || []),
    ].map((entry) => entry.slug)),
  );
  const archiveBuildEntries = (item: GuideVariant) => [
    ...Object.values(item.itemBuild).flat(),
    ...(item.spellsAndRunes?.runes || []),
    ...(item.spellsAndRunes?.summonerSpells || []),
  ];
  const hideRemovedStats = (blocks: RiftGgLaneBlock<RiftGgBuildEntry>[] = []) =>
    blocks.map((block) => ({
      ...block,
      entries: block.entries?.filter((entry) => !containsRemovedRankedEntity(entry.entrySlugs)),
    })).filter((block) => block.entries?.length);
  const matchups = riftgg?.matchups?.filter((block) => block.entries?.length) || [];
  const coreItems = hideRemovedStats(riftgg?.coreItems);
  const runes = hideRemovedStats(riftgg?.runes);
  const spells = riftgg?.spells?.filter((block) => block.entries?.length) || [];
  const rankBlocks = [...matchups, ...coreItems, ...runes, ...spells];

  const riftLaneTabs = GUIDE_LANES.map((lane) => {
    const snapshotAvailability = getRankedCoreSnapshotAvailability(
      rankedCoreSnapshots,
      guide.champion.slug,
      lane,
      latestPatch,
      rankedCoreSnapshotPatch,
    );
    return {
      lane,
      label: localizeGuideLane(lane),
      edition: getApprovedGuide(guide.champion.slug, lane),
      ranks: new Set([
        ...rankBlocks.filter((block) => block.lane === lane).map((block) => block.rank),
        ...snapshotAvailability.ranks,
      ]),
      hasArchive: archivedVariants.some((item) => laneOf(item) === lane && archiveBuildEntries(item).length > 0),
    };
  }).map((tab) => ({
    ...tab,
    available: Boolean(tab.edition || tab.hasArchive || tab.ranks.size ||
      (tab.lane === "top" && guide.champion.slug === "mordekaiser")),
  }));
  const selectedRiftLane = selectAvailableGuideOption(
    preferredRiftLane,
    riftLaneTabs.filter((tab) => tab.available).map((tab) => tab.lane),
  ) || defaultRiftLane;
  const selectedTab = riftLaneTabs.find((tab) => tab.lane === selectedRiftLane);
  const edition = selectedTab?.edition ?? null;
  const approved = guideEditionStatus(edition?.page.reviewedPatch, latestPatch) === "current" ? edition : null;
  const riftRanks = [...new Set([...(riftgg?.availableRanks || []), ...(selectedTab?.ranks || [])])];
  const selectedRiftRank = selectAvailableGuideOption(
    preferredRiftRank,
    riftRanks.filter((rank) => selectedTab?.ranks.has(rank)),
  );
  const pickRiftBlock = <TEntry,>(blocks: RiftGgLaneBlock<TEntry>[]) =>
    blocks.filter((block) => block.rank === selectedRiftRank && block.lane === selectedRiftLane);
  const roleVariants = selectGuideRole(archivedVariants, selectedRiftLane, laneOf) as GuideVariant[];
  const unknownRoleVariants = selectUnassignedGuideArchive(archivedVariants, selectedRiftLane, defaultRiftLane, laneOf) as GuideVariant[];
  const rankedSnapshot = rankedContext[selectedRiftLane];
  const baronPlan = selectedRiftLane === "top" && guide.champion.slug === "mordekaiser" ? mordekaiserBaronPlan : [];
  const displayVariant = roleVariants.find((item) => item.isDefault) || roleVariants[0];
  const displayedRoleLabel = getDisplayedRoleLabel(guide, displayVariant, selectedRiftLane);
  const heroSummary = approved?.page.heroTip || buildOfficialSummary(guide, displayVariant, selectedRiftLane);
  const previousLevels = displayVariant?.skillOrder?.rows?.flatMap((row) => {
    const bySlug = abilityDict?.[row.slug];
    const byOrder = displayVariant?.skillOrder.quickOrder?.find((ability) => ability.slug === row.slug);
    const i = displayVariant.skillOrder.rows.indexOf(row);
    const hotkey = ["Q", "W", "E", "R"][i];
    return hotkey ? row.levels.map((level) => ({
      level,
      key: hotkey,
      title: row.name,
      src: bySlug?.imageUrl || byOrder?.imageUrl || abilities.find((ability) => formatAbilityHotkey(ability.subtitle) === hotkey)?.iconUrl,
    })) : [];
  }).sort((a, b) => a.level - b.level) || [];
  const showPreviousLevels = validGuideLevels(previousLevels);

  const selectedMatchups = pickRiftBlock(matchups);
  const selectedCoreItems = pickRiftBlock(coreItems);
  const selectedRunes = pickRiftBlock(runes);
  const selectedSpells = pickRiftBlock(spells);
  const selectedRiftRankLabel = localizeRiftRank(selectedRiftRank);
  const selectedRiftLaneLabel = localizeGuideLane(selectedRiftLane) || selectedRiftLane;
  const rankedCoreSnapshot = latestPatch === rankedCoreSnapshotPatch && selectedRiftRank === "diamond_plus" && !approved
    ? rankedCoreSnapshots.find(({ champion, lane }) => champion === guide.champion.slug && lane === selectedRiftLane)
    : undefined;
  const rankedRunePages = rankedCoreSnapshot ? getCurrentRankedRunePages(guide.champion.slug, selectedRiftLane) : [];
  const rankedCoreEvidenceStatus = rankedCoreSnapshot
    ? rankedCoreSnapshotEvidence[`${rankedCoreSnapshot.champion}|${rankedCoreSnapshot.lane}`] ?? "unconfirmed"
    : "unconfirmed";
  const selectedMatchupEntries = selectedMatchups[0]?.entries || [];
  const bestMatchups = selectedMatchupEntries
    .slice()
    .sort((left, right) => {
      const winDelta = (right.winRate ?? -Infinity) - (left.winRate ?? -Infinity);
      if (winDelta !== 0) return winDelta;
      return (right.pickRate ?? -Infinity) - (left.pickRate ?? -Infinity);
    });
  const worstMatchups = selectedMatchupEntries
    .slice()
    .sort((left, right) => {
      const winDelta = (left.winRate ?? Infinity) - (right.winRate ?? Infinity);
      if (winDelta !== 0) return winDelta;
      return (right.pickRate ?? -Infinity) - (left.pickRate ?? -Infinity);
    });

  const patchNotes = rankedGuideNotes(guide.champion.slug, latestPatch);
  const gearNotes = rankedGearNotes(guide.champion.slug, selectedRiftLane, latestPatch);
  const createBuildBundles = (entries: GuideVariant[]) => entries.map((item, index) => {
    const buildSections = [
      {
        label: "Стартовый предмет",
        items: withTooltip(item.itemBuild.starting, itemDict),
      },
      {
        label: "Основные предметы",
        items: withTooltip(item.itemBuild.core, itemDict),
      },
      {
        label: "Ботинки",
        items: withTooltip(item.itemBuild.boots, itemDict),
      },
      {
        label: "Финальный билд",
        items: withTooltip(item.itemBuild.finalBuild, itemDict),
      },
      { label: "Руны", items: withTooltip(item.spellsAndRunes?.runes || [], runeDict) },
      { label: "Заклинания", items: withTooltip(item.spellsAndRunes?.summonerSpells || [], spellDict) },
    ];

    return {
      key: item.guideId || `variant-${index}`,
      label: localizeVariantTitle(item) || `Вариант ${index + 1}`,
      buildSections,
      hasBuilds: hasItemsInSections(buildSections),
    };
  });

  const guideVariantBundles = createBuildBundles(roleVariants);
  const unassignedBundles = createBuildBundles(unknownRoleVariants);
  const archive = !edition && guideVariantBundles.some((bundle) => bundle.hasBuilds);
  const archiveUnknown = !edition && unassignedBundles.some((bundle) => bundle.hasBuilds);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        {heroVideoSrc ? (
          <div className={styles.heroBackdrop} aria-hidden="true">
            <video
              className={styles.heroBackdropVideo}
              src={heroVideoSrc}
              poster={ensureLocalAssetSrc("GuideClient.heroPoster", guide.champion.iconUrl) || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        ) : null}

        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.heroMain}>
            {!heroVideoSrc && guide.champion.iconUrl ? (
              <ChampionAvatar
                name={guide.champion.name}
                src={guide.champion.iconUrl}
                mobileSize={88}
                desktopSize={88}
                mobileRadius={22}
                desktopRadius={22}
                className={styles.heroIcon}
              />
            ) : null}

            <div>
              <p className={styles.heroEyebrow}>Гайд по чемпиону</p>
              <h1 className={styles.heroTitle}>{guide.champion.name}</h1>
              {guide.champion.title ? (
                <p className={styles.heroSubtitle}>{guide.champion.title}</p>
              ) : null}
            </div>
          </div>

          {riftLaneTabs.length ? (
            <div className={styles.variantTabs}>
              {riftLaneTabs.map((item) => {
                const active = item.available && selectedRiftLane === item.lane;

                return (
                  <button
                    key={item.lane}
                    type="button"
                    onClick={() => setPreferredRiftLane(item.lane)}
                    disabled={!item.available}
                    className={!item.available ? styles.variantTabDisabled : active ? styles.variantTabActive : styles.variantTab}
                    aria-pressed={active}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {!edition && selectedRiftRank ? (
            <div className={styles.riftFilters}>
              <div className={styles.riftFilterGroup}>
                <div className={styles.sectionEyebrow}>Ранг</div>
                <div className={styles.variantTabs}>
                  {riftRanks.map((rank) => {
                    const available = selectedTab?.ranks.has(rank);
                    const active = selectedRiftRank === rank;
                    return (
                      <button
                        key={rank}
                        type="button"
                        onClick={() => setPreferredRiftRank(rank)}
                        disabled={!available}
                        aria-pressed={active}
                        className={!available ? styles.variantTabDisabled : active ? styles.variantTabActive : styles.variantTab}
                      >
                        <span>{localizeRiftRank(rank)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          <div className={styles.heroMeta}>
            <div className={styles.metaPill}>
              <span className={styles.metaPillLabel}>Роль</span>
              <span className={styles.metaPillValue}>
                {displayedRoleLabel || "-"}
              </span>
            </div>
            {guide.official?.difficulty ? (
              <div className={styles.metaPill}>
                <span className={styles.metaPillLabel}>Сложность</span>
                <span className={styles.metaPillValue}>{guide.official.difficulty}</span>
              </div>
            ) : null}
          </div>

          {heroSummary ? <p className={styles.heroBlurb}>{heroSummary}</p> : null}
        </div>
      </section>

      {patchNotes.length ? (
        <section className={styles.panel} aria-labelledby="ranked-patch-summary">
          <h2 id="ranked-patch-summary" className={styles.panelTitle}>Что изменилось в {latestPatch}</h2>
          <dl className={styles.rankedPatchGuide}>
            {patchNotes.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
      ) : null}

      {gearNotes.length ? (
        <section className={styles.panel} aria-labelledby="ranked-gear-summary">
          <h2 id="ranked-gear-summary" className={styles.panelTitle}>Предметы и руны в {latestPatch}</h2>
          <dl className={styles.rankedPatchGuide}>
            {gearNotes.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
      ) : null}

      {creatorOpinions}

      {rankedSnapshot ? (
        <section className={styles.panel} aria-labelledby="ranked-guide-snapshot">
          <h2 id="ranked-guide-snapshot" className={styles.panelTitle}>На этой роли в рейтинге</h2>
          <p className={styles.riftEmptyState}>
            Китай · Алмаз+ · {rankedSnapshot.date.split("-").reverse().join(".")}
          </p>
          <p>Победы: {formatPercent(rankedSnapshot.winRate)} · Выбор: {formatPercent(rankedSnapshot.pickRate)}</p>
        </section>
      ) : null}

      {rankedCoreSnapshot ? (
        <section className={styles.panel} aria-labelledby="ranked-core-items">
          <h2 id="ranked-core-items" className={styles.panelTitle}>Ядра сборок: три предмета</h2>
          <p className={styles.riftEmptyState}>
            Китай · Алмаз+ · {selectedRiftLaneLabel} · {rankedCoreEvidenceStatus === "confirmed" ? `патч ${rankedCoreSnapshotPatch} · таблица обновлена` : "датировка источника не подтверждена · дата записи в каталоге"} <time dateTime={rankedCoreSnapshot.date}>{rankedCoreSnapshot.date.slice(8, 10)}.{rankedCoreSnapshot.date.slice(5, 7)}.{rankedCoreSnapshot.date.slice(0, 4)}</time>
          </p>
          <dl className={styles.rankedPatchGuide}>
            {rankedCoreSnapshot.cores.map(([pickRate, items, itemSlugs]) => {
              const fallbackItemNames = items.split(" + ");
              return (
                <div key={items}>
                  <dt>{pickRate} выбора</dt>
                  <dd>
                    {itemSlugs?.length ? (
                      <span className={styles.rankedCoreItems}>
                        {itemSlugs.map((slug, index) => {
                          const item = slug ? guide.dictionaries?.items?.[slug] || guide.riftgg?.dictionaries?.items?.[slug] : undefined;
                          const iconSrc = item?.imageUrl ? ensureLocalAssetSrc(item.imageUrl) : null;
                          return (
                            <span key={slug || fallbackItemNames[index]} className={styles.rankedCoreItem}>
                              {iconSrc ? (
                                <Image
                                  src={iconSrc}
                                  alt=""
                                  width={24}
                                  height={24}
                                  className={styles.rankedCoreItemIcon}
                                />
                              ) : null}
                              <span>{item?.name || fallbackItemNames[index] || slug}</span>
                            </span>
                          );
                        })}
                      </span>
                    ) : items}
                  </dd>
                </div>
              );
            })}
          </dl>
          {rankedRunePages.length ? (
            <>
              <h3>Страницы рун · отдельная статистика</h3>
              <dl className={styles.rankedPatchGuide}>
                {rankedRunePages.map(([pickRate, names]) => (
                  <div key={names.join("|")}>
                    <dt>Доля выбора: {pickRate}</dt>
                    <dd className={styles.rankedCoreItems}>
                      {names.map((name) => {
                        const slug = rankedEvidenceSlug(name);
                        const rune = runeDict?.[slug] || riftgg?.dictionaries?.runes?.[slug];
                        const iconSrc = rune?.imageUrl ? ensureLocalAssetSrc(rune.imageUrl) : null;
                        return (
                          <span key={slug} className={styles.rankedCoreItem}>
                            {iconSrc ? <Image src={iconSrc} alt="" width={24} height={24} className={styles.rankedCoreItemIcon} /> : null}
                            <span>{rune?.name || name}</span>
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={styles.riftEmptyState}>Доли рун посчитаны отдельно. Они не показывают, что эти руны игрались с конкретной тройкой предметов.</p>
            </>
          ) : null}
          <p className={styles.riftEmptyState}>
            Доля выбора относится к строке источника, а не к полному билду. Порядок покупки не указан.
            Варианты из тех же предметов не дублируются, их доли не суммируются.
            {rankedCoreEvidenceStatus === "confirmed"
              ? "Источник отмечает срез как 7.3h, но не указывает, все ли матчи сыграны после выхода патча."
              : rankedCoreEvidenceStatus === "prior_pr_evidence"
                ? "Данные сохранены по принятому PR; повторная сверка источника не завершена."
                : rankedCoreEvidenceStatus === "historical_observation"
                  ? "В реестре есть историческое наблюдение; актуальность этих троек для 7.3h не подтверждена."
                  : "Актуальность этих троек для 7.3h пока не подтверждена. Данные сохранены без изменений."}{" "}
            <a href={rankedCoreSnapshot.source}>WR China Meta ↗</a>
          </p>
        </section>
      ) : null}

      {!approved && baronPlan.length ? (
        <section className={styles.panel} aria-labelledby="baron-guide-plan">
          <h2 id="baron-guide-plan" className={styles.panelTitle}>Как играть на Бароне</h2>
          <dl className={styles.rankedPatchGuide}>
            {baronPlan.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
      ) : null}

      {approved ? <ApprovedGuide guide={approved} /> : null}
      {edition && !approved ? (
        <details className={styles.panel}>
          <summary className={styles.panelTitle}>Гайд для {edition.page.reviewedPatch}</summary>
          <ApprovedGuide guide={edition} />
        </details>
      ) : null}
      {!edition && showPreviousLevels ? (
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Прокачка из прежнего гайда</h2>
          <GuideLevels levels={previousLevels} />
        </section>
      ) : null}
      {!edition && riftgg && (selectedMatchups.length || selectedCoreItems.length || selectedRunes.length || selectedSpells.length) ? (
        <details className={styles.panel}>
          <summary className={styles.panelTitle}>Прежняя статистика этой роли</summary>
          <div className={styles.topGrid}>
            <RiftMatchupsPanel
              bestItems={bestMatchups}
              worstItems={worstMatchups}
              availableGuideSlugs={guide.availableGuideSlugs}
            />
          </div>

          <div className={styles.topGrid}>
            <RiftBuildPanel
              title="Основные предметы"
              blocks={selectedCoreItems}
              dictionary={riftgg.dictionaries?.items}
              selectedRankLabel={selectedRiftRankLabel}
              selectedLaneLabel={selectedRiftLaneLabel}
            />
            <RiftBuildPanel
              title="Руны"
              blocks={selectedRunes}
              dictionary={riftgg.dictionaries?.runes}
              selectedRankLabel={selectedRiftRankLabel}
              selectedLaneLabel={selectedRiftLaneLabel}
            />
          </div>

          <RiftBuildPanel
            title="Заклинания"
            blocks={selectedSpells}
            dictionary={riftgg.dictionaries?.spells}
            selectedRankLabel={selectedRiftRankLabel}
            selectedLaneLabel={selectedRiftLaneLabel}
          />
        </details>
      ) : null}

      {[...(archive ? [{title: "Архив: сборки этой роли", bundles: guideVariantBundles}] : []),
        ...(archiveUnknown ? [{title: "Архив: роль сборки не указана", bundles: unassignedBundles}] : [])].map(({title, bundles}) => (
        <details key={title} className={styles.panel}>
          <summary className={styles.panelTitle}>{title}</summary>
          <p className={styles.riftEmptyState}>Не подтверждено для текущего патча.</p>
          <div className={styles.variantBuildList}>
            {bundles
              .filter((bundle) => bundle.hasBuilds)
              .map((bundle) => (
                <div key={bundle.key} className={styles.variantBuildBlock}>
                  <div className={styles.sectionEyebrow}>Вариант</div>
                  <h3 className={styles.variantBuildTitle}>{repairGuideText(bundle.label)}</h3>
                  <div className={styles.buildGrid}>
                    {bundle.buildSections.filter((section) => section.items.length).map((section) => (
                      <div
                        key={`${bundle.key}-${section.label}`}
                        className={
                          section.items.length > 4 ? styles.buildSectionWide : styles.buildSection
                        }
                      >
                        <div className={styles.sectionEyebrow}>
                          {repairGuideText(section.label)}
                        </div>
                        <div className={styles.orbRow}>
                          {section.items.map((item) => (
                            <OrbCard key={`${bundle.key}-${section.label}-${item.slug}`} item={item} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </details>
      ))}

      {abilities.length ? (
        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Способности</h2>
          <div className={styles.abilityCards}>
            {abilities.map((ability) => {
              const abilityDisplay = resolveGuideAbilityTooltip(ability, abilityDict?.[ability.slug], repairGuideText);
              const hotkey = formatAbilityHotkey(ability.subtitle);
              const abilityImageSrc = abilityDisplay.imageUrl;

              return (
                <article key={ability.slug} className={styles.abilityCard}>
                  <div className={styles.abilityHead}>
                    <TooltipTrigger
                      tooltip={abilityDisplay.tooltip}
                      fallbackName={ability.name}
                    >
                      <div className={styles.quickOrbWrap}>
                        {abilityImageSrc ? (
                          <GuideAssetImage
                            alt={ability.name}
                            className={styles.abilityIcon}
                            height={44}
                            scope="GuideClient.ability"
                            src={abilityImageSrc}
                            width={44}
                          />
                        ) : null}
                      </div>
                    </TooltipTrigger>
                    <div className={styles.abilityHeading}>
                      <div className={styles.abilityTitle}>{ability.name}</div>
                      {hotkey ? <div className={styles.abilityBadge}>{hotkey}</div> : null}
                    </div>
                  </div>

                  {ability.description ? (
                    <p className={styles.copyText}>{ability.description}</p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
