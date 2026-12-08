import { FC, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AlertTriangle, Boxes, Minus, PackageX, Plus, Wallet } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/ui/PageHeader";
import SearchInput from "@/components/ui/SearchInput";
import ProductThumb from "@/components/ui/ProductThumb";
import StockBadge from "@/components/ui/StockBadge";
import EmptyState from "@/components/ui/EmptyState";
import { useOrders, useProducts, useStoreEdits } from "@/store/useStoreEdits";
import { count, money, productSales, stockLevel } from "@/lib/storeData";

type Filter = "all" | "low" | "out";

const ProductsStock: FC = () => {
  const { t } = useTranslation();
  const products = useProducts();
  const orders = useOrders();
  const setStock = useStoreEdits((s) => s.setStock);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  // Average units per day over the last 30 days, for "days of cover".
  const velocity = useMemo(() => {
    const since = Date.now() - 30 * 86_400_000;
    const s = productSales(orders.filter((o) => o.date.getTime() >= since));
    return new Map([...s.entries()].map(([id, v]) => [id, v.units / 30]));
  }, [orders]);

  const totals = useMemo(
    () => ({
      units: products.reduce((s, p) => s + p.stock, 0),
      value: products.reduce((s, p) => s + p.stock * p.cost, 0),
      low: products.filter((p) => stockLevel(p) === "low").length,
      out: products.filter((p) => stockLevel(p) === "out").length,
    }),
    [products],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (filter === "all" ? true : filter === "low" ? stockLevel(p) !== "in" : stockLevel(p) === "out"))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
      .sort((a, b) => a.stock / Math.max(a.reorderAt, 1) - b.stock / Math.max(b.reorderAt, 1));
  }, [products, filter, query]);

  const kpis = [
    { label: t("inventory.unitsInStock"), value: count(totals.units), Icon: Boxes, tone: "bg-brand-50 text-brand-600 ring-brand-100" },
    { label: t("inventory.stockValue"), value: money(totals.value), Icon: Wallet, tone: "bg-emerald-50 text-emerald-600 ring-emerald-100" },
    { label: t("inventory.lowStock"), value: count(totals.low), Icon: AlertTriangle, tone: "bg-amber-50 text-amber-600 ring-amber-100" },
    { label: t("inventory.outOfStock"), value: count(totals.out), Icon: PackageX, tone: "bg-rose-50 text-rose-600 ring-rose-100" },
  ];

  return (
    <PageWrapper>
      <PageHeader title={t("inventory.title")} subtitle={t("inventory.subtitle")} />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ label, value, Icon, tone }) => (
          <div key={label} className="card card-pad flex-row items-center gap-4">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${tone}`}>
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[13px] font-medium text-ink-muted">{label}</div>
              <div className="num mt-0.5 text-[22px] font-semibold tracking-tight text-ink">{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="segmented" role="group">
            {(["all", "low", "out"] as Filter[]).map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(`inventory.filter_${f}`)}
              </button>
            ))}
          </div>
          <SearchInput value={query} onChange={setQuery} placeholder={t("productsPage.search")} className="w-full sm:w-72" />
        </div>

        {rows.length === 0 ? (
          <EmptyState title={t("inventory.allGood")} text={t("inventory.allGoodText")} />
        ) : (
          <div className="overflow-x-auto">
            <table className="table-ui">
              <thead>
                <tr>
                  <th>{t("table.product")}</th>
                  <th>{t("inventory.status")}</th>
                  <th className="min-w-[180px]">{t("inventory.level")}</th>
                  <th className="text-end">{t("inventory.daysCover")}</th>
                  <th className="text-end">{t("inventory.value")}</th>
                  <th className="text-center">{t("inventory.adjust")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const level = stockLevel(p);
                  const cap = Math.max(p.reorderAt * 4, p.stock, 1);
                  const v = velocity.get(p.id) ?? 0;
                  const cover = v > 0 ? Math.floor(p.stock / v) : null;
                  return (
                    <tr key={p.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <ProductThumb product={p} size={40} />
                          <div>
                            <Link to={`/products/${p.id}`} className="font-medium text-ink hover:text-brand-700">{p.name}</Link>
                            <div className="num text-[12px] text-ink-faint">{p.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td><StockBadge product={p} showCount={false} /></td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className={`h-full rounded-full ${level === "in" ? "bg-emerald-500" : level === "low" ? "bg-amber-400" : "bg-rose-500"}`}
                              style={{ width: `${(p.stock / cap) * 100}%` }}
                            />
                            <span className="absolute inset-y-0 w-px bg-ink/30" style={{ insetInlineStart: `${(p.reorderAt / cap) * 100}%` }} title={t("productDetails.reorderAt", { n: p.reorderAt })} />
                          </div>
                          <span className="num w-10 text-end text-[13px] font-semibold text-ink">{p.stock}</span>
                        </div>
                      </td>
                      <td className={`num text-end ${cover !== null && cover < 7 ? "font-semibold text-rose-600" : ""}`}>
                        {cover === null ? "—" : t("inventory.days", { n: cover })}
                      </td>
                      <td className="num text-end">{money(p.stock * p.cost)}</td>
                      <td>
                        <div className="flex items-center justify-center gap-1.5">
                          <div className="inline-flex items-center rounded-[10px] border border-line">
                            <button className="flex h-8 w-8 items-center justify-center text-ink-muted hover:text-ink disabled:opacity-40" disabled={p.stock <= 0} onClick={() => setStock(p.id, p.stock - 1)} aria-label="-1">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="num w-9 border-x border-line text-center text-[13px] font-medium leading-8">{p.stock}</span>
                            <button className="flex h-8 w-8 items-center justify-center text-ink-muted hover:text-ink" onClick={() => setStock(p.id, p.stock + 1)} aria-label="+1">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          {level !== "in" && (
                            <button className="btn-secondary btn-sm" onClick={() => setStock(p.id, p.reorderAt * 4)}>
                              {t("inventory.restock")}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default ProductsStock;
