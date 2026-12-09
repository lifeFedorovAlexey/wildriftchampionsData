import { creators } from "./creator-opinions.js";

// Public original-source audit. Empty entries remain undescribed until a primary source is checked.
const verifiedProfiles = new Map([
  ["inq", {
    description: "Ап Рек’Сай, спор о Тринде и апелляция за Лулу. У Инка у каждого патча свой суд присяжных.",
    sourceUrls: ["https://www.youtube.com/watch?v=zmJKr0ED54I", "https://www.youtube.com/watch?v=kIO2JD5gXpw"],
    checkedOn: "2026-12-09",
  }],
  ["kp4", {
    description: "Здесь патч объяснят коротко. А зачем было бафать Ирелию, в комментариях поспорят подольше.",
    sourceUrls: ["https://www.youtube.com/watch?v=Qo3VulQKbiA"],
    checkedOn: "2026-12-09",
  }],
  ["kazur", {
    description: "К Kazur за короткой сводкой: в комментах уже жалеют Смолдера, а ты ещё выясняешь, вышла ли обнова.",
    sourceUrls: ["https://www.youtube.com/watch?v=OuqX-fmVT0o"],
    checkedOn: "2026-12-09",
  }],
  ["rebengga", {
    description: "Залетай за пиком в соло-ранк. У Rebengga Рек’Сай была в патчноуте и всё равно получила отдельный выпуск.",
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
