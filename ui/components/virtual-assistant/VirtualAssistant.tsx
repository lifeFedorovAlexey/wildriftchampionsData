"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { ASSISTANT_MINIMIZED } from "./assistant-config";
import { scheduleNoelAssets } from "./noel-assets";
import { newsPreviewDelay, NEWS_PREVIEW_MS } from "./assistant-playback.js";
import styles from "./VirtualAssistant.module.css";

const NoelCharacter = dynamic(() => import("./NoelCharacter"), { ssr: false });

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
  const [phase, setPhase] = useState<"minimized" | "open" | "closing">("minimized");
  const [initialScene, setInitialScene] = useState(1);
  const focusRestoreOnClose = useRef(false);
  const restoreButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, reducedMotionOnServer);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, pageIsVisible, pageHiddenOnServer);
  const hasNews = news.length > 0;

  useEffect(scheduleNoelAssets, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      let stored = null;
      try {
        if (!inline) stored = localStorage.getItem(ASSISTANT_MINIMIZED);
      } catch {
        // Browser storage is optional; manual controls still work.
      }
      setPreference(stored);
      const scene = new URLSearchParams(window.location.search).get("noel");
      if (scene && /^[1-5]$/.test(scene)) {
        setInitialScene(Number(scene));
        setPhase("open");
      } else {
        setPhase(stored === "0" ? "open" : "minimized");
      }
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
      setPhase("open");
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
      setPhase("minimized");
    }, NEWS_PREVIEW_MS);
    return () => window.clearTimeout(timer);
  }, [isPreview, pageVisible]);

  useEffect(() => {
    if (phase !== "minimized" || !focusRestoreOnClose.current) return;
    restoreButton.current?.focus({ preventScroll: true });
    focusRestoreOnClose.current = false;
  }, [phase]);

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(() => setPhase("minimized"), reduceMotion || !pageVisible ? 0 : 280);
    return () => window.clearTimeout(timer);
  }, [phase, reduceMotion, pageVisible]);

  const saveManualPreference = (value: string) => {
    setIsPreview(false);
    setPreference(value);
    if (!inline) savePreference(value);
  };

  const minimize = () => {
    focusRestoreOnClose.current = true;
    saveManualPreference(`closed:${Date.now()}`);
    setPhase(reduceMotion || phase === "closing" ? "minimized" : "closing");
  };

  const restore = () => {
    saveManualPreference("0");
    setPhase("open");
  };

  if (!mounted) return null;
  if (phase === "minimized") return (
    <button type="button" className={inline ? styles.inlineButton : styles.restoreButton} onClick={restore} ref={restoreButton}>
      <span aria-hidden="true">✦</span> <span className={styles.restoreLabel}>Новости Люкс</span>
    </button>
  );

  const closeQueued = phase === "closing";
  return (
    <aside ref={assistant} className={closeQueued ? styles.assistant + " " + styles.closing : styles.assistant} aria-label="Новости от Люкс">
      <div className={styles.controlRail}>
        {hasNews ? <NewsBubble news={news} /> : null}
        <button
          type="button"
          className={styles.minimizeButton}
          onClick={minimize}
          aria-label={closeQueued ? "Свернуть сразу" : "Свернуть виртуального помощника"}
          title={closeQueued ? "Свернуть сразу" : "Свернуть через анимацию"}
        >×</button>
      </div>
      <NoelCharacter key={String(reduceMotion)} initial={initialScene} reduceMotion={reduceMotion}
        onInteract={() => { if (isPreview) saveManualPreference("0"); }} />
    </aside>
  );
}
