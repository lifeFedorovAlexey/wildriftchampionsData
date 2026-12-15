import { rankedEvidenceSlug } from "./ranked-core-snapshots";
import verifiedIcons from "./ranked-guide-icons.json";

type EntityKind = "items" | "runes";
type GuideIconEntry = { name?: string | null; imageUrl?: string | null };
type IconDictionary = Readonly<Record<string, GuideIconEntry>>;
const iconCatalog: Readonly<Record<string, string>> = verifiedIcons;

export function resolveRankedGuideEntity(
  kind: EntityKind,
  name: string,
  primary?: IconDictionary,
  secondary?: IconDictionary,
  explicitSlug?: string | null,
) {
  const nameSlug = rankedEvidenceSlug(name);
  const keys = explicitSlug && explicitSlug !== nameSlug ? [explicitSlug, nameSlug] : [nameSlug];
  const matchingEntries = [primary, secondary].flatMap((dictionary) =>
    keys.map((key) => dictionary?.[key]).filter((entry) => entry != null),
  );
  return {
    name: matchingEntries.find((entry) => entry.name)?.name || name,
    imageUrl: matchingEntries.find((entry) => entry.imageUrl)?.imageUrl
      || keys.map((key) => iconCatalog[`${kind}:${key}`]).find(Boolean)
      || null,
  };
}
