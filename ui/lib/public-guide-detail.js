// Older snapshots may contain retired data blocks. Publish only supported guide fields.
const fields = ["slug", "title", "champion", "metadata", "variants", "buildBreakdown", "official", "abilitiesRu", "dictionaries"];

export function publicGuideDetail(guide) {
  if (!guide || typeof guide !== "object") return guide;
  return Object.fromEntries(fields.filter((key) => Object.hasOwn(guide, key)).map((key) => [key, guide[key]]));
}
