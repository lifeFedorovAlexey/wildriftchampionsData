import type { Metadata } from "next";
import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";
import CreatorAvatar from "../CreatorAvatar";
import { creators, opinionPatchesByAuthor, opinionStatsByPatch } from "../creator-opinions.js";
import { creatorProfilesByAuthor } from "../creator-profiles.js";
import styles from "../creator-opinions.module.css";

export const metadata: Metadata = {
  title: "Кого смотреть в Wild Rift",
  description: "Русскоязычные разборы патчей, гайды и эфиры Wild Rift.",
  alternates: { canonical: "/guides/creators" },
};

export default function GuideCreatorsPage() {
  const patchesByAuthor = opinionPatchesByAuthor();
  const profilesByAuthor = creatorProfilesByAuthor();
  const patchStats = opinionStatsByPatch().sort((left, right) => right.version.localeCompare(left.version));

  return (
    <PageWrapper
      title="Кого смотреть в Wild Rift"
      paragraphs={["Русскоязычные разборы патчей, гайды и эфиры Wild Rift."]}
    >
      <div className={styles.catalogSection}>
        <section className={styles.catalogAuthors} aria-labelledby="guide-creators-title">
          <h2 id="guide-creators-title">Русскоязычные авторы</h2>
          <ul className={styles.catalogCards}>
            {creators.map((author) => {
              const versions = patchesByAuthor.get(author.id) ?? [];
              const profile = profilesByAuthor.get(author.id);
              return (
                <li key={author.id} className={styles.catalogCard}>
                  <div className={styles.catalogIdentity}>
                    <CreatorAvatar id={author.id} name={author.name} size={42} className={styles.catalogAvatar} />
                    <div className={styles.catalogIdentityText}>
                      <h3 className={styles.catalogName}>{author.name}</h3>
                      {versions.length > 0 ? (
                        <div className={styles.catalogPatchList} aria-label="Патчи с опубликованными мнениями">
                          {versions.map((version) => (
                            <span className={styles.catalogPatch} key={version}>{version}</span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  {profile?.description ? <p className={styles.catalogDescription}>{profile.description}</p> : null}
                  <a
                    href={author.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.catalogAction}
                    aria-label={"Подписаться на " + author.name + " на YouTube"}
                  >
                    Подписаться ↗
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <aside className={styles.catalogMeta} aria-label="О каталоге">
          <details className={styles.catalogDisclosure}>
            <summary className={styles.catalogDisclosureSummary}>Как устроен каталог</summary>
            <div className={styles.catalogDisclosureBody}>
              <p>В каталог попадают YouTube-каналы с числом подписчиков больше 1 000.</p>
              <p>Плашка с номером патча означает, что мы добавили проверенное мнение из видео автора.
                В гайдах и патчноутах ссылка «Смотреть» ведёт на точный момент в ролике.</p>
              <p>Выжимки подготовлены с помощью ИИ. Возможны ошибки: сверяйтесь с роликом по таймкоду.</p>
              <p>Публикуем краткие пересказы с указанием автора и ссылкой на оригинал, не выкладываем полные расшифровки.
                Это не означает, что любой способ использования разрешён.</p>
              <p className={styles.catalogSourceLinks}>
                <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">Условия YouTube ↗</a>
                <a href="https://www.vsrf.ru/documents/all/33621/#page=23" target="_blank" rel="noopener noreferrer">О правилах цитирования ↗</a>
                <Link href="/support">Контакты для исправлений</Link>
              </p>
            </div>
          </details>

          <details className={styles.catalogStats}>
            <summary className={styles.catalogDisclosureSummary}>Статистика по патчам</summary>
            <p className={styles.catalogStatsNote}>Считаем только опубликованные мнения из видео и записей эфиров.</p>
            <table className={styles.catalogStatsTable}>
              <thead>
                <tr>
                  <th scope="col">Патч</th>
                  <th scope="col">Авторы</th>
                  <th scope="col">Видео</th>
                  <th scope="col">Чемпионы</th>
                  <th scope="col">Мнения</th>
                </tr>
              </thead>
              <tbody>
                {patchStats.map(({ version, authors, videos, champions, opinions }) => (
                  <tr key={version}>
                    <td data-label="Патч"><Link href={"/patch-notes/" + version}>Патч {version}</Link></td>
                    <td data-label="Авторы">{authors}</td>
                    <td data-label="Видео">{videos}</td>
                    <td data-label="Чемпионы">{champions}</td>
                    <td data-label="Мнения">{opinions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </aside>
      </div>
    </PageWrapper>
  );
}
