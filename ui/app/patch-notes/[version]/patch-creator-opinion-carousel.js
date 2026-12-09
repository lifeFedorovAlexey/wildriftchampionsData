export const OPINION_CAROUSEL_INTERVAL_MS = 10_000;

export function advanceOpinionIndex(currentIndex, count, direction = 1) {
  if (!Number.isInteger(count) || count < 1) return 0;

  const safeIndex = Number.isInteger(currentIndex) ? currentIndex : 0;
  const safeDirection = Number.isFinite(direction) ? Math.trunc(direction) : 1;
  return ((safeIndex + safeDirection) % count + count) % count;
}

export function shouldAutoAdvance({
  entryCount,
  autoEnabled,
  expanded,
  hovered,
  focused,
  visible,
  reducedMotion,
}) {
  return Number.isInteger(entryCount)
    && entryCount > 1
    && autoEnabled
    && !expanded
    && !hovered
    && !focused
    && visible
    && !reducedMotion;
}

export function isOpinionVisible(index, activeIndex, expanded) {
  return expanded || index === activeIndex;
}
