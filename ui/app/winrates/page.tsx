import { loadAssistantNews } from "@/components/virtual-assistant/load-assistant-news";

import WinratesClient from "./WinratesClient";
import { loadWinratesPageData } from "./load-winrates-page.js";

export const revalidate = 60;

export default async function Page() {
  const [stats, assistantNews] = await Promise.all([
    loadWinratesPageData("ru_ru", revalidate),
    loadAssistantNews(),
  ]);
  const { rowsBySlice, maxRowCount, error, updatedAt, sourceStatsDate } = stats;

  return (
    <WinratesClient
      rowsBySlice={rowsBySlice}
      maxRowCount={maxRowCount}
      error={error}
      updatedAt={updatedAt}
      sourceStatsDate={sourceStatsDate}
      assistantNews={assistantNews}
    />
  );
}
