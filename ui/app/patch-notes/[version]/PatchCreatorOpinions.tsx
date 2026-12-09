import Image from "next/image";
import Link from "next/link";
import type { opinionsForPatch } from "@/app/guides/creator-opinions.js";
import styles from "./patch-creator-opinions.module.css";

type Opinion = ReturnType<typeof opinionsForPatch>[number];

// Images sourced from the official channels' og:image metadata, 2026-12-09.
const channelAvatars: Readonly<Record<string, string>> = {
  inq: "/creator-avatars/inq.webp",
  kp4: "/creator-avatars/kp4.webp",
  kazur: "/creator-avatars/kazur.webp",
};

function CreatorAvatar({ id, name }: { id: string; name: string }) {
  const src = channelAvatars[id];
  return src
    ? <Image src={src} alt="" width={32} height={32} className={styles.avatar} unoptimized />
    : <span aria-hidden="true" className={styles.avatar}>{name.slice(0, 2).toUpperCase()}</span>;
}

export default function PatchCreatorOpinions({ championName, entries }: { championName: string; entries?: Opinion[] }) {
  if (!entries?.length) return null;

  return (
    <aside className={styles.panel} aria-label={`Мнения стримеров о правках: ${championName}`}>
      <header className={styles.header}>
        <h5>Мнения стримеров</h5>
        <Link href="/guides/creators" className={styles.link}>Все авторы и каналы →</Link>
      </header>
      <p className={styles.sourceNote}>Патч {entries[0].patchVersion}. Краткие выжимки с помощью ИИ, не текст Riot.
        Свежие видео показаны первыми. Возможны ошибки: сверяйтесь с оригиналом по таймкоду.</p>
      <ul className={styles.entries}>
        {entries.map(({ author, opinion, sourceUrl, platform, time, publishedAt, publishedLabel }) => (
          <li key={`${author.id}-${sourceUrl}`} className={styles.entry}>
            <CreatorAvatar id={author.id} name={author.name} />
            <div className={styles.byline}>
              <a href={author.channelUrl} target="_blank" rel="noopener noreferrer" className={styles.author}>
                {author.name}
              </a>
              {publishedAt && <time dateTime={publishedAt}>{publishedLabel}</time>}
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.link}
                aria-label={`Мнение ${author.name} о чемпионе ${championName} на ${time} · ${platform}`}>
                Смотреть · {time} ↗
              </a>
            </div>
            <p>{opinion}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
