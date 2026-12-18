// Keep Next's optimized URLs but avoid exposing its full width ladder for tiny portraits.
export function trimChampionAvatarSrcSet(src, srcSet, mobileSize, desktopSize) {
  if (!srcSet) return { src, srcSet };

  const candidates = srcSet.split(", ").map((entry) => {
    const match = /^(.*) (\d+)w$/.exec(entry);
    return match && { url: match[1], width: Number(match[2]), entry };
  });
  if (candidates.some((candidate) => !candidate)) return { src, srcSet };

  const target = (width) =>
    candidates.find((candidate) => candidate.width >= width) ?? candidates.at(-1);
  const selected = new Set(
    [mobileSize, desktopSize].flatMap((size) => [1, 2, 3].map((dpr) => target(size * dpr))),
  );
  return {
    src: target(Math.max(mobileSize, desktopSize)).url,
    srcSet: candidates.filter((candidate) => selected.has(candidate)).map(({ entry }) => entry).join(", "),
  };
}
