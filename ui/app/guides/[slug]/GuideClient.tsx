"use client";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import GuideCounters, { hasCounterGuide } from "./GuideCounters";
import ChampionAvatar from "@/components/ui/ChampionAvatar";
import { ensureLocalAssetSrc } from "@/lib/asset-safety";
import { resolveRankedGuideEntity } from "../ranked-guide-icons";
import guideShared from "@/shared/guides-shared.js";

import styles from "./page.module.css";
import { ApprovedGuide, getApprovedGuide, GuideLevels } from "./GuideRevision";
import {
  getRankedCoreSnapshotAvailability,
  guideLaneOptions,
  mordekaiserBaronPlan,
  selectUnassignedGuideArchive,
} from "../guide-available-content.js";
import {
  currentRankedCoreSnapshotEvidence as rankedCoreSnapshotEvidence,
  currentRankedCoreSnapshots as rankedCoreSnapshots,
  getCurrentRankedRunePages,
  rankedCoreSnapshotPatch,
} from "../ranked-core-snapshots";
import { resolveGuideAbilityTooltip } from "../guide-ability-tooltip.js";
import { rankedGearNotes } from "../ranked-patch-gear.js";
import { containsRemovedRankedEntity, rankedGuideNotes } from "../ranked-patch-guide.js";
import { GUIDE_LANES, guideEditionStatus, selectAvailableGuideOption, selectGuideRole, validGuideLevels } from "../guide-role-selection.js";
import { GuideCaptureRoleRecords, type GuideCaptureRole } from "../GuideCaptureArchive";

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
  captureArchive?: GuideCaptureRole[];
  captureOnly?: boolean;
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

function localizeRank(value?: string | null) {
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
  selectedLane?: string | null,
) {
  return (
    localizeGuideLane(selectedLane || "") ||
    getVariantRoleLabel(variant) ||
    localizeGuideLane(guide.metadata.recommendedRole || "") ||
    ""
  );
}

