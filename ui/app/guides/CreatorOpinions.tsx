import Link from "next/link";
import { archivePatch, archivePatchSource, opinionsForChampion } from "./creator-opinions.js";
import styles from "./creator-opinions.module.css";

export default function CreatorOpinions({ championSlug }: { championSlug: string }) {
  const opinions = opinionsForChampion(championSlug);
  if (!opinions.length) return null;

  return (
    <section id="creator-opinions" className={styles.section} aria-labelledby="creator-opinions-title">
      <header className={styles.heading}>
        <div>
          <span className={styles.patch}>Архив · {archivePatch}</span>
          <h2 id="creator-opinions-title">Мнения стримеров</h2>
          <p>Что, по мнению авторов, изменилось в матче. Оценки относятся к этому патчу и не обновляют сборки в гайде.</p>
        </div>
        <Link href="/guides/creators" className={styles.action}>Все авторы →</Link>
      </header>
      <ul className={styles.cards}>
        {opinions.map(({ author, sourceUrl, time, opinion }) => (
          <li key={author.id} className={styles.card}>
            <h3>{author.name}</h3>
            <p>{opinion}</p>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.action}
              aria-label={`Открыть мнение ${author.name} на ${time} в YouTube`}>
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
      <a href={archivePatchSource} target="_blank" rel="noopener noreferrer" className={styles.action}>
        Что изменил Riot в {archivePatch} ↗
      </a>
    </section>
  );
}
