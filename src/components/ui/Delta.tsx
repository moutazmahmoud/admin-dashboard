import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

/** Change vs previous period. `invert` for metrics where down is good. */
export default function Delta({ value, invert = false }: { value: number; invert?: boolean }) {
  const flat = Math.abs(value) < 0.05;
  const up = value > 0;
  const good = invert ? !up : up;
  const Icon = flat ? ArrowRight : up ? ArrowUpRight : ArrowDownRight;
  const tone = flat ? "bg-gray-100 text-ink-muted" : good ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700";
  return (
    <span className={`num inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[12px] font-semibold ${tone}`}>
      <Icon className={`h-3.5 w-3.5 ${flat ? "rtl:-scale-x-100" : ""}`} strokeWidth={2.4} />
      {Math.abs(value).toFixed(1)}%
    </span>
  );
}
