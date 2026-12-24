import { loadAssistantNews } from "@/components/virtual-assistant/load-assistant-news";

import WinratesClient from "./winrates/WinratesClient";
import { loadWinratesPageData } from "./winrates/load-winrates-page.js";
import styles from "./page.module.css";

export const revalidate = 60;

export default async function HomePage() {
  const [stats, assistantNews] = await Promise.all([
    loadWinratesPageData("ru_ru", revalidate),
    loadAssistantNews(),
  ]);
  const { rowsBySlice, maxRowCount, updatedAt, sourceStatsDate, error: loadError } = stats;
  const error = loadError ? "Не удалось загрузить статистику чемпионов." : null;

  return (
    <main className={styles.page}>
      <h1 className="sr-only">Статистика чемпионов</h1>

      <WinratesClient
        rowsBySlice={rowsBySlice}
        maxRowCount={maxRowCount}
        error={error}
        updatedAt={updatedAt}
        sourceStatsDate={sourceStatsDate}
        assistantNews={assistantNews}
        embedded
      />
    </main>
  );
}
