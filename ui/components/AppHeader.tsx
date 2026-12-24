"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FaBars, FaBookOpen, FaChartColumn, FaChartLine, FaChevronDown,
  FaComments, FaHeart, FaNewspaper, FaRankingStar, FaUser, FaXmark,
  FaCircleQuestion,
} from "react-icons/fa6";
import { activeSection, isCurrentPath, sections } from "@/lib/site-navigation.js";
import styles from "./AppHeader.module.css";

const mobileIcons = new Map([
  ["/", FaChartColumn], ["/tier-inq", FaRankingStar], ["/picks-bans", FaChartLine],
  ["/guides", FaBookOpen], ["/patch-notes", FaNewspaper],
  ["/quizzes", FaCircleQuestion], ["/me/chat", FaComments],
]);

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className={styles.brand} aria-label="Wildrift All Stats.ru" onClick={onClick}>
      <span className={styles.crest} aria-hidden="true" />
      <span className={styles.wordmark}>Wildrift All <span>Stats.ru</span></span>
    </Link>
  );
}

function Submenu({ items, onSelect }: {
  items: { label: string; href: string }[];
  onSelect: () => void;
}) {
  const pathname = usePathname();
  return items.map((link) => (
    <Link key={link.href} href={link.href} onClick={onSelect}
      aria-current={isCurrentPath(pathname, link.href) ? "page" : undefined}>
      {link.label}
    </Link>
  ));
}

export default function AppHeader() {
  const pathname = usePathname();
  const active = activeSection(pathname);
  const [open, setOpen] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1100px)");
    function reset() {
      mobile.current?.close();
      setOpen(null);
    }
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);

  function closeMobile() {
    mobile.current?.close();
  }

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Brand />
        <nav className={styles.desktop} ref={nav} aria-label="Разделы сайта"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
              nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
              setOpen(null);
            }
          }}>
          {sections.map((item) => {
            const expanded = open === item.href;
            const selected = item === active;
            return item.children ? (
              <div className={styles.group} key={item.href}>
                <button className={styles.entry} type="button" data-active={selected}
                  aria-expanded={expanded} aria-controls={"nav-" + item.href.slice(1)}
                  onClick={() => setOpen(expanded ? null : item.href)}>
                  {item.label}<FaChevronDown aria-hidden="true" />
                </button>
                <div id={"nav-" + item.href.slice(1)} className={styles.dropdown} hidden={!expanded}>
                  <Submenu items={item.children} onSelect={() => setOpen(null)} />
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={styles.entry}
                data-active={selected} aria-current={item === active ? "page" : undefined}
                onClick={() => setOpen(null)}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/me" className={styles.action} aria-label="Профиль">
          <FaUser aria-hidden="true" />
        </Link>
        <button type="button" className={styles.toggle} aria-label="Открыть меню"
          aria-haspopup="dialog" onClick={() => mobile.current?.showModal()}>
          <FaBars aria-hidden="true" />
        </button>
      </div>

      <dialog className={styles.mobile} ref={mobile} aria-label="Меню сайта"
        onClick={(event) => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
            closeMobile();
          }
        }}>
        <div className={styles.bar}>
          <Brand onClick={closeMobile} />
          <Link href="/me" className={styles.action} aria-label="Профиль" onClick={closeMobile}>
            <FaUser aria-hidden="true" />
          </Link>
          <button type="button" autoFocus className={styles.toggle} aria-label="Закрыть меню" onClick={closeMobile}>
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <nav className={styles.list} aria-label="Разделы сайта">
          {sections.map((item) => {
            const Icon = mobileIcons.get(item.href);
            const label = <>{Icon && <Icon aria-hidden="true" />}<span>{item.label}</span></>;
            return item.children ? (
              <details key={item.href} open>
                <summary data-active={item === active}>
                  {label}<FaChevronDown aria-hidden="true" />
                </summary>
                <Submenu items={item.children} onSelect={closeMobile} />
              </details>
            ) : (
              <Link key={item.href} href={item.href} onClick={closeMobile}
                aria-current={item === active ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
          <Link href="/support" onClick={closeMobile} aria-current={pathname === "/support" ? "page" : undefined}>
            <FaHeart aria-hidden="true" /><span>Поддержать</span>
          </Link>
        </nav>
      </dialog>
    </header>
  );
}
