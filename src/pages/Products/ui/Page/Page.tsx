import { FC, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LayoutGrid, List, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/ui/PageHeader";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import ProductThumb from "@/components/ui/ProductThumb";
import StockBadge from "@/components/ui/StockBadge";
import EmptyState from "@/components/ui/EmptyState";
import { usePopover } from "@/hooks/usePopover";
import { useOrders, useProducts, useStoreEdits } from "@/store/useStoreEdits";
import { useModalStore } from "@/store/useModalStore";
import { categories, count, money, productSales, stockLevel, type StoreProduct } from "@/lib/storeData";
import ProductFormDrawer from "../components/ProductFormDrawer";

type View = "grid" | "table";

const RowMenu = ({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) => {
  const { t } = useTranslation();
  const { open, setOpen, ref } = usePopover();
  return (
    <div className="relative" ref={ref} onClick={(e) => e.stopPropagation()}>
      <button className="icon-btn h-8 w-8" onClick={() => setOpen((o) => !o)} aria-label={t("common.actions")}>
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute end-0 top-full z-20 mt-1 w-40 rounded-xl border border-line bg-white p-1 shadow-pop">
          <button className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-ink-soft hover:bg-gray-50" onClick={() => { setOpen(false); onEdit(); }}>
            <Pencil className="h-3.5 w-3.5" /> {t("common.edit")}
          </button>
          <button className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-rose-600 hover:bg-rose-50" onClick={() => { setOpen(false); onDelete(); }}>
            <Trash2 className="h-3.5 w-3.5" /> {t("common.delete")}
          </button>
        </div>
      )}
    </div>
  );
};

