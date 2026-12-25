export function countUnverifiedCaptureSlots(total, icons, kind) {
  const matching = icons.filter((icon) => icon.kind === kind);
  const knownCount = kind === "summonerspell"
    ? new Set(matching.map((icon) => icon.id || icon.label)).size
    : matching.length;
  return Math.max(0, total - knownCount);
}
