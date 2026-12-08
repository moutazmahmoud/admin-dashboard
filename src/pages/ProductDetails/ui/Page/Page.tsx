import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, PackageX, Pencil, Trash2 } from "lucide-react";
import { BarElement, CategoryScale, Chart as ChartJS, LinearScale, Tooltip, type ChartOptions } from "chart.js";
import { Bar } from "react-chartjs-2";
import PageWrapper from "@/components/PageWrapper";
import ProductThumb from "@/components/ui/ProductThumb";
import StockBadge from "@/components/ui/StockBadge";
import StatusBadge from "@/components/ui/StatusBadge";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import { useOrders, useProducts, useStoreEdits } from "@/store/useStoreEdits";
import { useModalStore } from "@/store/useModalStore";
import { count, getCustomer, money, today } from "@/lib/storeData";
import ProductFormDrawer from "@/pages/Products/ui/components/ProductFormDrawer";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const DAY = 86_400_000;

const ProductDetails: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = useProducts().find((p) => p.id === id);
  const orders = useOrders();
  const deleteProduct = useStoreEdits((s) => s.deleteProduct);
  const openModal = useModalStore((s) => s.openModal);
  const [editOpen, setEditOpen] = useState(false);
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const rtl = i18n.dir() === "rtl";

  const withProduct = useMemo(() => orders.filter((o) => o.lines.some((l) => l.productId === id)), [orders, id]);

  const stats = useMemo(() => {
    const since = Date.now() - 90 * DAY;
    let units = 0, revenue = 0, n = 0;
    withProduct.forEach((o) => {
      if (o.date.getTime() < since || o.status === "Cancelled" || o.status === "Refunded") return;
      const l = o.lines.find((x) => x.productId === id)!;
      units += l.qty;
      revenue += l.qty * l.price;
      n += 1;
    });
    return { units, revenue, orders: n };
  }, [withProduct, id]);

  const daily = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => {
        const start = today.getTime() - (29 - i) * DAY;
        const units = withProduct
          .filter((o) => o.date.getTime() >= start && o.date.getTime() < start + DAY && o.status !== "Cancelled" && o.status !== "Refunded")
          .reduce((s, o) => s + (o.lines.find((l) => l.productId === id)?.qty ?? 0), 0);
        return { date: new Date(start), units };
      }),
    [withProduct, id],
  );

  if (!product)
    return (
      <PageWrapper>
        <div className="card">
          <EmptyState Icon={PackageX} title={t("productDetails.notFound")} text={t("productDetails.notFoundText")} action={<Link to="/products" className="btn-secondary">{t("productDetails.back")}</Link>} />
        </div>
      </PageWrapper>
    );

  const margin = ((product.price - product.cost) / product.price) * 100;

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#101828",
        padding: 10,
        cornerRadius: 8,
        rtl,
        displayColors: false,
        callbacks: { label: (c) => `${c.parsed.y} ${t("dashboard.sold")}` },
      },
    },
    scales: {
      x: { reverse: rtl, grid: { display: false }, border: { display: false }, ticks: { color: "#98A2B3", font: { size: 11 }, maxTicksLimit: 8, maxRotation: 0 } },
      y: { position: rtl ? "right" : "left", beginAtZero: true, border: { display: false }, grid: { color: "#F2F4F7" }, ticks: { color: "#98A2B3", font: { size: 11 }, precision: 0, maxTicksLimit: 5 } },
    },
  };

  const askDelete = () =>
    openModal({
      type: "delete",
      title: t("productsPage.deleteTitle"),
      content: t("productsPage.deleteBody", { name: product.name }),
      confirmText: t("common.delete"),
      onConfirm: () => {
        deleteProduct(product.id);
        navigate("/products");
      },
    });

  return (
    <PageWrapper>
      <Link to="/products" className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" /> {t("productDetails.back")}
      </Link>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* summary */}
        <div className="card self-start overflow-hidden">
          <div className="flex h-56 items-center justify-center border-b border-line bg-gradient-to-b from-gray-50 to-white">
            <ProductThumb product={product} size={150} />
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2">
              <span className="badge bg-gray-100 text-ink-soft">{t(`categories.${product.category}`)}</span>
              <StockBadge product={product} />
            </div>
            <h2 className="mt-3 text-[22px] font-semibold tracking-tight text-ink">{product.name}</h2>
            <div className="num mt-1 text-[13px] text-ink-faint">{product.sku}</div>

            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {[
                [t("productForm.price"), money(product.price)],
                [t("productForm.cost"), money(product.cost)],
                [t("productForm.margin"), `${margin.toFixed(1)}%`],
                [t("productForm.stock"), `${product.stock} / ${t("productDetails.reorderAt", { n: product.reorderAt })}`],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-3.5">
                  <dt className="text-[12px] text-ink-muted">{k}</dt>
                  <dd className="num mt-0.5 text-[15px] font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex gap-2">
              <button className="btn-primary flex-1" onClick={() => setEditOpen(true)}>
                <Pencil className="h-4 w-4" /> {t("common.edit")}
              </button>
              <button className="btn-secondary px-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={askDelete} aria-label={t("common.delete")}>
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6 xl:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              [t("productDetails.units90"), count(stats.units)],
              [t("productDetails.revenue90"), money(stats.revenue)],
              [t("productDetails.orders90"), count(stats.orders)],
            ].map(([k, v]) => (
              <div key={k} className="card card-pad">
                <div className="text-[13px] font-medium text-ink-muted">{k}</div>
                <div className="num mt-2 text-[24px] font-semibold tracking-tight text-ink">{v}</div>
              </div>
            ))}
          </div>

          <div className="card card-pad">
            <h3 className="card-title">{t("productDetails.unitsPerDay")}</h3>
            <p className="card-subtitle">{t("productDetails.last30")}</p>
            <div className="mt-5 h-[220px]">
              <Bar
                options={options}
                data={{
                  labels: daily.map((d) => d.date.toLocaleDateString(locale, { month: "short", day: "numeric" })),
                  datasets: [{ data: daily.map((d) => d.units), backgroundColor: "#6366F1", hoverBackgroundColor: "#4338CA", borderRadius: 4, borderSkipped: "start", maxBarThickness: 18 }],
                }}
              />
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="px-6 pb-4 pt-5">
              <h3 className="card-title">{t("productDetails.recentOrders")}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="table-ui">
                <thead>
                  <tr>
                    <th>{t("table.order")}</th>
                    <th>{t("table.customer")}</th>
                    <th>{t("table.date")}</th>
                    <th className="text-end">{t("productDetails.qty")}</th>
                    <th>{t("table.status")}</th>
                  </tr>
                </thead>
                <tbody>
                  {withProduct.slice(0, 6).map((o) => {
                    const c = getCustomer(o.customerId);
                    return (
                      <tr key={o.id}>
                        <td className="num font-medium text-ink"><bdi dir="ltr">{o.number}</bdi></td>
                        <td>
                          <div className="flex items-center gap-2.5">
                            <Avatar name={c.name} size={28} />
                            <span className="font-medium text-ink">{c.name}</span>
                          </div>
                        </td>
                        <td className="num text-ink-muted">{o.date.toLocaleDateString(locale, { month: "short", day: "numeric" })}</td>
                        <td className="num text-end">{o.lines.find((l) => l.productId === id)?.qty}</td>
                        <td><StatusBadge status={o.status} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {withProduct.length === 0 && <EmptyState title={t("productDetails.noOrders")} />}
            </div>
          </div>
        </div>
      </div>

      <ProductFormDrawer open={editOpen} product={product} onClose={() => setEditOpen(false)} />
    </PageWrapper>
  );
};

export default ProductDetails;
