"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FaChevronDown, FaRegClock } from "react-icons/fa6";

import PageWrapper from "@/components/PageWrapper";
import StatsFilters from "@/components/StatsFilters";
import styles from "./WinratesClient.module.css";
import WinratesTable from "./WinratesTable";
import type { WinrateRow, WinratesRowsBySlice } from "./types";
import VirtualAssistant, { type AssistantNewsItem } from "@/components/virtual-assistant";
import {
  nextSortState,
  sortPreparedRows,
} from "./winrates-lib.js";

type RankKey = "diamondPlus" | "masterPlus" | "king" | "peak" | "overall";
type LaneKey = "top" | "jungle" | "mid" | "adc" | "support";

const NoelPreview = dynamic(() => import("@/components/virtual-assistant/NoelPreview"), { ssr: false });

function NoelSlot() {
  const value = useSearchParams().get("noel");
  if (!value || !/^[1-5]$/.test(value)) return null;
  return <NoelPreview key={value} initial={Number(value)} />;
}

type SortState =
  | {
      column: "winRate" | "pickRate" | "banRate" | "strengthLevel";
      dir: "asc" | "desc";
    }
  | { column: null; dir: null };

function WinratesContent({
  inlineNews,
  rows,
  sort,
  onSort,
  formattedUpdatedAt,
  formattedSourceStatsDate,
  rankKey,
  onRankChange,
  laneKey,
  onLaneChange,
}: {
  inlineNews?: AssistantNewsItem[];
  rows: WinrateRow[];
  sort: SortState;
  onSort: (column: "winRate" | "pickRate" | "banRate" | "strengthLevel") => void;
  formattedUpdatedAt: string | null;
  formattedSourceStatsDate: string | null;
  rankKey: RankKey;
  onRankChange: (key: string) => void;
  laneKey: LaneKey;
  onLaneChange: (key: string) => void;
}) {
  return (
    <div className={styles.shell}>
      <section className={styles.filtersPanel}>
        {inlineNews && <NoelSlot />}
        <div className={styles.filterSection}>
          <StatsFilters
            rankValue={rankKey}
            onRankChange={onRankChange}
            laneValue={laneKey}
            onLaneChange={onLaneChange}
            compact
          />
        </div>
      </section>

      <section className={styles.tableFrame}>
        <h2 className="sr-only">Сводная таблица</h2>
        <div className={styles.tableTools}>
          {formattedUpdatedAt || formattedSourceStatsDate ? (
            <details className={styles.tableMeta}>
              <summary data-snow="edge">
                <FaRegClock aria-hidden="true" />
                <span className="sr-only">{formattedSourceStatsDate ? "Данные за " : "Обновлено "}</span>
                {formattedSourceStatsDate ?? formattedUpdatedAt}
                <FaChevronDown aria-hidden="true" />
              </summary>
              <div>
                {formattedSourceStatsDate && <span>Данные за {formattedSourceStatsDate}</span>}
                {formattedUpdatedAt && <span>Обновлено {formattedUpdatedAt} МСК</span>}
              </div>
            </details>
          ) : null}
          {inlineNews && <VirtualAssistant inline news={inlineNews} />}
        </div>

        <WinratesTable
          rows={rows}
          sort={sort}
          onSort={onSort}
        />
      </section>
    </div>
  );
}

export default function WinratesClient({
  rowsBySlice,
  maxRowCount,
  error,
  updatedAt,
  sourceStatsDate,
  assistantNews,
  embedded = false,
}: {
  rowsBySlice: WinratesRowsBySlice;
  maxRowCount: number;
  error: string | null;
  updatedAt: string | null;
  sourceStatsDate: string | null;
  assistantNews: AssistantNewsItem[];
  embedded?: boolean;
}) {
  const [rankKey, setRankKey] = useState<RankKey>("diamondPlus");
  const [laneKey, setLaneKey] = useState<LaneKey>("top");
  const [sort, setSort] = useState<SortState>({
    column: "winRate",
    dir: "desc",
  });
  void maxRowCount;

  const sliceKey = `${rankKey}|${laneKey}`;
  const rows = useMemo(() => {
    return sortPreparedRows(rowsBySlice[sliceKey] || [], sort) as WinrateRow[];
  }, [rowsBySlice, sliceKey, sort]);

  const formattedUpdatedAt = useMemo(() => {
    if (!updatedAt) return null;

    const date = new Date(updatedAt);
    if (Number.isNaN(date.getTime())) return null;

    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Moscow",
    }).format(date);
  }, [updatedAt]);

  const formattedSourceStatsDate = useMemo(() => {
    if (!sourceStatsDate) return null;
    const match = sourceStatsDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match ? `${match[3]}.${match[2]}.${match[1]}` : sourceStatsDate;
  }, [sourceStatsDate]);

  const onRankChange = (key: string) => setRankKey(key as RankKey);
  const onLaneChange = (key: string) => setLaneKey(key as LaneKey);
  const onSort = (column: "winRate" | "pickRate" | "banRate" | "strengthLevel") => {
    setSort((prev) => nextSortState(prev, column) as SortState);
  };

  if (error) {
    return (
      <>
        <div className={styles.errorBox}>{error}</div>
        <VirtualAssistant news={assistantNews} />
      </>
    );
  }

  const content = (
    <WinratesContent
      inlineNews={embedded ? assistantNews : undefined}
      rows={rows}
      sort={sort}
      onSort={onSort}
      formattedUpdatedAt={formattedUpdatedAt}
      formattedSourceStatsDate={formattedSourceStatsDate}
      rankKey={rankKey}
      onRankChange={onRankChange}
      laneKey={laneKey}
      onLaneChange={onLaneChange}
    />
  );

  if (embedded) return content;

  return (
    <>
      <PageWrapper
        title="Винрейты, пики и баны чемпионов Wild Rift"
        paragraphs={[
          "Смотри актуальную силу чемпионов по линиям и рангам: винрейт, пикрейт, банрейт и итоговый тир на одном экране.",
        ]}
      >
        {content}
      </PageWrapper>
      <VirtualAssistant news={assistantNews} />
    </>
  );
}
