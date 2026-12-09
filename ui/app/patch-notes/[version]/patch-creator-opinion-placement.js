import { opinionsForPatch } from "../../guides/creator-opinions.js";

/**
 * Assign exact-patch opinions to one general card per champion, excluding mode-only copies.
 * @template {{ entityKind: string, entitySlug: string | null, scope?: {type: string} | null }} Change
 * @param {string} version
 * @param {Change[]} changes
 */
export function placePatchCreatorOpinions(version, changes) {
  const byChange = new Map();
  for (const opinion of opinionsForPatch(version)) {
    const card = changes.find((change) => change.entityKind === "champion"
      && change.entitySlug === opinion.championSlug && change.scope?.type !== "game-mode");
    if (!card) continue;
    const entries = byChange.get(card) ?? [];
    entries.push(opinion);
    byChange.set(card, entries);
  }
  return byChange;
}
