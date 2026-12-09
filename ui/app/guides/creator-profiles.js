import { creators } from "./creator-opinions.js";

// Public original-source audit. Empty entries remain undescribed until a primary source is checked.
const verifiedProfiles = new Map([
  ["inq", {
    description: "Обзоры обновлений, тир-листы и гайды по Wild Rift.",
    sourceUrls: ["https://www.youtube.com/watch?v=zmJKr0ED54I"],
    checkedOn: "2026-12-09",
  }],
  ["kp4", {
    description: "Новости Wild Rift, обзоры чемпионов и патчей, гайды.",
    sourceUrls: ["https://www.youtube.com/watch?v=Qo3VulQKbiA"],
    checkedOn: "2026-12-09",
  }],
  ["kazur", {
    description: "Обзоры обновлений и видео о чемпионах Wild Rift.",
    sourceUrls: ["https://www.youtube.com/watch?v=OuqX-fmVT0o"],
    checkedOn: "2026-12-09",
  }],
  ["rebengga", {
    description: "Разборы патчей, выбор чемпионов и сборки Wild Rift.",
    sourceUrls: [
      "https://www.youtube.com/watch?v=7jUjsoTrWE0&t=47s",
      "https://www.youtube.com/watch?v=d9L3OfjQyFE&t=51s",
    ],
    checkedOn: "2026-12-09",
  }],
]);

export const creatorProfiles = creators.map(({ id }) => {
  const verified = verifiedProfiles.get(id);
  return verified
    ? { id, ...verified, verified: true }
    : { id, description: "", sourceUrls: [], checkedOn: null, verified: false };
});

export function creatorProfilesByAuthor() {
  return new Map(creatorProfiles.map((profile) => [profile.id, profile]));
}
