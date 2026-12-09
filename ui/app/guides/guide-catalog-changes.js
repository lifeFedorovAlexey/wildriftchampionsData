import { latestOfficialGuidePatch } from "./guide-role-selection.js";

const patchOrder = new Intl.Collator("en", { numeric: true });

/** Sort newest first. Unknown versions belong at the end. */
export function compareLatestBalancePatch(left, right) {
  if (left === right) return 0;
  if (!left) return 1;
  if (!right) return -1;
  return patchOrder.compare(right, left);
}

/** The patch index publishes untruncated, non-mode icon previews. */
export function championBalancePatches(patchNotes, now = Date.now()) {
  const versions = new Map();
  for (const note of patchNotes) {
    const version = latestOfficialGuidePatch([note], now);
    if (!version || !note.iconPreviews) continue;

    for (const group of Object.values(note.iconPreviews)) {
      if (!Array.isArray(group)) continue;
      for (const change of group) {
        if (change?.entityKind !== "champion" || !change.entitySlug) continue;
        const existing = versions.get(change.entitySlug);
        if (compareLatestBalancePatch(version, existing) < 0) versions.set(change.entitySlug, version);
      }
    }
  }
  return versions;
}
