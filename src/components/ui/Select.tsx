import { ChevronDown } from "lucide-react";

type Opt = { value: string; label: string };

/** Native select styled to match the inputs (keyboard and screen-reader friendly). */
export default function Select({
  value,
  onChange,
  options,
  label,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  options: Opt[];
  label: string;
  className?: string;
}) {
  return (
    <label className={`relative inline-flex ${className}`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full cursor-pointer appearance-none rounded-[10px] border border-line bg-white pe-9 ps-3.5 text-[13.5px] font-medium text-ink-soft shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition hover:bg-gray-50 focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-100"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
    </label>
  );
}