const Products: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const products = useProducts();
  const orders = useOrders();
  const deleteProduct = useStoreEdits((s) => s.deleteProduct);
  const openModal = useModalStore((s) => s.openModal);

  const [view, setView] = useState<View>(() => (localStorage.getItem("products-view") as View) || "grid");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [stock, setStock] = useState("all");
  const [sort, setSort] = useState("best");
  const [editing, setEditing] = useState<StoreProduct | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const sales = useMemo(() => {
    const since = Date.now() - 30 * 86_400_000;
    return productSales(orders.filter((o) => o.date.getTime() >= since));
  }, [orders]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (stock === "all" || stockLevel(p) === stock) &&
        (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)),
    );
    const by: Record<string, (a: StoreProduct, b: StoreProduct) => number> = {
      best: (a, b) => (sales.get(b.id)?.revenue ?? 0) - (sales.get(a.id)?.revenue ?? 0),
      priceDesc: (a, b) => b.price - a.price,
      priceAsc: (a, b) => a.price - b.price,
      name: (a, b) => a.name.localeCompare(b.name),
      stock: (a, b) => a.stock - b.stock,
    };
    return [...list].sort(by[sort]);
  }, [products, query, category, stock, sort, sales]);

  const switchView = (v: View) => {
    setView(v);
    localStorage.setItem("products-view", v);
  };
  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (p: StoreProduct) => {
    setEditing(p);
    setFormOpen(true);
  };
  const askDelete = (p: StoreProduct) =>
    openModal({
      type: "delete",
      title: t("productsPage.deleteTitle"),
      content: t("productsPage.deleteBody", { name: p.name }),
      confirmText: t("common.delete"),
      onConfirm: () => deleteProduct(p.id),
    });

  const lowCount = products.filter((p) => stockLevel(p) !== "in").length;

  return (
    <PageWrapper>
      <PageHeader
        title={t("productsPage.title")}
        subtitle={t("productsPage.subtitle", { n: products.length, low: lowCount })}
        actions={
          <button className="btn-primary" onClick={openNew}>
            <Plus className="h-4 w-4" /> {t("productsPage.addProduct")}
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-2.5">
        <SearchInput value={query} onChange={setQuery} placeholder={t("productsPage.search")} className="w-full sm:w-72" />
        <Select label={t("productForm.category")} value={category} onChange={setCategory} options={[{ value: "all", label: t("productsPage.allCategories") }, ...categories.map((c) => ({ value: c, label: t(`categories.${c}`) }))]} />
        <Select
          label={t("productsPage.stock")}
          value={stock}
          onChange={setStock}
          options={[
            { value: "all", label: t("productsPage.anyStock") },
            { value: "in", label: t("stock.in") },
            { value: "low", label: t("stock.low") },
            { value: "out", label: t("stock.out") },
          ]}
        />
        <Select
          label={t("productsPage.sortBy")}
          value={sort}
          onChange={setSort}
          options={[
            { value: "best", label: t("productsPage.sortBest") },
            { value: "priceDesc", label: t("productsPage.sortPriceDesc") },
            { value: "priceAsc", label: t("productsPage.sortPriceAsc") },
            { value: "stock", label: t("productsPage.sortStock") },
            { value: "name", label: t("productsPage.sortName") },
          ]}
        />
        <div className="segmented ms-auto" role="group" aria-label={t("productsPage.view")}>
          <button aria-pressed={view === "grid"} onClick={() => switchView("grid")} aria-label={t("productsPage.grid")}>
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button aria-pressed={view === "table"} onClick={() => switchView("table")} aria-label={t("productsPage.table")}>
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="card">
          <EmptyState
            title={t("productsPage.noResults")}
            text={t("productsPage.noResultsText")}
            action={<button className="btn-secondary" onClick={() => { setQuery(""); setCategory("all"); setStock("all"); }}>{t("orders.reset")}</button>}
          />
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {rows.map((p) => {
            const s = sales.get(p.id);
            return (
              <div
                key={p.id}
                onClick={() => navigate(`/products/${p.id}`)}
                className="card group cursor-pointer overflow-hidden transition hover:-translate-y-0.5 hover:shadow-pop"
              >
                <div className="relative flex h-44 items-center justify-center border-b border-line bg-gradient-to-b from-gray-50 to-white">
                  <div className="transition duration-300 group-hover:scale-105">
                    <ProductThumb product={p} size={112} />
                  </div>
                  <span className="absolute start-3 top-3 badge bg-white/90 text-ink-soft ring-1 ring-inset ring-line">{t(`categories.${p.category}`)}</span>
                  <div className="absolute end-2 top-2 opacity-0 transition group-hover:opacity-100">
                    <RowMenu onEdit={() => openEdit(p)} onDelete={() => askDelete(p)} />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate text-[14.5px] font-semibold text-ink">{p.name}</div>
                      <div className="num mt-0.5 text-[12px] text-ink-faint">{p.sku}</div>
                    </div>
                    <div className="num text-[15px] font-semibold text-ink">{money(p.price)}</div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <StockBadge product={p} />
                    <span className="num text-[12.5px] text-ink-muted">
                      {count(s?.units ?? 0)} {t("productsPage.sold30")}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table-ui">
              <thead>
                <tr>
                  <th>{t("table.product")}</th>
                  <th>{t("productForm.category")}</th>
                  <th className="text-end">{t("productForm.price")}</th>
                  <th>{t("productsPage.stock")}</th>
                  <th className="text-end">{t("productsPage.sold30")}</th>
                  <th className="text-end">{t("productsPage.revenue30")}</th>
                  <th className="w-12" />
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const s = sales.get(p.id);
                  return (
                    <tr key={p.id} className="cursor-pointer" onClick={() => navigate(`/products/${p.id}`)}>
                      <td>
                        <div className="flex items-center gap-3">
                          <ProductThumb product={p} size={40} />
                          <div>
                            <Link to={`/products/${p.id}`} className="font-medium text-ink hover:text-brand-700" onClick={(e) => e.stopPropagation()}>
                              {p.name}
                            </Link>
                            <div className="num text-[12px] text-ink-faint">{p.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td>{t(`categories.${p.category}`)}</td>
                      <td className="num text-end font-medium text-ink">{money(p.price)}</td>
                      <td><StockBadge product={p} /></td>
                      <td className="num text-end">{count(s?.units ?? 0)}</td>
                      <td className="num text-end font-medium text-ink">{money(s?.revenue ?? 0)}</td>
                      <td><RowMenu onEdit={() => openEdit(p)} onDelete={() => askDelete(p)} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ProductFormDrawer open={formOpen} product={editing} onClose={() => setFormOpen(false)} />
    </PageWrapper>
  );
};

export default Products;
