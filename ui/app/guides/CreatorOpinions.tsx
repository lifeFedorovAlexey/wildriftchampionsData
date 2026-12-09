import Link from "next/link";
import { archivePatch, opinionsForChampion } from "./creator-opinions.js";
import styles from "./creator-opinions.module.css";

export default function CreatorOpinions({ championSlug }: { championSlug: string }) {
  const opinions = opinionsForChampion(championSlug);
  if (!opinions.length) return null;

  return (
    <section id="creator-opinions" className={styles.section} aria-labelledby="creator-opinions-title">
      <header className={styles.heading}>
        <div>
          <h2 id="creator-opinions-title">Мнения стримеров</h2>
          <p>Мнения авторов, не данные Riot и не подтверждение сборок. Выжимки подготовлены с помощью ИИ.
            Возможны ошибки: мнения разделены по патчам, внутри патча свежие видео показаны первыми.</p>
        </div>
        <Link href="/guides/creators" className={styles.action}>Все авторы →</Link>
      </header>
      <ul className={styles.cards}>
        {opinions.map(({ patchVersion, author, sourceUrl, platform, time, opinion, publishedAt, publishedDate, publishedLabel }) => (
          <li key={`${patchVersion}-${author.id}-${sourceUrl}`} className={styles.card}>
            <Link href={`/patch-notes/${patchVersion}`} className={styles.patch}>
              {patchVersion === archivePatch ? "Архив" : "Патч"} · {patchVersion}
            </Link>
            <h3>{author.name}</h3>
            {(publishedAt || publishedDate) && <time dateTime={publishedAt ?? publishedDate}>{publishedLabel}</time>}
            <p>{opinion}</p>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.action}
              aria-label={`Открыть мнение ${author.name} на ${time} · ${platform}`}>
              Смотреть момент · {time} ↗
            </a>
            <div className={styles.invitation}>
              <strong>{author.headline}</strong>
              <p>{author.invitation}</p>
            </div>
            <a href={author.channelUrl} target="_blank" rel="noopener noreferrer" className={styles.action}>
              Подписаться на {author.name} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
