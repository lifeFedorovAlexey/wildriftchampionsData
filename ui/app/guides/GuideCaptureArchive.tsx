import Image from "next/image";
import Link from "next/link";
import { countUnverifiedCaptureSlots } from "./capture-icon-counts";
import { resolveRankedGuideEntity } from "./ranked-guide-icons";

import styles from "./capture-archive.module.css";

export type CaptureSlotSummary = { candidates: number; total: number };

export type GuideCaptureBuild = {
  place: number | null;
  popularity: number | null;
  winRatePct: number | null;
  status: string;
  itemSlots: CaptureSlotSummary;
  runeSlots: CaptureSlotSummary;
  summonerSpellSlots: CaptureSlotSummary;
  verifiedIcons: GuideCaptureVerifiedIcon[];
};

export type GuideCaptureVerifiedIcon = {
  kind: string;
  slot: number;
  label: string;
  id?: string;
  imageUrl: string | null;
  provenance: string;
};

type CaptureIconCatalog = Record<string, { name?: string | null; imageUrl?: string | null }>;
type CaptureIconCatalogs = {
  items?: CaptureIconCatalog;
  runes?: CaptureIconCatalog;
  summonerSpells?: CaptureIconCatalog;
};

export type GuideCaptureGroup = {
  tab: string;
  buildCount: number;
  missing: number[];
  reason: string | null;
  visibleText: string | null;
  statusEvidenceCount: number;
  unverifiedShort: boolean;
  rows: GuideCaptureBuild[];
};

export type GuideCaptureRole = {
  championSlug: string;
  role: string;
  status: string;
  matchPatch: string | null;
  period: string | null;
  region: string | null;
  rank: string | null;
  capturedAt: string | null;
  groups: GuideCaptureGroup[];
};

export type GuideCaptureChampion = {
  slug: string;
  name: string;
  roles: GuideCaptureRole[];
};

export type GuideCaptureArchiveData = {
  status: string;
  championCount: number;
  roleRecordCount: number;
  champions: GuideCaptureChampion[];
};

const ROLE_LABELS: Record<string, string> = {
  solo: "Соло",
  jungle: "Лес",
  mid: "Мид",
  adc: "АДК",
  support: "Саппорт",
};

const TAB_LABELS: Record<string, string> = {
  popular: "Популярное",
  top: "Лучшие игроки",
};

function roleCountLabel(count: number) {
  const mod100 = count % 100;
  if (mod100 >= 11 && mod100 <= 14) return "ролей";
  const mod10 = count % 10;
  if (mod10 === 1) return "роль";
  if (mod10 >= 2 && mod10 <= 4) return "роли";
  return "ролей";
}

function displayPercent(value: number | null) {
  return value === null ? null : `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(value)}%`;
}

function findCatalogEntry(label: string, catalog?: CaptureIconCatalog) {
  if (!catalog) return null;
  const normalizedLabel = label.trim().toLocaleLowerCase("ru-RU");
  const directKey = /^[a-z0-9-]+$/.test(normalizedLabel) ? normalizedLabel : null;
  if (directKey && catalog[directKey]) return { slug: directKey, entry: catalog[directKey] };
  const match = Object.entries(catalog).find(([, entry]) => entry.name?.trim().toLocaleLowerCase("ru-RU") === normalizedLabel);
  return match ? { slug: match[0], entry: match[1] } : null;
}

function CaptureIconLine({
  kind,
  icons,
  catalogs,
  total,
}: {
  kind: string;
  icons: GuideCaptureVerifiedIcon[];
  catalogs?: CaptureIconCatalogs;
  total: number;
}) {
  const visibleIcons = icons
    .filter((icon) => icon.kind === kind)
    .sort((left, right) => left.slot - right.slot)
    .filter((icon, index, rows) => kind !== "summonerspell"
      || rows.findIndex((candidate) => (candidate.id || candidate.label) === (icon.id || icon.label)) === index)
    .map((icon) => {
      const catalog = kind === "item" ? catalogs?.items
        : kind === "rune" ? catalogs?.runes
          : catalogs?.summonerSpells;
      const matchedEntry = findCatalogEntry(icon.label, catalog);
      const catalogIcon = kind === "item" || kind === "rune"
        ? resolveRankedGuideEntity(
          kind === "item" ? "items" : "runes",
          icon.label,
          catalog,
          undefined,
          icon.id || matchedEntry?.slug || icon.label,
        )
        : matchedEntry?.entry || null;
      const catalogImageUrl = catalogIcon?.imageUrl || null;
      const storedImageUrl = icon.imageUrl && !icon.imageUrl.startsWith("/wr-api/api/assets/")
        ? icon.imageUrl
        : null;
      return {
        key: `${icon.kind}-${icon.slot}`,
        label: catalogIcon?.name || icon.label,
        imageUrl: catalogImageUrl || storedImageUrl || icon.imageUrl || null,
      };
    })
    .filter((icon): icon is { key: string; label: string; imageUrl: string } => Boolean(icon.imageUrl));

  const unknownCount = countUnverifiedCaptureSlots(total, icons, kind);
  if (!visibleIcons.length && !unknownCount) return null;
  const label = kind === "item" ? "Предметы" : kind === "rune" ? "Руны" : "Заклинания";
  return (
    <div className={styles.iconLine} role="list" aria-label={label}>
      {visibleIcons.map((icon) => (
        <span
          className={`${styles.iconTile} ${kind === "rune" ? styles.runeTile : ""}`}
          key={icon.key}
          role="listitem"
          title={icon.label}
        >
          <Image src={icon.imageUrl} alt={icon.label} width={48} height={48} unoptimized loading="lazy" />
        </span>
      ))}
      {unknownCount ? <span className={styles.unknownSlot}>Неизвестно: {unknownCount}</span> : null}
    </div>
  );
}

