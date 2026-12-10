export function initialPlayback() {
  return { phase: "idle", playbackId: 0, pending: null, dancedThisCycle: [] };
}

export function chooseDanceIndex(clipCount, previousDance, randomValue, dancedThisCycle = []) {
  if (clipCount < 2) return 0;
  const played = dancedThisCycle.length >= clipCount ? [] : dancedThisCycle;
  const candidates = Array.from({ length: clipCount }, (_, index) => index)
    .filter((index) => index !== previousDance && !played.includes(index));
  return candidates[Math.floor(randomValue * candidates.length)] ?? 0;
}

export const NEWS_PREVIEW_MS = 5000;
const REOPEN_AFTER_MS = 48 * 60 * 60 * 1000;

export function newsPreviewDelay(preference, now) {
  if (preference === null || preference === "1") return 0;
  if (!preference.startsWith("closed:")) return null;
  const closedAt = Number(preference.slice("closed:".length));
  if (!Number.isSafeInteger(closedAt) || closedAt <= 0 || closedAt > now) return null;
  return Math.max(0, REOPEN_AFTER_MS - (now - closedAt));
}

function changePhase(state, phase, pending = null) {
  return { ...state, phase, pending, playbackId: state.playbackId + 1 };
}

export function assistantPlayback(state, event) {
  switch (event.type) {
    case "restore": {
      const idle = changePhase(state, "idle");
      return event.dance ? assistantPlayback(idle, event.dance) : idle;
    }
    case "minimize":
      return changePhase(state, "minimized");
    case "dance":
      if (state.phase !== "idle" || state.pending) return state;
      return {
        ...state,
        pending: {
          kind: "dance",
          index: chooseDanceIndex(event.clipCount, state.danceIndex, event.randomValue, state.dancedThisCycle),
          clipCount: event.clipCount,
          ready: false,
        },
      };
    case "close":
      if (state.phase === "minimized") return state;
      if (event.reduceMotion || state.phase === "closing" || state.pending?.kind === "close") {
        return changePhase(state, "minimized");
      }
      return { ...state, pending: { kind: "close", ready: false } };
    case "prepared":
      if (state.pending !== event.pending) return state;
      return { ...state, pending: { ...state.pending, ready: true } };
    case "boundary":
      if (event.playbackId !== state.playbackId) return state;
      if (state.phase === "closing") return changePhase(state, "minimized");
      if (state.phase === "dance") return changePhase(state, "idle", state.pending);
      if (state.phase !== "idle" || !state.pending?.ready) return state;
      if (state.pending.kind === "close") return changePhase(state, "closing");
      return {
        ...changePhase(state, "dance"),
        danceIndex: state.pending.index,
        dancedThisCycle: [
          ...(state.dancedThisCycle.length >= state.pending.clipCount ? [] : state.dancedThisCycle),
          state.pending.index,
        ],
      };
    case "pause":
      if (state.phase === "closing" || state.pending?.kind === "close") {
        return changePhase(state, "minimized");
      }
      return state.phase === "minimized" ? state : changePhase(state, "idle");
    default:
      return state;
  }
}