function buildOfficialSummary(
  guide: GuideData,
  variant?: GuideVariant,
  selectedLane?: string | null,
) {
  const title = guide.champion.title || guide.official?.champion?.title || "";
  const role = getDisplayedRoleLabel(guide, variant, selectedLane);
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

export default function GuideClient({ guide, latestPatch, rankedContext, creatorOpinions, initialBaron }: {
  initialBaron?: boolean;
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
  const compactHeader = Boolean(guide.captureArchive?.length);
  const defaultLane =
    (toGuideLaneKey(
      defaultVariant?.lane ||
        (isGenericVariantTitle(defaultVariant?.title) ? "" : defaultVariant?.title || ""),
    ) || "") ||
    toGuideLaneKey(guide.metadata.recommendedRole || "") || "";
  const [preferredRank, setPreferredRank] = useState("diamond_plus");
  const [preferredLane, setPreferredLane] = useState(initialBaron ? "top" : defaultLane);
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
  const contentTabs = GUIDE_LANES.map((lane) => {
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
        ...snapshotAvailability.ranks,
      ]),
      hasArchive: archivedVariants.some((item) => laneOf(item) === lane && archiveBuildEntries(item).length > 0),
    };
  }).map((tab) => ({
    ...tab,
    available: Boolean((tab.lane === "top" && hasCounterGuide(guide.champion.slug)) ||
      tab.edition || tab.hasArchive || tab.ranks.size ||
      (tab.lane === "top" && guide.champion.slug === "mordekaiser")),
  }));
  const options = guideLaneOptions(contentTabs, rankedContext);
  const laneTabs = contentTabs.map((tab) => ({ ...tab, available: options.includes(tab.lane) }));
  const selectedLane = selectAvailableGuideOption(preferredLane, options) || "";
  const selectedTab = laneTabs.find((tab) => tab.lane === selectedLane);
  const edition = selectedTab?.edition ?? null;
  const approved = guideEditionStatus(edition?.page.reviewedPatch, latestPatch) === "current" ? edition : null;
  const availableRanks = [...(selectedTab?.ranks || [])];
  const selectedRank = selectAvailableGuideOption(
    preferredRank,
    availableRanks.filter((rank) => selectedTab?.ranks.has(rank)),
  );
  const roleVariants = selectGuideRole(archivedVariants, selectedLane, laneOf) as GuideVariant[];
  const unknownRoleVariants = selectUnassignedGuideArchive(archivedVariants, selectedLane, defaultLane, laneOf) as GuideVariant[];
  const rankedSnapshot = rankedContext[selectedLane];
  const baronPlan = selectedLane === "top" && guide.champion.slug === "mordekaiser" ? mordekaiserBaronPlan : [];
  const displayVariant = roleVariants.find((item) => item.isDefault) || roleVariants[0];
  const displayedRoleLabel = getDisplayedRoleLabel(guide, displayVariant, selectedLane);
  const heroSummary = approved?.page.heroTip || buildOfficialSummary(guide, displayVariant, selectedLane);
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

  const selectedLaneLabel = localizeGuideLane(selectedLane) || selectedLane;
  const rankedCoreSnapshot = latestPatch === rankedCoreSnapshotPatch && selectedRank === "diamond_plus" && !approved
    ? rankedCoreSnapshots.find(({ champion, lane }) => champion === guide.champion.slug && lane === selectedLane)
    : undefined;
  const rankedRunePages = rankedCoreSnapshot ? getCurrentRankedRunePages(guide.champion.slug, selectedLane) : [];
  const rankedCoreEvidenceStatus = rankedCoreSnapshot
    ? rankedCoreSnapshotEvidence[`${rankedCoreSnapshot.champion}|${rankedCoreSnapshot.lane}`] ?? "unconfirmed"
    : "unconfirmed";
  const patchNotes = rankedGuideNotes(guide.champion.slug, latestPatch);
  const gearNotes = rankedGearNotes(guide.champion.slug, selectedLane, latestPatch);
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
    <div className={`${styles.page} ${compactHeader ? styles.pageCompact : ""}`}>
      <section className={`${styles.hero} ${compactHeader ? styles.heroCompact : ""}`}>
        {heroVideoSrc && !compactHeader ? (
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
            {(!heroVideoSrc || compactHeader) && guide.champion.iconUrl ? (
              <ChampionAvatar
                name={guide.champion.name}
                src={guide.champion.iconUrl}
                shape={compactHeader ? "circle" : "square"}
                mobileSize={compactHeader ? 44 : 88}
                desktopSize={compactHeader ? 50 : 88}
                mobileRadius={compactHeader ? 22 : 22}
                desktopRadius={compactHeader ? 25 : 22}
                className={compactHeader ? styles.heroIconCompact : styles.heroIcon}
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

          {options.length ? (
            <div className={styles.variantTabs}>
              {laneTabs.filter((item) => !compactHeader || item.available).map((item) => {
                const active = item.available && selectedLane === item.lane;

                return (
                  <button
                    key={item.lane}
                    type="button"
                    onClick={() => setPreferredLane(item.lane)}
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

          {!edition && selectedRank ? (
            <div className={styles.rankFilters}>
              <div className={styles.rankFilterGroup}>
                <div className={styles.sectionEyebrow}>Ранг</div>
                <div className={styles.variantTabs}>
                  {availableRanks.map((rank) => {
                    const available = selectedTab?.ranks.has(rank);
                    const active = selectedRank === rank;
                    return (
                      <button
                        key={rank}
                        type="button"
                        onClick={() => setPreferredRank(rank)}
                        disabled={!available}
                        aria-pressed={active}
                        className={!available ? styles.variantTabDisabled : active ? styles.variantTabActive : styles.variantTab}
                      >
                        <span>{localizeRank(rank)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {!compactHeader ? <div className={styles.heroMeta}>
            {displayedRoleLabel ? (
              <div className={styles.metaPill}>
                <span className={styles.metaPillLabel}>Роль</span>
                <span className={styles.metaPillValue}>{displayedRoleLabel}</span>
              </div>
            ) : null}
            {guide.official?.difficulty ? (
              <div className={styles.metaPill}>
                <span className={styles.metaPillLabel}>Сложность</span>
                <span className={styles.metaPillValue}>{guide.official.difficulty}</span>
              </div>
            ) : null}
          </div> : null}

          {!compactHeader && heroSummary ? <p className={styles.heroBlurb}>{heroSummary}</p> : null}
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

      <GuideCounters slug={guide.champion.slug} lane={selectedLane} />
      {creatorOpinions}

      {rankedSnapshot ? (
        <section className={styles.panel} aria-labelledby="ranked-guide-snapshot">
          <h2 id="ranked-guide-snapshot" className={styles.panelTitle}>На этой роли в рейтинге</h2>
          <p className={styles.guideNote}>
            Китай · Алмаз+ · {rankedSnapshot.date.split("-").reverse().join(".")}
          </p>
          <p>Победы: {formatPercent(rankedSnapshot.winRate)} · Выбор: {formatPercent(rankedSnapshot.pickRate)}</p>
        </section>
      ) : null}

      {rankedCoreSnapshot ? (
        <section className={styles.panel} aria-labelledby="ranked-core-items">
          <h2 id="ranked-core-items" className={styles.panelTitle}>Ядра сборок: три предмета</h2>
          <p className={styles.guideNote}>
            Китай · Алмаз+ · {selectedLaneLabel} · {rankedCoreEvidenceStatus === "confirmed" ? `патч ${rankedCoreSnapshotPatch} · таблица обновлена` : "датировка источника не подтверждена · дата записи в каталоге"} <time dateTime={rankedCoreSnapshot.date}>{rankedCoreSnapshot.date.slice(8, 10)}.{rankedCoreSnapshot.date.slice(5, 7)}.{rankedCoreSnapshot.date.slice(0, 4)}</time>
          </p>
          <dl className={styles.rankedPatchGuide}>
            {rankedCoreSnapshot.cores.map(([pickRate, items, itemSlugs]) => {
              const names = items.split(" + ");
              return (
                <div key={items}>
                  <dt>{pickRate} выбора</dt>
                  <dd>
                    <span className={styles.rankedCoreItems}>
                      {names.map((name, index) => {
                        const item = resolveRankedGuideEntity(
                          "items", name, itemDict, undefined, itemSlugs?.[index],
                        );
                        return (
                          <span key={name} className={styles.rankedCoreItem}>
                            <GuideAssetImage
                              scope="GuideClient.rankedCoreItem"
                              src={item.imageUrl}
                              alt=""
                              width={24}
                              height={24}
                              className={styles.rankedCoreItemIcon}
                            />
                            <span>{item.name}</span>
                          </span>
                        );
                      })}
                    </span>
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
                        const rune = resolveRankedGuideEntity("runes", name, runeDict, undefined);
                        return (
                          <span key={name} className={styles.rankedCoreItem}>
                            <GuideAssetImage
                              scope="GuideClient.rankedRune"
                              src={rune.imageUrl}
                              alt=""
                              width={24}
                              height={24}
                              className={styles.rankedCoreItemIcon}
                            />
                            <span>{rune.name}</span>
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={styles.guideNote}>Доли рун посчитаны отдельно. Они не показывают, что эти руны игрались с конкретной тройкой предметов.</p>
            </>
          ) : null}
          <p className={styles.guideNote}>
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
      {[...(archive ? [{title: "Архив: сборки этой роли", bundles: guideVariantBundles}] : []),
        ...(archiveUnknown ? [{title: "Архив: роль сборки не указана", bundles: unassignedBundles}] : [])].map(({title, bundles}) => (
        <details key={title} className={styles.panel}>
          <summary className={styles.panelTitle}>{title}</summary>
          <p className={styles.guideNote}>Не подтверждено для текущего патча.</p>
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

      <GuideCaptureRoleRecords
        records={guide.captureArchive}
        catalogs={{ items: itemDict, runes: runeDict, summonerSpells: spellDict }}
      />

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
