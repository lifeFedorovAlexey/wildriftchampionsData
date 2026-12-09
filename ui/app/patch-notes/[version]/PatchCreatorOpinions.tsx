import Link from "next/link";
import { opinionsForPatch } from "@/app/guides/creator-opinions.js";
import sharedStyles from "@/app/guides/creator-opinions.module.css";
import type { PatchNote } from "../patch-notes-lib";
import styles from "./patch-creator-opinions.module.css";

type Opinion = ReturnType<typeof opinionsForPatch>[number];

function groupOpinions(patch: Pick<PatchNote, "version" | "changes">) {
  const byChampion = new Map<string, Opinion[]>();
  const opinions = opinionsForPatch(patch.version);
  for (const opinion of opinions) {
    const group = byChampion.get(opinion.championSlug) || [];
    group.push(opinion);
    byChampion.set(opinion.championSlug, group);
  }
  return [...byChampion].map(([slug, entries]) => ({
    slug,
    name: patch.changes.find((change) => change.entityKind === "champion" && change.entitySlug === slug)?.entityName || slug,
    entries,
  }));
}

export default function PatchCreatorOpinions({ patch }: { patch: Pick<PatchNote, "version" | "changes"> }) {
  const groups = groupOpinions(patch);
  if (!groups.length) return null;

  return (
    <section id="creator-opinions" className={sharedStyles.section} aria-labelledby="patch-creator-opinions-title">
      <header className={sharedStyles.heading}>
        <div>
          <span className={sharedStyles.patch}>Архив · {patch.version}</span>
          <h2 id="patch-creator-opinions-title">Мнения стримеров</h2>
          <p>Как авторы оценили правки чемпионов. Это их мнения, а не часть официального патчноута Riot.</p>
        </div>
        <Link href="/guides/creators" className={sharedStyles.action}>Все авторы и каналы →</Link>
      </header>
      <div className={styles.groups}>
        {groups.map(({ slug, name, entries }) => (
          <details key={slug} className={styles.group}>
            <summary>{name} <span className={styles.count}>· мнений: {entries.length}</span></summary>
            <ul className={styles.entries}>
              {entries.map(({ author, opinion, sourceUrl, time }) => (
                <li key={author.id} className={styles.entry}>
                  <p><strong>{author.name}:</strong> {opinion}</p>
                  <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={sharedStyles.action}
                    aria-label={`Мнение ${author.name} о чемпионе ${name} на ${time} в YouTube`}>
                    Смотреть момент · {time} ↗
                  </a>
                </li>
              ))}
            </ul>
            <Link href={`/guides/${slug}#creator-opinions`} className={sharedStyles.action}>
              Открыть гайд →
            </Link>
          </details>
        ))}
      </div>
    </section>
  );
}
