import assert from "node:assert/strict";
import test from "node:test";
import { getImageProps } from "next/image.js";
import { trimChampionAvatarSrcSet } from "./champion-avatar-srcset.js";

const imageUrl = "/provider-icons/shen.png";
const widths = (srcSet) => [...srcSet.matchAll(/ (\d+)w(?=,|$)/g)].map((match) => Number(match[1]));

test("Next.js optimized portrait srcset preserves choice through 3x on both layouts", () => {
  for (const [mobile, desktop] of [[26, 34], [38, 50], [40, 52], [44, 54], [48, 48], [88, 88]]) {
    const sizes = `(min-width: 768px) ${desktop}px, ${mobile}px`;
    const { props } = getImageProps({ src: imageUrl, width: desktop, height: desktop, sizes, alt: "Shen" });
    const trimmed = trimChampionAvatarSrcSet(props.src, props.srcSet, mobile, desktop);
    const before = widths(props.srcSet);
    const after = widths(trimmed.srcSet);
    assert.ok(before.length > 10);
    const expected = [...new Set([mobile, desktop].flatMap((s) => [1, 2, 3].map((dpr) => before.find((w) => w >= s * dpr))))].sort((a, b) => a - b);
    assert.deepEqual(after, expected);
    assert.equal(Number(new URL(trimmed.src, "http://localhost").searchParams.get("w")), before.find((w) => w >= desktop));
    assert.ok(after.length <= 6);
  }
});

test("unoptimized API icons keep their source, and unknown srcset formats pass through", () => {
  const src = "/wr-api/icons/shen.png?size=34";
  const { props } = getImageProps({ src, width: 34, height: 34, alt: "Shen", unoptimized: true });
  assert.deepEqual(trimChampionAvatarSrcSet(props.src, props.srcSet, 26, 34), { src, srcSet: undefined });
  assert.deepEqual(trimChampionAvatarSrcSet("/icon.png", "/icon.png 1x", 26, 34), { src: "/icon.png", srcSet: "/icon.png 1x" });
});
