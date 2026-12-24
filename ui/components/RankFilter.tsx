"use client";

import { RANK_OPTIONS } from "./screensConstants";
import styles from "./RankFilter.module.css";

export type RankKey = (typeof RANK_OPTIONS)[number]["key"];

type RankFilterProps<T extends string = RankKey> = {
  value: T;
  onChange: (key: T) => void;
  options?: ReadonlyArray<{ key: T; label: string }>;
  disabledKeys?: ReadonlyArray<T>;
};

export function RankFilter<T extends string = RankKey>({
  value,
  onChange,
  options = RANK_OPTIONS as unknown as ReadonlyArray<{ key: T; label: string }>,
  disabledKeys = [],
}: RankFilterProps<T>) {
  return (
    <div
      className={options.length === 5 ? styles.fiveRanks : styles.rankFilter}
      role="group"
      aria-label="Ранг"
    >
      {options.map((opt) => {
        const active = opt.key === value;
        const disabled = disabledKeys.includes(opt.key);

        return (
          <button
            key={opt.key}
            type="button"
            className={styles.chip}
            aria-pressed={active}
            disabled={disabled}
            onClick={() => onChange(opt.key)}
            title={disabled ? "Нет статистики по чемпиону" : opt.label}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export default RankFilter;
