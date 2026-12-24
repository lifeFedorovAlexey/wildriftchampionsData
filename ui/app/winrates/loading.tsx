import PageWrapper from "@/components/PageWrapper";
import styles from "./WinratesClient.module.css";
import tableStyles from "./WinratesTable.module.css";

function SkeletonRow({ index }: { index: number }) {
  return (
    <div className={`${tableStyles.grid} ${tableStyles.row}`}>
      <div className={tableStyles.index}>{index}</div>
      <div className={tableStyles.heroCell}>
        <span className={styles.skeletonAvatar} />
        <span className={styles.skeletonName} />
      </div>
      <div><span className={styles.skeletonTier} /></div>
      {["winRate", "pickRate", "banRate"].map((key) => (
        <div key={key}><span className={styles.skeletonMetric} /></div>
      ))}
    </div>
  );
}

export default function Loading() {
  return (
    <PageWrapper
      title="Винрейты, пики и баны чемпионов Wild Rift"
      paragraphs={[
        "Смотри актуальную силу чемпионов по линиям и рангам: винрейт, пикрейт, банрейт и итоговый тир на одном экране.",
      ]}
    >
      <div className={styles.shell}>
        <section className={styles.filtersPanel}>
          <div className={styles.filterSection}>
            <div className={styles.skeletonFilterBlock}>
              <div className={styles.skeletonChips}>
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={`rank-${index}`} className={styles.skeletonChip} />
                ))}
              </div>
              <div className={styles.skeletonLanes}>
                {Array.from({ length: 5 }, (_, index) => (
                  <span key={`lane-${index}`} className={styles.skeletonLane} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.tableFrame} style={{ minHeight: "720px" }}>
          <strong className="sr-only">Сводная таблица</strong>
          <p className={styles.tableMeta}>Загружаем свежий срез…</p>

          <div className={tableStyles.wrap}>
            <div className={`${tableStyles.grid} ${tableStyles.header}`}>
              <span className={tableStyles.index}>#</span>
              <span className={tableStyles.heroHeading}>Чемпион</span>
              <span>Тир</span>
              <span>WR</span>
              <span>PR</span>
              <span>BR</span>
            </div>

            {Array.from({ length: 12 }, (_, index) => (
              <SkeletonRow key={index} index={index + 1} />
            ))}
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
