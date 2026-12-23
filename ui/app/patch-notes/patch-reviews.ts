const PATCH_REVIEW_VIDEO_IDS: Record<string, string> = {
  "7.3i": "-rI3pdzU7ZA",
  "7.3h": "kIO2JD5gXpw",
  "7.3g": "zmJKr0ED54I",
  "7.3f": "odw63C2TSps",
  "7.3d": "u7qBcEI5zVg",
  "7.3b": "dokqvJXyVxk",
  "7.3a": "D5aPsg1QRz8",
  "7.2e": "4eLxDxQzqmU",
  "7.2d": "_sgUtWIMocE",
  "7.2c": "bTpx6oB6HBk",
  "7.2b": "TkD4Xn-2Z2w",
  "7.2a": "p4cnc1JIfLk",
  "7.2": "PZNNpLt2ajg",
  "7.1h": "ZDeBoZPZ40A",
  "7.1g": "uy97TqcbFVw",
  "7.1f": "BgD-oi90llE",
  "7.1e": "3dx7SN3SZgA",
  "7.1d": "yGzyzCxYeXo",
  "7.1b": "1oZ60I39Z_0",
  "7.1": "jsN0c0H7Tls",
  "7.0f": "ugzC0RsR9io",
  "7.0c": "A3eEutsb4zI",
  "7.0a": "xWOUuT7LOE4",
  "6.3f": "qFEsAzpO5Oc",
  "6.3e": "Q4JiMa7Lp58",
  "6.3d": "hghP-HWla1Q",
  "6.3c": "bESD8VP9Tfg",
};

const PATCH_REVIEW_RUTUBE_URLS: Record<string, string> = {
  "7.3i": "https://rutube.ru/video/dfcb45746bbf7264ffb29271e82a20bc/",
  "7.3h": "https://rutube.ru/video/ec2a44f340327b8355c59f1dfdfca852/",
  "7.3g": "https://rutube.ru/video/4824b3444db2f64fcb695e1bfee20b40/",
  "7.3f": "https://rutube.ru/video/e217164340ae1d86a7e19790002c6b1f/",
  "7.3d": "https://rutube.ru/video/09c2152184b6279e4393b7ad1655f863/",
  "7.3b": "https://rutube.ru/video/d1119ff5bb06302f153479916d8dcaef/",
  "7.3a": "https://rutube.ru/video/b7a748e55797dddedc90712fbafcf225/",
  "7.2e": "https://rutube.ru/video/06561ece00e79c7964074ca796028f1d/",
  "7.2d": "https://rutube.ru/video/5b32427f86198738980695cf398002f6/",
  "7.2c": "https://rutube.ru/video/1e01d6504828e90732716d1d752f0e3c/",
  "7.0d": "https://rutube.ru/video/4ae5aae7e86b018a4488642be66d0c8c/",
};
const PATCH_REVIEW_RUTUBE_THUMBNAILS: Record<string, string> = {
  "7.3i": "https://pic.rtbcdn.ru/video/2026-12-23/28/e0/28e00c987ac9d9fc725db359004a2e52.jpg",
  "7.3h": "https://pic.rtbcdn.ru/video/2026-12-09/a1/ea/a1ea8bcd7fed9e577b049610f479fef7.jpg",
  "7.3g": "https://pic.rtbcdn.ru/video/2026-11-25/c3/92/c3929a289ab33bfdb142291c369f80dd.jpg",
  "7.3f": "https://pic.rtbcdn.ru/video/2026-11-11/0b/38/0b38141c04e38051dec7447dd64570f0.jpg",
  "7.3d": "https://pic.rtbcdn.ru/video/2026-10-28/b7/e2/b7e2bd0fdfda8965d4b6d815437917b9.jpg",
  "7.3b": "https://pic.rtbcdn.ru/video/2026-10-14/b3/c5/b3c5f1f565bee374ed5c03ec23ba8801.jpg",
  "7.3a": "https://pic.rtbcdn.ru/video/2026-09-29/9c/50/9c50a2cbc048f2cb65871fe94f192eed.jpg",
  "7.2e": "https://pic.rtbcdn.ru/video/2026-09-09/f3/7c/f37c59ac7514b104a9c859b3ed357009.jpg",
  "7.2d": "https://pic.rtbcdn.ru/video/2026-08-26/6a/ba/6aba3155b646045455f3c99be360f969.jpg",
  "7.2c": "https://pic.rtbcdn.ru/video/2026-08-12/7a/68/7a681f16b50e4e5db71316c95defca49.jpg",
  "7.0d": "https://pic.rtbcdn.ru/video/2026-03-04/67/d3/67d36db11a9edb2962783187de29d1b1.jpg",
};

const EXTRA_REVIEWS: Record<string, readonly { author: string; url: string }[]> = {
  "7.3i": [{ author: "Rebengga", url: "https://www.youtube.com/watch?v=duNoFkjz7nI" }],
};

export function getPatchReview(version: string) {
  const patchVersion = version.toLowerCase();
  const videoId = PATCH_REVIEW_VIDEO_IDS[patchVersion];
  const rutubeUrl = PATCH_REVIEW_RUTUBE_URLS[patchVersion];
  const rutubeThumbnail = PATCH_REVIEW_RUTUBE_THUMBNAILS[patchVersion];
  const hasRutubePreview = Boolean(rutubeUrl && rutubeThumbnail);
  return videoId || hasRutubePreview ? {
    provider: hasRutubePreview ? "Rutube" : "YouTube",
    url: hasRutubePreview ? rutubeUrl! : `https://youtu.be/${videoId}`,
    thumbnail: hasRutubePreview
      ? rutubeThumbnail!
      : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    alternateUrl: hasRutubePreview && videoId ? `https://youtu.be/${videoId}` : null,
    alternateProvider: "YouTube",
    extraReviews: EXTRA_REVIEWS[patchVersion] ?? [],
    title: `Обзор обновления ${version} от INQGames`,
  } : null;
}
