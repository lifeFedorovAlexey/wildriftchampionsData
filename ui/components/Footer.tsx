import Image from "next/image";
import SiteBrand from "./SiteBrand";
import styles from "./Footer.module.css";

const sourceLinks = [
  { href: "https://lolm.qq.com", label: "lolm.qq.com" },
  {
    href: "https://wildrift.leagueoflegends.com",
    label: "wildrift.leagueoflegends.com",
  },
];

const SUPPORT_LINK = "https://boosty.to/lifeonfire/donate";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.shell}>
        <div className={styles.main}>
          <div className={styles.site}>
            <SiteBrand compact />
          </div>

          <div className={styles.sources}>
            <h2>Источники данных</h2>
            {sourceLinks.map(({ href, label }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                {label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className={styles.support}>
            <a href={SUPPORT_LINK} target="_blank" rel="noopener noreferrer" className={styles.boosty}>
              <Image src="/boosty-logo.svg" alt="Boosty" width={897} height={317} unoptimized />
            </a>
            <a href={SUPPORT_LINK} target="_blank" rel="noopener noreferrer" className={styles.qr}>
              <Image src="/boosty-donate-qr.png" alt="QR-код для поддержки проекта"
                width={116} height={116} sizes="116px" />
            </a>
          </div>
        </div>

        <div className={styles.legal}>
          <p>© 2026 wildrift all stats.ru</p>
          <p>Фан-проект. Права на оригинальный контент принадлежат соответствующим правообладателям.</p>
        </div>
      </div>
    </footer>
  );
}
