"use client";

import { useId } from "react";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";

import ChampionAvatar from "@/components/ui/ChampionAvatar";
import TrendSparkline from "@/components/styled/TrendSparkline";
import type { WinrateRow } from "./types";
import styles from "./WinratesTable.module.css";
import { isNewInSlice, normalizeIconSrc } from "./winrates-lib.js";

const columns = [
  { key: "strengthLevel", label: "Тир", short: "Тир", sortBy: "тиру" },
  { key: "winRate", label: "Винрейт", short: "WR", sortBy: "винрейту" },
  { key: "pickRate", label: "Пики", short: "PR", sortBy: "пикрейту" },
  { key: "banRate", label: "Баны", short: "BR", sortBy: "банрейту" },
] as const;

function winRateColor(v: number | null) {
  if (v == null) return "inherit";
  if (v > 50) return "#50e697";
  if (v < 50) return "#ff727e";
  return "inherit";
}

function pickRateColor(v: number | null) {
  if (v == null) return "inherit";
  if (v < 3) return "#ff727e";
  return "#50e697";
}

function banRateColor(v: number | null) {
  if (v == null) return "inherit";
  if (v > 10) return "#ff727e";
  return "#50e697";
}

function formatPercentDelta(delta: number | null) {
  if (delta == null) {
    return { text: "—", color: "rgba(148, 163, 184, 0.82)" };
  }

  if (Object.is(delta, -0)) {
    delta = 0;
  }

  if (delta > 0) {
    return { text: `+${delta.toFixed(2)}%`, color: "#50e697" };
  }

  if (delta < 0) {
    return { text: `${delta.toFixed(2)}%`, color: "#ff727e" };
  }

  return { text: "0.00%", color: "rgba(148, 163, 184, 0.82)" };
}

function WinRateArea({ values }: { values: WinrateRow["winRateTrend"] }) {
  const gradient = useId();
  const points = values.flatMap((value, index) =>
    value != null && Number.isFinite(value) ? [{ value, index }] : []);
  if (points.length < 2) return null;

  const min = Math.min(...points.map((point) => point.value));
  const max = Math.max(...points.map((point) => point.value));
  const range = Math.max(max - min, 1);
  // Preserve the original day spacing and centre small changes vertically.
  const coords = points.map(({ value, index }) => ({
    x: (index / (values.length - 1)) * 94,
    y: 19 - ((value - (min + max) / 2) / range) * 24,
  }));
  // A cubic B-spline rounds daily fluctuations. Repeat the endpoints so the
  // curve still starts and ends at the observed rates.
  const first = coords[0];
  const last = coords[coords.length - 1];
  const knots = [first, ...coords, last, last];
  let line = `${first.x},${first.y}`;
  for (let i = 0; i < knots.length - 2; i++) {
    const a = knots[i], b = knots[i + 1], c = knots[i + 2];
    line += ` C${(2 * a.x + b.x) / 3},${(2 * a.y + b.y) / 3}`;
    line += ` ${(a.x + 2 * b.x) / 3},${(a.y + 2 * b.y) / 3}`;
    line += ` ${(a.x + 4 * b.x + c.x) / 6},${(a.y + 4 * b.y + c.y) / 6}`;
  }

  return (
    <span className={styles.area} aria-hidden="true">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none">
        <defs>
          <linearGradient id={gradient} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".55" />
            <stop offset=".55" stopColor="currentColor" stopOpacity=".2" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`M${line} V40 H${first.x} Z`} fill={`url(#${gradient})`}
          className={styles.areaFill} />
        <path d={`M${line}`} fill="none" stroke="currentColor" strokeWidth="1.8"
          vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <span style={{ left: last.x + "%", top: (last.y / 40) * 100 + "%" }} />
    </span>
  );
}

function MetricCell({
  value, color, trend, delta,
}: {
  value: number | null;
  color: string;
  trend?: WinrateRow["pickRateTrend"];
  delta?: number | null;
}) {
  const movement = formatPercentDelta(delta ?? null);
  return (
    <div className={styles.metricCell} style={{ color }}>
      {trend && (
        <div className={styles.metricTrendInline} style={{ color: movement.color }}>
          {delta != null && <TrendSparkline values={trend} color={movement.color} />}
          <span>{movement.text}</span>
        </div>
      )}
      <span className={styles.metric}>
        {value != null ? value.toFixed(2) + "%" : "—"}
      </span>
    </div>
  );
}

export default function WinratesTable({
  rows, sort, onSort,
}: {
  rows: WinrateRow[];
  sort: { column: string | null; dir: "asc" | "desc" | null };
  onSort: (column: (typeof columns)[number]["key"]) => void;
}) {
  const sortDescription = useId();
  const Arrow = sort.dir === "asc" ? FaCaretUp : FaCaretDown;
  return (
    <div className={styles.wrap}>
      <span id={sortDescription} className="sr-only">{sort.dir === "asc" ? "По возрастанию" : "По убыванию"}</span>
      <div className={`${styles.grid} ${styles.header}`}>
        <span className={styles.index}>#</span>
        <div className={styles.heroHeading}>
          Чемпион <span title="Изменение винрейта за 7 дней">7 дн.</span>
        </div>
        {columns.map(({ key, label, short, sortBy }) => {
          const active = sort.column === key;
          return (
            <button
              key={key}
              type="button"
              className={styles.sortable}
              onClick={() => onSort(key)}
              aria-label={`Сортировать по ${sortBy}`}
              aria-pressed={active}
              aria-describedby={active ? sortDescription : undefined}
            >
              <span className={styles.labelFull}>{label}</span>
              <span className={styles.labelShort}>{short}</span>
              {active && <Arrow aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {rows.map((row, idx) => {
        const movement = formatPercentDelta(row.winRateDelta);
        return (
          <div key={row.slug} className={`${styles.grid} ${styles.row}`} tabIndex={0}>
            <span className={styles.index}>{idx + 1}</span>
            <div className={styles.heroCell} style={{ color: movement.color }}>
              <WinRateArea values={row.winRateTrend} />
              <ChampionAvatar
                name={row.name}
                src={normalizeIconSrc(row.icon)}
                mobileSize={28}
                desktopSize={36}
                shape="circle"
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : undefined}
                className={styles.avatar}
              />
              <span className={styles.heroName} title={row.name}>{row.name}</span>
              {isNewInSlice(row) ? (
                <span className={styles.newEntry} title="Впервые в этой выборке за 7 дней">NEW</span>
              ) : (
                <span className={styles.change}>
                  <span className="sr-only">Изменение винрейта за 7 дней </span>
                  {movement.text}
                </span>
              )}
            </div>
            <span className={styles.tier} style={{ color: row.tierColor }}>{row.tierLabel}</span>
            <MetricCell value={row.winRate} color={winRateColor(row.winRate)} />
            <MetricCell value={row.pickRate} color={pickRateColor(row.pickRate)}
              trend={row.pickRateTrend} delta={row.pickRateDelta} />
            <MetricCell value={row.banRate} color={banRateColor(row.banRate)}
              trend={row.banRateTrend} delta={row.banRateDelta} />
          </div>
        );
      })}

      {!rows.length ? (
        <div className={styles.empty}>Нет данных для выбранных фильтров.</div>
      ) : null}
    </div>
  );
}