function CaptureBuild({ build, catalogs }: { build: GuideCaptureBuild; catalogs?: CaptureIconCatalogs }) {
  return (
    <article className={styles.build}>
      {build.popularity !== null || build.winRatePct !== null ? (
        <p className={styles.buildStats}>
          {build.popularity !== null ? <>Популярность {new Intl.NumberFormat("ru-RU").format(build.popularity)}</> : null}
          {build.popularity !== null && build.winRatePct !== null ? <span aria-hidden="true"> · </span> : null}
          {build.winRatePct !== null ? <>Побед {displayPercent(build.winRatePct)}</> : null}
        </p>
      ) : null}
      <div className={styles.iconRows}>
        <CaptureIconLine kind="item" icons={build.verifiedIcons} catalogs={catalogs} total={build.itemSlots.total} />
        <div className={styles.secondaryIcons}>
          <CaptureIconLine kind="rune" icons={build.verifiedIcons} catalogs={catalogs} total={build.runeSlots.total} />
          <CaptureIconLine
            kind="summonerspell"
            icons={build.verifiedIcons}
            catalogs={catalogs}
            total={build.summonerSpellSlots.total}
          />
        </div>
      </div>
    </article>
  );
}

function CaptureGroup({ group, catalogs }: { group: GuideCaptureGroup; catalogs?: CaptureIconCatalogs }) {
  const emptyMessage = group.visibleText || (group.reason ? "Не показано" : null);
  if (!group.rows.length && !emptyMessage) return null;
  return (
    <section className={styles.group} aria-label={TAB_LABELS[group.tab] || group.tab}>
      <h4 className={styles.groupTitle}>{TAB_LABELS[group.tab] || group.tab}</h4>
      {group.rows.length ? (
        <div className={styles.buildList}>
          {group.rows.map((build) => <CaptureBuild key={`${group.tab}-${build.place}`} build={build} catalogs={catalogs} />)}
        </div>
      ) : <p className={styles.groupHint}>{emptyMessage}</p>}
    </section>
  );
}

function CaptureRoleCard({ record, defaultOpen = false, catalogs }: {
  record: GuideCaptureRole;
  defaultOpen?: boolean;
  catalogs?: CaptureIconCatalogs;
}) {
  const groups = record.groups
    .filter((group) => group.rows.length > 0 || group.visibleText || group.reason)
    .sort((left, right) => (left.tab === "popular" ? 0 : 1) - (right.tab === "popular" ? 0 : 1));
  if (!groups.length) return null;
  return (
    <details className={styles.roleCard} open={defaultOpen}>
      <summary className={styles.roleSummary}>
        <span>{ROLE_LABELS[record.role] || record.role}</span>
      </summary>
      <div className={styles.groups}>
        {groups.map((group, index) => (
          <CaptureGroup key={`${record.role}-${group.tab}-${index}`} group={group} catalogs={catalogs} />
        ))}
      </div>
    </details>
  );
}

export function GuideCaptureRoleRecords({ records, catalogs }: {
  records?: GuideCaptureRole[];
  catalogs?: CaptureIconCatalogs;
}) {
  const visibleRecords = records?.filter((record) => record.groups.some((group) => group.rows.length > 0 || group.visibleText || group.reason));
  if (!visibleRecords?.length) return null;
  const preferredRole = visibleRecords.find((record) => record.role === "solo")?.role
    || visibleRecords.find((record) => record.role === "mid")?.role
    || visibleRecords[0].role;

  return (
    <section className={styles.section} aria-labelledby="client-capture-title">
      <h2 id="client-capture-title" className={styles.sectionTitle}>Сборки</h2>
      <div className={styles.roleList}>
        {visibleRecords.map((record) => (
          <CaptureRoleCard
            key={record.role}
            record={record}
            defaultOpen={record.role === preferredRole}
            catalogs={catalogs}
          />
        ))}
      </div>
    </section>
  );
}

export function GuideCaptureArchiveDirectory({ archive }: { archive: GuideCaptureArchiveData }) {
  return (
    <div className={styles.directory}>
      <div className={styles.championList}>
        {archive.champions.map((champion) => (
          <details key={champion.slug} className={styles.championCard}>
            <summary className={styles.championSummary}>
              <strong>{champion.name}</strong>
              <span>{champion.roles.length} {roleCountLabel(champion.roles.length)}</span>
            </summary>
            <div className={styles.championContent}>
              <Link href={`/guides/${encodeURIComponent(champion.slug)}`} className={styles.guideLink}>
                Открыть страницу гайда
              </Link>
              <div className={styles.roleList}>
                {champion.roles.map((record) => <CaptureRoleCard key={record.role} record={record} />)}
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
