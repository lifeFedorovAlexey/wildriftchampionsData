import type { Metadata } from "next";
import PageWrapper from "@/components/PageWrapper";
import TopPillLink from "@/components/TopPillLink";
import { archiveOpinions, archivePatch, creators } from "../creator-opinions.js";
import styles from "../creator-opinions.module.css";

export const metadata: Metadata = {
  title: "Стримеры и авторы Wild Rift",
  description: "Русскоязычные каналы о Wild Rift: разборы патчей, гайды и стримы.",
  alternates: { canonical: "/guides/creators" },
};

export default function GuideCreatorsPage() {
  const archiveAuthors: Set<string> = new Set(archiveOpinions.map(([, id]) => id));
  return (
    <PageWrapper
      title="Залетай на стрим"
      paragraphs={["Русскоязычные авторы Wild Rift: кому задать вопрос про патч, у кого разобрать катку и с кем просто посидеть в чате."]}
      topContent={<TopPillLink href="/guides">← К гайдам</TopPillLink>}
    >
      <section className={styles.section} aria-labelledby="guide-creators-title">
        <div className={styles.heading}>
          <div>
            <h2 id="guide-creators-title">Кого смотреть в Wild Rift</h2>
            <p>Плашка {archivePatch} означает, что мнение автора об этом патче уже есть в гайдах.</p>
          </div>
        </div>
        <ul className={styles.cards}>
          {creators.map((author) => (
            <li key={author.id} className={styles.card}>
              <h3>{author.name}</h3>
              {archiveAuthors.has(author.id) && <span className={styles.patch}>Мнения в гайдах · {archivePatch}</span>}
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
    </PageWrapper>
  );
}
