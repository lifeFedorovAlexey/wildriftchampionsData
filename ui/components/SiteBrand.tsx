import Link from "next/link";
import styles from "./SiteBrand.module.css";

export default function SiteBrand({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link href="/" className={compact ? `${styles.brand} ${styles.compact}` : styles.brand}
      aria-label="Wildrift All Stats.ru" onClick={onClick}>
      <span className={styles.crest} aria-hidden="true" />
      <span className={styles.wordmark}>Wildrift All <span>Stats.ru</span></span>
    </Link>
  );
}
