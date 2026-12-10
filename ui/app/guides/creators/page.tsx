import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageWrapper from "@/components/PageWrapper";
import CreatorAvatar from "../CreatorAvatar";
import { opinionPatchesByAuthor, opinionStatsByPatch } from "../creator-opinions.js";
import { catalogCreators } from "../creator-catalog.js";
import { creatorChannelRegions } from "../creator-channel-regions.js";
import { creatorProfilesByAuthor } from "../creator-profiles.js";
import { internationalCreators, internationalRegionSource } from "../international-creators.js";
import styles from "../creator-opinions.module.css";

export const metadata: Metadata = {
  title: "Кого смотреть в Wild Rift",
  description: "Разборы патчей, гайды и эфиры Wild Rift из разных стран.",
  alternates: { canonical: "/guides/creators" },
};

export default function GuideCreatorsPage() {
  const patchesByAuthor = opinionPatchesByAuthor();
  const profilesByAuthor = creatorProfilesByAuthor();
  const patchStats = opinionStatsByPatch().sort((left, right) => right.version.localeCompare(left.version));

  return (
    <PageWrapper
      title="Кого смотреть в Wild Rift"
      paragraphs={["Разборы патчей, гайды и эфиры Wild Rift из разных стран."]}
    >
      <div className={styles.catalogSection}>
        <section className={styles.catalogAuthors} aria-labelledby="guide-creators-title">
          <h2 id="guide-creators-title">Русскоязычные авторы</h2>
          <ul className={styles.catalogCards}>
            {catalogCreators.map((author) => (
              <CreatorCard
                key={author.id}
                author={author}
                versions={patchesByAuthor.get(author.id) ?? []}
                description={profilesByAuthor.get(author.id)?.description}
                region={creatorChannelRegions[author.id as keyof typeof creatorChannelRegions]}
              />
            ))}
          </ul>
        </section>

        <section className={styles.catalogAuthors} aria-labelledby="international-creators-title">
          <h2 id="international-creators-title">Зарубежные авторы</h2>
          <ul className={styles.catalogCards}>
            {internationalCreators.map((author) => (
              <CreatorCard key={author.id} author={author} description={author.description}
                region={{ code: author.countryCode, label: author.country }} />
            ))}
          </ul>
          <p className={styles.catalogRegionNote}>
            Флаг показывает страну из профиля канала или <a href={internationalRegionSource} target="_blank" rel="noopener noreferrer">
              регион, который автор представлял у Riot ↗
            </a>.
          </p>
        </section>

        <aside className={styles.catalogMeta} aria-label="О каталоге">
          <details className={styles.catalogDisclosure}>
            <summary className={styles.catalogDisclosureSummary}>Как устроен каталог</summary>
            <div className={styles.catalogDisclosureBody}>
              <p>В каталог попадают YouTube-каналы с числом подписчиков больше 1 000.</p>
              <p>Плашка с номером патча означает, что мы добавили проверенное мнение из видео автора.
                Таймкод в гайде и ссылка «Смотреть» в патчноуте ведут на точный момент в ролике.</p>
              <p>В первом списке флаг показывает страну из профиля канала на YouTube, а не гражданство автора.
                Если страна в профиле не указана, флага нет.</p>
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


function CreatorCard({ author, description, versions = [], region }: {
  author: { id: string; name: string; channelUrl: string };
  description?: string;
  versions?: string[];
  region?: { code: string; label: string };
}) {
  return (
    <li className={styles.catalogCard}>
      <div className={styles.catalogIdentity}>
        <CreatorAvatar id={author.id} name={author.name} size={42} className={styles.catalogAvatar} />
        <div className={styles.catalogIdentityText}>
          <h3 className={styles.catalogName}>{author.name}</h3>
          {region && (
            <span className={styles.catalogCountry}>
              <Image src={`/creator-flags/${region.code}.svg`} width={18} height={12} alt="" unoptimized />
              {region.label}
            </span>
          )}
          {versions.length > 0 && (
            <div className={styles.catalogPatchList} aria-label="Патчи с опубликованными мнениями">
              {versions.map((version) => <span className={styles.catalogPatch} key={version}>{version}</span>)}
            </div>
          )}
        </div>
      </div>
      {description && <p className={styles.catalogDescription}>{description}</p>}
      <a href={author.channelUrl} target="_blank" rel="noopener noreferrer" className={styles.catalogAction}
        aria-label={"Подписаться на " + author.name + " на YouTube"}>
        Подписаться ↗
      </a>
    </li>
  );
}
