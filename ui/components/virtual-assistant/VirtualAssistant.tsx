"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";

import { ASSISTANT_MINIMIZED, CLOSE_CLIP, DANCE_CLIPS, IDLE_CLIP } from "./assistant-config";
import { assistantAssetUrl, prepareAssistantClip } from "./assistant-media";
import { assistantPlayback, initialPlayback, quietIdleDelay } from "./assistant-playback.js";
import SpriteAnimator from "./SpriteAnimator";
import styles from "./VirtualAssistant.module.css";

export type AssistantNewsItem = {
  label: string;
  text: string;
  href: string;
  linkLabel: string;
};

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
const reducedMotionOnServer = () => true;

const pageIsVisible = () => document.visibilityState === "visible";
const pageHiddenOnServer = () => false;

function subscribeToVisibility(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

function subscribeToMotion(listener: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function saveMinimized(minimized: boolean) {
  try {
    localStorage.setItem(ASSISTANT_MINIMIZED, minimized ? "1" : "0");
  } catch {
    // The control still works when browser storage is disabled.
  }
}

function NewsBubble({ news, hideNews }: { news: AssistantNewsItem[]; hideNews: () => void }) {
  return (
    <section className={styles.bubble} aria-label="Новости игры и сайта">
      <button type="button" className={styles.bubbleClose} onClick={hideNews} aria-label="Скрыть новости">−</button>
      <h2 className={styles.name}>Что нового</h2>
      <ul className={styles.newsList}>
        {news.map((newsItem) => (
          <li key={newsItem.href}>
            <strong>{newsItem.label}</strong>
            <p>{newsItem.text}</p>
            <Link href={newsItem.href}>{newsItem.linkLabel} →</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function VirtualAssistant({ news }: { news: AssistantNewsItem[] }) {
  const [mounted, setMounted] = useState(false);
  const [showNews, setShowNews] = useState(true);
  const [playback, dispatch] = useReducer(assistantPlayback, undefined, initialPlayback);
  const focusRestoreOnClose = useRef(false);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, reducedMotionOnServer);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, pageIsVisible, pageHiddenOnServer);
  const canAnimate = pageVisible && !reduceMotion;
  const { phase, pending, playbackId } = playback;

  const requestDance = useCallback(() => {
    if (!pageIsVisible() || prefersReducedMotion()) return;
    dispatch({ type: "dance", clipCount: DANCE_CLIPS.length, randomValue: Math.random() });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (localStorage.getItem(ASSISTANT_MINIMIZED) === "1") dispatch({ type: "minimize" });
      } catch {
        // There is no preference to restore when storage is disabled.
      }
      setMounted(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase !== "minimized" || !focusRestoreOnClose.current) return;
    restoreButton.current?.focus({ preventScroll: true });
    focusRestoreOnClose.current = false;
  }, [phase]);

  useEffect(() => {
    if (!reduceMotion) return;
    const timer = window.setTimeout(() => dispatch({ type: "pause" }), 0);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => subscribeToVisibility(() => {
    if (!pageIsVisible()) dispatch({ type: "pause" });
  }), []);

  useEffect(() => {
    if (!mounted || !canAnimate || phase !== "idle" || pending) return;
    const timer = window.setTimeout(requestDance, quietIdleDelay(Math.random()));
    return () => window.clearTimeout(timer);
  }, [canAnimate, mounted, pending, phase, requestDance]);

  useEffect(() => {
    if (!pending || pending.ready || !canAnimate) return;
    const requestedClip = pending.kind === "close" ? CLOSE_CLIP : DANCE_CLIPS[pending.index];
    if (!requestedClip) return;
    let obsolete = false;
    const finishPreparation = () => {
      if (!obsolete) dispatch({ type: "prepared", pending });
    };
    // Failure also releases the queue: the player visibly falls back to the retained anchor.
    void prepareAssistantClip(requestedClip.file).then(finishPreparation, finishPreparation);
    return () => { obsolete = true; };
  }, [canAnimate, pending]);

  const onBoundary = useCallback((id: number) => dispatch({ type: "boundary", playbackId: id }), []);

  const minimize = () => {
    focusRestoreOnClose.current = true;
    saveMinimized(true);
    dispatch({ type: "close", reduceMotion });
  };

  const restore = () => {
    saveMinimized(false);
    setShowNews(true);
    dispatch({ type: "restore" });
  };

  const dance = () => {
    setShowNews(true);
    if (canAnimate) requestDance();
  };

  if (!mounted) return null;
  if (phase === "minimized") return (
    <button type="button" className={styles.restoreButton} onClick={restore} ref={restoreButton}>
      <span aria-hidden="true">✦</span> <span className={styles.restoreLabel}>Новости Люкс</span>
    </button>
  );

  const activeDance = phase === "dance" ? DANCE_CLIPS[playback.danceIndex ?? 0] : null;
  const activeClip = phase === "closing" ? CLOSE_CLIP : activeDance ?? IDLE_CLIP;
  const closeQueued = phase === "closing" || pending?.kind === "close";

  return (
    <aside className={styles.assistant} aria-label="Новости от Люкс">
      <div className={styles.controlRail}>
        {showNews && !closeQueued && news.length > 0 ? <NewsBubble news={news} hideNews={() => setShowNews(false)} /> : null}
        <button
          type="button"
          className={styles.minimizeButton}
          onClick={minimize}
          aria-label={closeQueued ? "Свернуть сразу" : "Свернуть виртуального помощника"}
          title={closeQueued ? "Свернуть сразу" : "Свернуть через анимацию"}
        >×</button>
      </div>
      <button
        type="button"
        className={styles.characterButton}
        onClick={dance}
        disabled={closeQueued}
        aria-label={reduceMotion ? "Открыть новости Люкс" : "Люкс: показать новости и следующий танец"}
        data-assistant-animation={activeDance?.label ?? phase}
      >
        {!canAnimate ? (
          <Image unoptimized fill src={assistantAssetUrl("poster.webp")} alt="" sizes="(max-width: 640px) 160px, 232px" className={styles.poster} />
        ) : (
          <SpriteAnimator clip={activeClip} playbackId={playbackId} onBoundary={onBoundary} />
        )}
      </button>
    </aside>
  );
}
