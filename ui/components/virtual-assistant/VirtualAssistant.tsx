"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";

import { ASSISTANT_MINIMIZED, CLOSE_CLIP, DANCE_CLIPS, IDLE_CLIP } from "./assistant-config";
import { assistantAssetUrl, prepareAssistantClip } from "./assistant-media";
import { assistantPlayback, initialPlayback, newsPreviewDelay, NEWS_PREVIEW_MS } from "./assistant-playback.js";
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

function savePreference(preference: string) {
  try {
    localStorage.setItem(ASSISTANT_MINIMIZED, preference);
  } catch {
    // The control still works when browser storage is disabled.
  }
}

function NewsBubble({ news }: { news: AssistantNewsItem[] }) {
  return (
    <section className={styles.bubble} aria-label="Новости игры и сайта">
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

export default function VirtualAssistant({ news, inline = false }: { news: AssistantNewsItem[]; inline?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [preference, setPreference] = useState<string | null>("0");
  const [isPreview, setIsPreview] = useState(false);
  const assistant = useRef<HTMLElement>(null);
  const [playback, dispatch] = useReducer(assistantPlayback, undefined, initialPlayback);
  const focusRestoreOnClose = useRef(false);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, reducedMotionOnServer);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, pageIsVisible, pageHiddenOnServer);
  const canAnimate = pageVisible && !reduceMotion;
  const { phase, pending, playbackId } = playback;

  const hasNews = news.length > 0;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      let stored = null;
      try {
        if (!inline) stored = localStorage.getItem(ASSISTANT_MINIMIZED);
      } catch {
        // Browser storage is optional; manual controls still work.
      }
      setPreference(stored);
      if (stored !== "0") dispatch({ type: "minimize" });
      setMounted(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [inline]);

  useEffect(() => {
    if (inline || !mounted || !pageVisible || !hasNews || phase !== "minimized") return;
    const delay = newsPreviewDelay(preference, Date.now());
    if (delay === null) return;
    const timer = window.setTimeout(() => {
      setIsPreview(true);
      dispatch({ type: "restore" });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [hasNews, inline, mounted, pageVisible, phase, preference]);

  useEffect(() => {
    if (!isPreview || !pageVisible) return;
    const timer = window.setTimeout(() => {
      focusRestoreOnClose.current = assistant.current?.contains(document.activeElement) ?? false;
      setPreference("preview-dismissed");
      savePreference("preview-dismissed");
      setIsPreview(false);
      dispatch({ type: "minimize" });
    }, NEWS_PREVIEW_MS);
    return () => window.clearTimeout(timer);
  }, [isPreview, pageVisible]);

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

  const saveManualPreference = (value: string) => {
    setIsPreview(false);
    setPreference(value);
    if (!inline) savePreference(value);
  };

  const danceRequest = () => canAnimate
    ? { type: "dance", clipCount: DANCE_CLIPS.length, randomValue: Math.random() }
    : undefined;

  const minimize = () => {
    focusRestoreOnClose.current = true;
    saveManualPreference(`closed:${Date.now()}`);
    dispatch({ type: "close", reduceMotion });
  };

  const restore = () => {
    saveManualPreference("0");
    dispatch({ type: "restore", dance: danceRequest() });
  };

  const dance = () => {
    if (isPreview) saveManualPreference("0");
    const request = danceRequest();
    if (request) dispatch(request);
  };

  if (!mounted) return null;
  if (phase === "minimized") return (
    <button type="button" className={inline ? styles.inlineButton : styles.restoreButton} onClick={restore} ref={restoreButton}>
      <span aria-hidden="true">✦</span> <span className={styles.restoreLabel}>Новости Люкс</span>
    </button>
  );

  const activeDance = phase === "dance" ? DANCE_CLIPS[playback.danceIndex ?? 0] : null;
  const activeClip = phase === "closing" ? CLOSE_CLIP : activeDance ?? IDLE_CLIP;
  const closeQueued = phase === "closing" || pending?.kind === "close";

  return (
    <aside ref={assistant} className={styles.assistant} aria-label="Новости от Люкс">
      <div className={styles.controlRail}>
        {!closeQueued && hasNews ? <NewsBubble news={news} /> : null}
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
