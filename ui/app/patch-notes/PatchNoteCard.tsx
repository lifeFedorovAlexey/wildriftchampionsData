import Image from "next/image";
import Link from "next/link";
import type { PatchNoteSummary } from "./patch-notes-lib";
import { formatPatchDate, patchChangeAnchor } from "./patch-notes-shared";
import { getPatchReview } from "./patch-reviews";
import styles from "./patch-notes.module.css";

const PREVIEW_GROUPS = [
  { tone: "buff", label: "Усиления", symbol: "↑" },
  { tone: "nerf", label: "Ослабления", symbol: "↓" },
  { tone: "adjustment", label: "Изменения", symbol: "⚙︎" },
  { tone: "rework", label: "Переработки", symbol: "⟳" },
  { tone: "new", label: "Новое", symbol: "+" },
  { tone: "removed", label: "Удалено", symbol: "−" },
] as const;

// Official Wild Rift Nocturne splash; the patch masthead is a flat teal teaser.
// Source: https://wildrift.leagueoflegends.com/ru-ru/champions/nocturne/
const PATCH_ARTWORK: Record<string, string> = {
  "7.3b": "/patch-art/nocturne.jpg",
};
export default function PatchNoteCard({ patch, patchIndex }: { patch: PatchNoteSummary; patchIndex: number }) {
  const patchHref = `/patch-notes/${encodeURIComponent(patch.version)}`;
  const artwork = PATCH_ARTWORK[patch.version.toLowerCase()] || patch.imageUrl || null;
  const groups = PREVIEW_GROUPS.map((group) => ({
    ...group,
    icons: patch.iconPreviews?.[group.tone] || [],
  })).filter((group) => group.icons.length);
  const review = getPatchReview(patch.version);
  return (
    <article className={styles.card}>
      {artwork && (
        <div className={styles.cardArtwork} aria-hidden="true">
          <Image
            src={artwork}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 650px"
            loading={patchIndex === 0 && /^\/(?!\/)/.test(artwork) ? "eager" : "lazy"}
            unoptimized
          />
        </div>
      )}
      <div className={styles.cardContent}>
        <header className={styles.cardHeader}>
          <div className={styles.cardHeading}>
            <div className={styles.cardKicker}>WILD RIFT <span aria-hidden="true">/</span> ОБНОВЛЕНИЕ</div>
            <div className={styles.cardMeta}>
              <Link className={styles.patchLink} href={patchHref} aria-label={`Открыть все изменения патча ${patch.version}`}>
                <h2 className={styles.version}>{patch.version}</h2>
              </Link>
              <time dateTime={patch.publishedAt || undefined}>{formatPatchDate(patch.publishedAt)}</time>
            </div>
          </div>
          {review ? (
            <div className={styles.videoPreview}>
              <a className={styles.videoThumbnail} href={review.url} target="_blank" rel="noopener noreferrer" aria-label={`${review.title} — открыть на ${review.provider}`}>
                <Image src={review.thumbnail} alt="" width={320} height={180} unoptimized />
                <span className={styles.videoPlay} aria-hidden="true">▶︎</span>
              </a>
              <span className={styles.videoCaption}>
                <span>INQGAMES</span>
                <strong>Видеообзор</strong>
                <span className={styles.videoLinks}>
                  <a href={review.url} target="_blank" rel="noopener noreferrer">Смотреть на {review.provider}</a>
                  {review.alternateUrl && <a href={review.alternateUrl} target="_blank" rel="noopener noreferrer">{review.alternateProvider}</a>}
                </span>
                {review.extraReviews.map(({ author, url }) => (
                  <span key={url} className={styles.videoLinks}>
                    <a href={url} target="_blank" rel="noopener noreferrer">Обзор {author} на YouTube ↗</a>
                  </span>
                ))}
              </span>
            </div>
          ) : (
            <div className={`${styles.videoPreview} ${styles.videoPlaceholder}`} role="note" aria-label="Видеообзор не добавлен">
              <span className={`${styles.videoThumbnail} ${styles.emptyVideoThumbnail}`}>
              <svg
                className={styles.missingVideoIcon}
                width="34"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#91a4bd"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="6" width="12" height="12" rx="2" />
                <path d="m15 10 6-3v10l-6-3" />
              </svg>
              </span>
              <span className={styles.videoCaption}>
                <span>INQGAMES</span>
                <strong>Видеообзор</strong>
                <span>Тут мог бы быть ролик INQ, но кто-то не занёс за проезд</span>
              </span>
            </div>
          )}
          <Link className={styles.readPatch} href={patchHref}>Все изменения</Link>
        </header>
        {groups.length > 0 && <div className={styles.previewGroups}>
          {groups.map(({ tone, label, symbol, icons }) => {
            return (
              <section key={tone} className={`${styles.previewGroup} ${styles[tone]} ${icons.length > 16 ? styles.previewGroupWide : ""}`} aria-label={label}>
                <h3 className={styles.previewHeading}>
                  <span className={styles.previewSymbol} aria-hidden="true">{symbol}</span>
                  {label}
                </h3>
                <ul className={styles.previewEntities}>
                  {icons.map((icon) => (
                    <li
                      key={`${icon.entityKind}-${icon.entitySlug || icon.entityName}`}
                      className={styles.previewEntity}
                      title={icon.entityName}
                    >
                      <Link
                        className={styles.previewEntityLink}
                        href={`${patchHref}#${encodeURIComponent(patchChangeAnchor(icon, tone))}`}
                        aria-label={`${icon.entityName}: ${label.toLocaleLowerCase("ru-RU")} в патче ${patch.version}`}
                      >
                        <span className={styles.previewIcon}>
                          <Image src={icon.imageUrl} alt="" width={48} height={48} unoptimized />
                        </span>
                        <span className={styles.previewName}>{icon.entityName.toLocaleLowerCase("ru-RU")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>}
      </div>
    </article>
  );
}
