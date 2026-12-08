import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Pagination({ page, pageSize, total, onPage }: { page: number; pageSize: number; total: number; onPage: (p: number) => void }) {
  const { t } = useTranslation();
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);

  // 1 … 4 5 6 … 20
  const nums: (number | "…")[] = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) nums.push(p);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-3.5">
      <span className="num text-[13px] text-ink-muted">
        {t("table.showing", { from: from.toLocaleString("en-US"), to: to.toLocaleString("en-US"), total: total.toLocaleString("en-US") })}
      </span>
      <div className="flex items-center gap-1">
        <button className="icon-btn h-8 w-8 disabled:opacity-40" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label={t("table.previous")}>
          <ChevronLeft className="h-4 w-4 rtl:-scale-x-100" />
        </button>
        {nums.map((n, i) =>
          n === "…" ? (
            <span key={`e${i}`} className="px-1.5 text-ink-faint">…</span>
          ) : (
            <button
              key={n}
              onClick={() => onPage(n)}
              aria-current={n === page ? "page" : undefined}
              className={`num h-8 min-w-[32px] rounded-lg px-2 text-[13px] font-medium transition-colors ${
                n === page ? "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100" : "text-ink-muted hover:bg-gray-100 hover:text-ink"
              }`}
            >
              {n}
            </button>
          ),
        )}
        <button className="icon-btn h-8 w-8 disabled:opacity-40" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label={t("table.next")}>
          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
        </button>
      </div>
    </div>
  );
}
