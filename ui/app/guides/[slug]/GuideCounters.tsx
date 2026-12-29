import Image from "next/image";
import data from "./counterpicks-wr.json";
import styles from "./GuideCounters.module.css";

const names: Record<string, string> = data.names;

export function hasCounterGuide(slug: string) {
  return Object.prototype.hasOwnProperty.call(names, slug);
}

export default function GuideCounters({ slug, lane }: { slug: string; lane: string }) {
  if (lane !== "top" || !hasCounterGuide(slug)) return null;
  const groups = [
    { label: "Кого взять против", rows: data.pairs.filter(p => p.against === slug), key: "pick" },
    { label: "Против кого брать", rows: data.pairs.filter(p => p.pick === slug), key: "against" },
  ] as const;
  return (
    <section className={styles.matchPanel} aria-label="Контрпики Cherkess">
      <div className={styles.matchHead}>
        <h2>Контрпики</h2>
        <a href="https://x.com/Cherkesslol/status/2137602143154549036" target="_blank" rel="noreferrer">Cherkess · LoL PC ↗</a>
      </div>
      <p className={styles.matchNote}>Мнение автора об игре на ПК. Для Wild Rift эти пары пока не подтверждены.</p>
      {groups.map(({ label, rows, key }) => rows.length > 0 && (
        <div key={key} className={styles.matchGroup}>
          <h3>{label}</h3>
          <div className={styles.matchRows}>
            {rows.map(pair => {
              const id = pair[key];
              return (
                <a className={styles.matchEntry} key={id} href={`/guides/${id}?lane=top`}>
                  <Image unoptimized src={data.iconBase + id + ".png"} alt="" width={42} height={42} />
                  <span>{names[id]}</span>
                  <span aria-hidden="true">›</span>
                </a>
              );
            })}
          </div>
          {rows.map(pair => pair.note && (
            <p key={pair[key]} className={styles.matchDetail}>
              {pair.note}{" "}
              <a href={"https://x.com/Cherkesslol/status/" + pair.reply} target="_blank" rel="noreferrer">Ответ автора ↗</a>
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}
