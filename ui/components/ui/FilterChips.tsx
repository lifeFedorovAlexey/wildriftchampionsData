"use client";

import styles from "./FilterChips.module.css";

type Props<T extends string | number> = {
  label: string;
  value: T;
  onChange: (key: T) => void;
  options: ReadonlyArray<{ key: T; label: string }>;
  disabledKeys?: ReadonlyArray<T>;
  fiveRanks?: boolean;
};

export default function FilterChips<T extends string | number>({
  label, value, onChange, options, disabledKeys = [], fiveRanks = false,
}: Props<T>) {
  return (
    <div
      className={fiveRanks ? styles.fiveRanks : styles.group}
      role="group"
      aria-label={label}
    >
      {options.map((opt) => {
        const active = opt.key === value;
        const disabled = disabledKeys.includes(opt.key);

        return (
          <button
            key={opt.key}
            data-snow="chip"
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
