"use client";

import FilterChips from "./ui/FilterChips";

type RangeValue = "week" | "month" | "all";

type Props = {
  value: RangeValue;
  onChange: (v: RangeValue) => void;
};

export default function RangeFilter({ value, onChange }: Props) {
  return (
    <FilterChips<RangeValue>
      label="Период"
      value={value}
      onChange={onChange}
      options={[
        { key: "week", label: "Неделя" },
        { key: "month", label: "Месяц" },
        { key: "all", label: "Всё" },
      ]}
    />
  );
}
