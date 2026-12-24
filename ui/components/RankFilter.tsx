"use client";

import { RANK_OPTIONS } from "./screensConstants";
import FilterChips from "./ui/FilterChips";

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
    <FilterChips
      label="Ранг"
      fiveRanks={options.length === 5}
      value={value}
      onChange={onChange}
      options={options}
      disabledKeys={disabledKeys}
    />
  );
}

export default RankFilter;
