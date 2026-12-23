import type { PatchNote } from "./patch-notes-lib";

export const PATCH_PAGE_SIZE = 4;

export function patchChangeAnchor(
  entity: Pick<PatchNote["changes"][number], "entityKind" | "entitySlug" | "entityName">,
  tone: PatchNote["changes"][number]["changeType"],
) {
  const identity = entity.entitySlug || entity.entityName.trim().toLocaleLowerCase("ru-RU").replace(/\s+/g, "-");
  return `change-${entity.entityKind}-${tone}-${identity}`;
}

export function formatPatchDate(value: string | null) {
  if (!value) return "Дата не указана";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Дата не указана";
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

type Change = PatchNote["changes"][number];
type ChangeDetail = Change["details"][number];

export function isRedundantPatchStatus(change: Change, detail: ChangeDetail) {
  const text = detail.text.trim().replace(/[.!…]+$/u, "").toLowerCase();
  if (change.changeType === "removed" && /^(?:удал[её]н[аоы]? из игры|removed from (?:the )?game)$/.test(text)) return true;
  if (change.changeType === "new" && /^(?:новый (?:объект|предмет)|new (?:item|object))$/.test(text)) return true;
  return change.entityKind === "skin" && /^(?:облик указан в списке обликов патча|облик доступен в патче|skin listed in the patch skins list|skin available in this patch)$/i.test(text);
}

export function hasPatchValues(detail: ChangeDetail): detail is ChangeDetail & { before: string; after: string } {
  return Boolean(detail.before && detail.after);
}

export function summarizePatchChanges(changes: Change[]) {
  const statsChanged = changes.reduce((count, change) => (
    count + change.details.filter((detail) => hasPatchValues(detail) && !isRedundantPatchStatus(change, detail)).length
  ), 0);
  return { entitiesChanged: changes.length, statsChanged };
}
