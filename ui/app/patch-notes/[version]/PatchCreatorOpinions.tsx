"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import type { opinionsForPatch } from "@/app/guides/creator-opinions.js";
import {
  advanceOpinionIndex,
  isOpinionVisible,
  OPINION_CAROUSEL_INTERVAL_MS,
  shouldAutoAdvance,
} from "./patch-creator-opinion-carousel.js";
import styles from "./patch-creator-opinions.module.css";

type Opinion = ReturnType<typeof opinionsForPatch>[number];

// Images sourced from the official channels' og:image metadata, 2026-12-09.
const channelAvatars: Readonly<Record<string, string>> = {
  inq: "/creator-avatars/inq.webp",
  kp4: "/creator-avatars/kp4.webp",
  kazur: "/creator-avatars/kazur.webp",
};

function CreatorAvatar({ id, name }: { id: string; name: string }) {
  const src = channelAvatars[id];
  return src
    ? <Image src={src} alt="" width={32} height={32} className={styles.avatar} unoptimized />
    : <span aria-hidden="true" className={styles.avatar}>{name.slice(0, 2).toUpperCase()}</span>;
}

export default function PatchCreatorOpinions({ championName, entries }: { championName: string; entries?: Opinion[] }) {
  const opinions = entries ?? [];
  const [activeIndexState, setActiveIndexState] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [pointerWithin, setPointerWithin] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  // Start paused until the browser preference is known, so reduced-motion users never get an initial timer.
  const [reducedMotion, setReducedMotion] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);
  const tooltipId = useId();
  const entriesId = useId();
  const activeIndex = opinions.length
    ? ((activeIndexState % opinions.length) + opinions.length) % opinions.length
    : 0;

  const autoAdvance = shouldAutoAdvance({
    entryCount: opinions.length,
    autoEnabled,
    expanded,
    hovered: pointerWithin,
    focused: focusWithin,
    visible: documentVisible,
    reducedMotion,
  });

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () => setDocumentVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveIndexState((index) => advanceOpinionIndex(index, opinions.length));
    }, OPINION_CAROUSEL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoAdvance, opinions.length]);

  if (!opinions.length) return null;

  const multipleOpinions = opinions.length > 1;
  const patchVersion = opinions[0].patchVersion;

  function renderEntry(entry: Opinion, index: number, isExpanded: boolean) {
    const isVisible = isOpinionVisible(index, activeIndex, isExpanded);
    return (
      <li
        key={`${entry.author.id}-${entry.sourceUrl}`}
        className={`${styles.entry} ${isVisible ? "" : styles.entryHidden}`}
        aria-hidden={!isVisible}
      >
        <CreatorAvatar id={entry.author.id} name={entry.author.name} />
        <div className={styles.byline}>
          <a
            href={entry.author.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.author}
            tabIndex={isVisible ? undefined : -1}
          >
            {entry.author.name}
          </a>
          {entry.publishedAt && <time dateTime={entry.publishedAt}>{entry.publishedLabel}</time>}
          <a
            href={entry.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
            aria-label={`Мнение ${entry.author.name} о чемпионе ${championName} на ${entry.time} · ${entry.platform}`}
            tabIndex={isVisible ? undefined : -1}
          >
            Смотреть · {entry.time} ↗
          </a>
        </div>
        <p>{entry.opinion}</p>
      </li>
    );
  }

  function handlePanelKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && infoOpen) {
      setInfoOpen(false);
      event.stopPropagation();
    }
  }

  function moveManually(direction: number) {
    setAutoEnabled(false);
    setActiveIndexState((index) => advanceOpinionIndex(index, opinions.length, direction));
  }

  const autoLabel = reducedMotion
    ? "Автолистание отключено настройкой уменьшения движения"
    : autoEnabled ? "Остановить автолистание" : "Включить автолистание";

  return (
    <aside
      className={styles.panel}
      aria-label={`Мнения стримеров о правках: ${championName}`}
      onPointerEnter={() => setPointerWithin(true)}
      onPointerLeave={() => setPointerWithin(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget as Node | null;
        if (!nextTarget || !event.currentTarget.contains(nextTarget)) setFocusWithin(false);
      }}
      onKeyDown={handlePanelKeyDown}
    >
      <header className={styles.header}>
        <div className={styles.heading}>
          <h5>Мнения стримеров</h5>
          <button
            type="button"
            className={styles.infoButton}
            aria-label={infoOpen ? "Скрыть примечание о мнениях стримеров" : "Показать примечание о мнениях стримеров"}
            aria-expanded={infoOpen}
            aria-controls={tooltipId}
            aria-describedby={infoOpen ? tooltipId : undefined}
            onClick={() => setInfoOpen((open) => !open)}
          >
            ⓘ
          </button>
        </div>
        <Link href="/guides/creators" className={styles.link}>Все авторы и каналы →</Link>
        <div id={tooltipId} className={styles.tooltip} role="tooltip" hidden={!infoOpen}>
          Патч {patchVersion}. Краткие выжимки подготовлены с помощью ИИ; это не текст Riot.
          Свежие видео показаны первыми. Возможны ошибки: сверяйтесь с оригиналом по таймкоду.
        </div>
      </header>

      {expanded ? (
        <div className={styles.expandedList}>
          <ul id={entriesId} className={styles.entries}>
            {opinions.map((entry, index) => renderEntry(entry, index, true))}
          </ul>
          <button
            type="button"
            className={styles.controlButton}
            aria-controls={entriesId}
            aria-expanded={false}
            onClick={() => setExpanded(false)}
          >
            Свернуть
          </button>
        </div>
      ) : (
        <>
          <ul id={entriesId} className={`${styles.entries} ${styles.entriesCollapsed}`} aria-live="off">
            {opinions.map((entry, index) => renderEntry(entry, index, false))}
          </ul>
          {multipleOpinions ? (
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.controlButton}
                aria-label="Предыдущее мнение"
                aria-controls={entriesId}
                onClick={() => moveManually(-1)}
              >
                ←
              </button>
              <span className={styles.position} aria-hidden="true">{activeIndex + 1}/{opinions.length}</span>
              <button
                type="button"
                className={styles.controlButton}
                aria-label="Следующее мнение"
                aria-controls={entriesId}
                onClick={() => moveManually(1)}
              >
                →
              </button>
              <button
                type="button"
                className={styles.controlButton}
                aria-label={autoLabel}
                aria-pressed={autoEnabled}
                disabled={reducedMotion}
                onClick={() => setAutoEnabled((enabled) => !enabled)}
              >
                Авто: {autoEnabled && !reducedMotion ? "вкл." : "выкл."}
              </button>
              <button
                type="button"
                className={styles.controlButton}
                aria-controls={entriesId}
                aria-expanded={false}
                onClick={() => setExpanded(true)}
              >
                Показать все ({opinions.length})
              </button>
            </div>
          ) : null}
        </>
      )}
    </aside>
  );
}
