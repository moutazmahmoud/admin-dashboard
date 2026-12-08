import { Search, X } from "lucide-react";

export default function SearchInput({ value, onChange, placeholder, className = "" }: { value: string; onChange: (v: string) => void; placeholder: string; className?: string }) {
  return (
    <label className={`relative block ${className}`}>
      <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-[10px] border border-line bg-white pe-9 ps-9 text-[13.5px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition placeholder:text-ink-faint focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand-100"
      />
      {value && (
        <button onClick={() => onChange("")} className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-faint hover:bg-gray-100 hover:text-ink" aria-label="Clear search">
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </label>
  );
}
