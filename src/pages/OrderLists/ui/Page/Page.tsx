import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUp, ChevronRight, Download, RotateCcw } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/ui/PageHeader";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import Pagination from "@/components/ui/Pagination";
import StatusBadge from "@/components/ui/StatusBadge";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import { useOrders } from "@/store/useStoreEdits";
import { channelKey, getCustomer, money, type OrderStatus } from "@/lib/storeData";
import { downloadCSV } from "@/utils/csv";
import OrderDrawer from "../components/OrderDrawer";

const TABS: ("all" | OrderStatus)[] = ["all", "Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Refunded"];
const PAGE_SIZE = 12;
type SortKey = "date" | "total";

const OrdersList: React.FC = () => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const orders = useOrders();

  const [tab, setTab] = useState<(typeof TABS)[number]>("all");
  const [query, setQuery] = useState("");
  const [channel, setChannel] = useState("all");
  const [range, setRange] = useState("30");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);

  // Everything except the status tab, so tab counts reflect the other filters.
  const base = useMemo(() => {
    const since = range === "all" ? 0 : Date.now() - Number(range) * 86_400_000;
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (o.date.getTime() < since) return false;
      if (channel !== "all" && o.channel !== channel) return false;
      if (!q) return true;
      const c = getCustomer(o.customerId);
      return o.number.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.email.includes(q) || c.city.toLowerCase().includes(q);
    });
  }, [orders, range, channel, query]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: base.length };
    base.forEach((o) => (m[o.status] = (m[o.status] ?? 0) + 1));
    return m;
  }, [base]);

  const rows = useMemo(() => {
    const list = tab === "all" ? base : base.filter((o) => o.status === tab);
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => (sort.key === "date" ? a.date.getTime() - b.date.getTime() : a.total - b.total) * dir);
  }, [base, tab, sort]);

  useEffect(() => setPage(1), [tab, query, channel, range, sort]);
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const filtersOn = query || channel !== "all" || range !== "30" || tab !== "all";

  const toggleSort = (key: SortKey) => setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" }));
  const SortIcon = ({ k }: { k: SortKey }) =>
    sort.key === k ? sort.dir === "asc" ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" /> : null;

  const exportCsv = () =>
    downloadCSV(
      `souqly-orders-${new Date().toISOString().slice(0, 10)}.csv`,
      ["Order", "Date", "Customer", "Email", "City", "Items", "Channel", "Payment", "Total (USD)", "Status"],
      rows.map((o) => {
        const c = getCustomer(o.customerId);
        return [o.number, o.date.toISOString(), c.name, c.email, c.city, o.lines.reduce((s, l) => s + l.qty, 0), o.channel, o.payment, o.total, o.status];
      }),
    );

  return (
    <PageWrapper>
      <PageHeader
        title={t("orders.title")}
        subtitle={t("orders.subtitle", { n: counts.all.toLocaleString("en-US") })}
        actions={
          <button className="btn-secondary" onClick={exportCsv}>
            <Download className="h-4 w-4" /> {t("orders.exportCsv")}
          </button>
        }
      />

      <div className="card overflow-hidden">
        {/* status tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-line px-4 pt-2 sm:px-6">
          {TABS.map((s) => (
            <button
              key={s}
              onClick={() => setTab(s)}
              className={`relative flex shrink-0 items-center gap-2 px-3 py-3 text-[13.5px] font-medium transition-colors ${
                tab === s ? "text-brand-700" : "text-ink-muted hover:text-ink"
              }`}
            >
              {s === "all" ? t("orders.all") : t(`status.${s.toLowerCase()}`)}
              <span className={`num rounded-full px-1.5 py-px text-[11.5px] ${tab === s ? "bg-brand-50 text-brand-700" : "bg-gray-100 text-ink-muted"}`}>
                {(counts[s] ?? 0).toLocaleString("en-US")}
              </span>
              {tab === s && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-600" />}
            </button>
          ))}
        </div>

        {/* toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 px-4 py-4 sm:px-6">
          <SearchInput value={query} onChange={setQuery} placeholder={t("orders.searchPlaceholder")} className="w-full sm:w-72" />
          <Select
            label={t("orders.channel")}
            value={channel}
            onChange={setChannel}
            options={[
              { value: "all", label: t("orders.allChannels") },
              { value: "Online store", label: t("channel.online") },
              { value: "Mobile app", label: t("channel.app") },
              { value: "Marketplace", label: t("channel.marketplace") },
            ]}
          />
          <Select
            label={t("orders.dateRange")}
            value={range}
            onChange={setRange}
            options={[
              { value: "7", label: t("orders.last7") },
              { value: "30", label: t("orders.last30") },
              { value: "90", label: t("orders.last90") },
              { value: "all", label: t("orders.allTime") },
            ]}
          />
          {filtersOn && (
            <button
              className="btn-ghost-ui h-10"
              onClick={() => {
                setQuery("");
                setChannel("all");
                setRange("30");
                setTab("all");
              }}
            >
              <RotateCcw className="h-4 w-4" /> {t("orders.reset")}
            </button>
          )}
        </div>

        {rows.length === 0 ? (
          <EmptyState title={t("orders.noResults")} text={t("orders.noResultsText")} />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="table-ui">
                <thead>
                  <tr>
                    <th>{t("table.order")}</th>
                    <th>{t("table.customer")}</th>
                    <th>
                      <button className="inline-flex items-center gap-1 hover:text-ink" onClick={() => toggleSort("date")}>
                        {t("table.date")} <SortIcon k="date" />
                      </button>
                    </th>
                    <th>{t("orders.items")}</th>
                    <th>{t("orders.channel")}</th>
                    <th className="text-end">
                      <button className="inline-flex items-center gap-1 hover:text-ink" onClick={() => toggleSort("total")}>
                        <SortIcon k="total" /> {t("orders.total")}
                      </button>
                    </th>
                    <th>{t("table.status")}</th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((o) => {
                    const c = getCustomer(o.customerId);
                    return (
                      <tr key={o.id} className="cursor-pointer" onClick={() => setOpenId(o.id)}>
                        <td className="num font-medium text-ink"><bdi dir="ltr">{o.number}</bdi></td>
                        <td>
                          <div className="flex items-center gap-3">
                            <Avatar name={c.name} />
                            <div>
                              <div className="font-medium text-ink">{c.name}</div>
                              <div className="text-[12px] text-ink-muted">{c.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="num text-ink-muted">
                          {o.date.toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}
                          <div className="text-[12px] text-ink-faint">{o.date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })}</div>
                        </td>
                        <td className="num">{o.lines.reduce((s, l) => s + l.qty, 0)}</td>
                        <td className="text-ink-muted">{t(`channel.${channelKey(o.channel)}`)}</td>
                        <td className="num text-end font-semibold text-ink">{money(o.total)}</td>
                        <td>
                          <StatusBadge status={o.status} />
                        </td>
                        <td className="text-ink-faint">
                          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pagination page={page} pageSize={PAGE_SIZE} total={rows.length} onPage={setPage} />
          </>
        )}
      </div>

      <OrderDrawer order={orders.find((o) => o.id === openId) ?? null} onClose={() => setOpenId(null)} />
    </PageWrapper>
  );
};

export default OrdersList;
