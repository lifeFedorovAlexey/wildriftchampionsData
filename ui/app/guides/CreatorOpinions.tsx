import { CREATOR_OPINION_LABEL } from "./creator-opinion-copy.js";
import Link from "next/link";
import type { ReactNode } from "react";
import CreatorAvatar from "./CreatorAvatar";
import { archivePatch, groupOpinionsByCreator, opinionsForChampion } from "./creator-opinions.js";
import styles from "./creator-opinions.module.css";

function OpinionInfo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={styles.info}>
      <summary className={styles.infoSummary} aria-label={label}>ⓘ</summary>
      <div className={styles.infoPanel}>{children}</div>
    </details>
  );
}

export default function CreatorOpinions({ championSlug }: { championSlug: string }) {
  const groups = groupOpinionsByCreator(opinionsForChampion(championSlug));
  if (!groups.length) return null;

  return (
    <section id="creator-opinions" className={styles.section} aria-labelledby="creator-opinions-title">
      <header className={styles.heading}>
        <div className={styles.headingLabel}>
          <h2 id="creator-opinions-title">{CREATOR_OPINION_LABEL}</h2>
          <OpinionInfo label="Об источнике мнений">
            Мнения авторов, не данные Riot и не подтверждение сборок. Выжимки подготовлены с помощью ИИ.
            Возможны ошибки: сверяйтесь с оригиналом по таймкоду.
          </OpinionInfo>
        </div>
        <Link href="/guides/creators" className={styles.action}>Все авторы →</Link>
      </header>
      <ul className={styles.cards}>
        {groups.map(({ author, patches }) => (
          <li key={author.id} className={styles.card}>
            <header className={styles.authorHeader}>
              <CreatorAvatar id={author.id} name={author.name} size={28} />
              <h3><a href={author.channelUrl} target="_blank" rel="noopener noreferrer" className={styles.action}>{author.name}</a></h3>
              <OpinionInfo label={`О канале ${author.name}`}>
                <strong>{author.headline}</strong>
                <p>{author.invitation}</p>
              </OpinionInfo>
            </header>
            {[...patches].map(([patchVersion, entries]) => (
              <div key={patchVersion} className={styles.patchGroup}>
                <Link href={`/patch-notes/${patchVersion}`} className={styles.patch}>
                  {patchVersion === archivePatch ? "Архив" : "Патч"} · {patchVersion}
                </Link>
                <ul className={styles.opinionLines}>
                  {entries.map(({ sourceUrl, platform, time, opinion, publishedAt, publishedDate, publishedLabel }) => (
                    <li key={sourceUrl}>
                      {opinion}{" "}
                      <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.source}
                        aria-label={`Мнение ${author.name} на ${time} · ${platform}${publishedLabel ? ` · ${publishedLabel}` : ""}`}>
                        {time} ↗
                      </a>
                      {publishedLabel && <time aria-hidden="true" className={styles.opinionDate} dateTime={publishedAt ?? publishedDate}>{publishedLabel}</time>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}
