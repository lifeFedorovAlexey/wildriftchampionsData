import { CREATOR_OPINION_LABEL } from "../../app/guides/creator-opinion-copy.js";
import { latestOfficialGuidePatch } from "../../app/guides/guide-role-selection.js";

const RELEASED_SITE_NEWS = Object.freeze({
  label: "На сайте",
  text: "В гайдах и патчноутах появились мнения с каналов стримеров по 7.3g и 7.3h. Ссылки ведут к нужному моменту видео.",
  href: "/guides/creators",
  linkLabel: CREATOR_OPINION_LABEL,
});

const PATCH_HIGHLIGHTS = new Map([
  ["7.3h", "Телепорт теперь перезаряжается 180 секунд вместо 150. У Клинка Падшего короля урон в ближнем бою вырос с 8% до 9%."],
]);

const CHANGE_GROUPS = [
  ["new", "Новое"],
  ["rework", "Переработали"],
  ["buff", "Усилили"],
  ["nerf", "Ослабили"],
  ["adjustment", "Изменили"],
];

function summarizePatch(patch) {
  const groups = CHANGE_GROUPS.flatMap(([key, label]) => {
    const changes = patch.iconPreviews?.[key];
    const names = new Set(Array.isArray(changes) ? changes
      .filter((change) => change?.entityKind === "champion"
        && change.scope?.type !== "game-mode"
        && typeof change.entityName === "string")
      .map((change) => change.entityName.trim()).filter(Boolean) : []);
    const selection = [...names].slice(0, 2);
    return selection.length ? [`${label}: ${selection.join(", ")}${names.size > 2 ? ` и ещё ${names.size - 2}` : ""}`] : [];
  });
  if (groups.length) return `${groups.slice(0, 3).join(" · ")}.`;
  return patch.description?.trim() || "Подробности в официальном описании обновления.";
}

export function buildAssistantNews(notes, now = Date.now()) {
  const version = latestOfficialGuidePatch(notes, now);
  const patch = version && notes.find((note) => latestOfficialGuidePatch([note], now) === version);
  return [
    ...(patch ? [{
      label: `Патч ${version}`,
      text: PATCH_HIGHLIGHTS.get(version) ?? summarizePatch(patch),
      href: `/patch-notes/${version}`,
      linkLabel: `Патчноут ${version}`,
    }] : []),
    RELEASED_SITE_NEWS,
  ];
}
