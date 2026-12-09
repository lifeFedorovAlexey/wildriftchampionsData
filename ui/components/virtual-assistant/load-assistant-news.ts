import { fetchPatchNotes } from "@/app/patch-notes/patch-notes-lib";

import { buildAssistantNews } from "./assistant-news.js";

export function loadAssistantNews() {
  return fetchPatchNotes({
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(4500),
  }).then((notes) => buildAssistantNews(notes), () => buildAssistantNews([]));
}
