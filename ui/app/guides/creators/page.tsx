import type { Metadata } from "next";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import TopPillLink from "@/components/TopPillLink";
import { creators, opinionPatchesByAuthor, opinionStatsByPatch } from "../creator-opinions.js";
import styles from "../creator-opinions.module.css";

export const metadata: Metadata = {
  title: "Стримеры и авторы Wild Rift",
  description: "Русскоязычные каналы о Wild Rift: разборы патчей, гайды и стримы.",
  alternates: { canonical: "/guides/creators" },
};

export default function GuideCreatorsPage() {
  const patchesByAuthor = opinionPatchesByAuthor();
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
            <p>В каталог попадают YouTube-каналы с числом подписчиков больше 1 000.</p>
            <p>Плашка с номером патча означает, что мы добавили проверенное мнение из видео автора.
              В гайдах и патчноутах ссылка «Смотреть» ведёт на точный момент в ролике.</p>
            <p>Выжимки подготовлены с помощью ИИ. Возможны ошибки: сверяйтесь с роликом по таймкоду.</p>
            <details>
              <summary className={styles.action}>Как используем источники</summary>
              <p>Публикуем краткие пересказы с указанием автора и ссылкой на оригинал, не выкладываем полные расшифровки.
                Это не означает, что любой способ использования разрешён.</p>
              <p>
                <a className={styles.action} href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
                  Условия YouTube ↗
                </a>
                {" · "}
                <a className={styles.action} href="https://www.vsrf.ru/documents/all/33621/#page=23" target="_blank" rel="noopener noreferrer">
                  О правилах цитирования ↗
                </a>
                {" · "}
                <Link href="/support" className={styles.action}>Контакты для исправлений</Link>
              </p>
            </details>
          </div>
        </div>
        <div>
          <h3>Статистика разборов по патчам</h3>
          <p>Считаем только опубликованные мнения из видео и записей эфиров.</p>
          <ul>
            {opinionStatsByPatch().map(({ version, authors, videos, champions, opinions }) => (
              <li key={version}>
                <Link className={styles.action} href={`/patch-notes/${version}`}>Патч {version}</Link>
                {" · "}Авторов: {authors} · Видео: {videos} · Чемпионов: {champions} · Мнений: {opinions}
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.cards}>
          {creators.map((author) => {
            const versions = patchesByAuthor.get(author.id);
            return (
              <li key={author.id} className={styles.card}>
                <h3>{author.name}</h3>
                {versions?.length
                  ? <span className={styles.patch}>Мнения · {versions.join(" · ")}</span>
                  : <span className={styles.invitation}>Пока без проверенных мнений</span>}
                <div className={styles.invitation}>
                  <strong>{author.headline}</strong>
                  <p>{author.invitation}</p>
                </div>
                <a href={author.channelUrl} target="_blank" rel="noopener noreferrer" className={styles.action}>
                  Подписаться на {author.name} ↗
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </PageWrapper>
  );
}
