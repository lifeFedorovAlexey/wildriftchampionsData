export const sections = [
  { label: "Статистика чемпионов", href: "/" },
  {
    label: "Тир-листы",
    href: "/tier-inq",
    children: [
      { label: "Авторский", href: "/tier-inq" },
      { label: "По статистике", href: "/tierlist" },
      { label: "Стримеры", href: "/streamers" },
    ],
  },
  {
    label: "Графики",
    href: "/picks-bans",
    children: [
      { label: "Пики и баны", href: "/picks-bans" },
      { label: "Тренды", href: "/trends" },
    ],
  },
  { label: "Гайды", href: "/guides" },
  { label: "Патчноуты", href: "/patch-notes" },
  { label: "Квизы", href: "/quizzes" },
  { label: "Чат", href: "/me/chat" },
];

export function isCurrentPath(path, href) {
  return path === href || (href !== "/" && path.startsWith(href + "/"));
}

export function activeSection(path) {
  return sections.find(({ href, children }) =>
    isCurrentPath(path, href) || children?.some((link) => isCurrentPath(path, link.href)),
  );
}
