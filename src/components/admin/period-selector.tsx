"use client";

import { type DashboardPeriod } from "@/types/admin";
import { cn } from "@/lib/utils";

type PeriodSelectorProps = {
  readonly value: DashboardPeriod;
  readonly onChange: (value: DashboardPeriod) => void;
};

const periods: readonly { readonly label: string; readonly value: DashboardPeriod }[] = [
  { label: "7d", value: "7d" },
  { label: "30d", value: "30d" },
  { label: "90d", value: "90d" },
] as const;

export function PeriodSelector({
  value,
  onChange,
}: PeriodSelectorProps): React.JSX.Element {
  return (
    <div className="flex w-fit gap-1 rounded-lg bg-muted p-1" role="group">
      {periods.map((period) => (
        <button
          key={period.value}
          type="button"
          aria-pressed={value === period.value}
          onClick={() => onChange(period.value)}
          className={cn(
            "min-w-14 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
            value === period.value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
