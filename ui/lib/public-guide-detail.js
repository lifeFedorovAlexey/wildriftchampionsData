// Historical snapshots can contain third-party builds. Only expose Riot fields.
export function publicGuideDetail(guide) {
  if (!guide || typeof guide !== "object") return guide;
  const { champion, official, abilitiesRu } = guide;
  if (!champion) return { slug: guide.slug, title: guide.title };
  return {
    champion: { ...champion, title: official?.champion?.title ?? null },
    metadata: {},
    official,
    abilitiesRu,
    ...(Array.isArray(guide.captureArchive) ? { captureArchive: guide.captureArchive } : {}),
    ...(guide.captureOnly === true ? { captureOnly: true } : {}),
  };
}
