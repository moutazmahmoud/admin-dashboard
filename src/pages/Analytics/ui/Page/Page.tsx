import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Download, FileText, Lightbulb } from "lucide-react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import jsPDF from "jspdf";
import PageWrapper from "@/components/PageWrapper";
import PageHeader from "@/components/ui/PageHeader";
import Delta from "@/components/ui/Delta";
import ProductThumb from "@/components/ui/ProductThumb";
import { useOrders } from "@/store/useStoreEdits";
import {
  channelKey,
  count,
  getCustomer,
  getProduct,
  isRevenue,
  metricsFor,
  money,
  pctChange,
  salesByCategory,
  today,
  topProducts,
  type Order,
} from "@/lib/storeData";
import { downloadCSV } from "@/utils/csv";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const DAY = 86_400_000;
const RANGES = [7, 30, 90, 180] as const;
// Validated categorical order (CVD-safe on white): indigo, teal, amber.
const SERIES = ["#4F46E5", "#0EA5A0", "#F59E0B"];

const tooltipBase = (rtl: boolean) => ({
  backgroundColor: "#101828",
  padding: 10,
  cornerRadius: 8,
  rtl,
  boxWidth: 8,
  boxHeight: 8,
  boxPadding: 4,
  usePointStyle: true,
});

const Analytics: React.FC = () => {
  const { t, i18n } = useTranslation();
  const rtl = i18n.dir() === "rtl";
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const all = useOrders();
  const [days, setDays] = useState<number>(30);

  const inRange = (o: Order, fromAgo: number, toAgo: number) => {
    const from = today.getTime() - (fromAgo - 1) * DAY;
    const to = today.getTime() - (toAgo - 1) * DAY;
    return o.date.getTime() >= from && o.date.getTime() < to;
  };
  const current = useMemo(() => all.filter((o) => inRange(o, days, 0)), [all, days]);
  const previous = useMemo(() => all.filter((o) => inRange(o, days * 2, days)), [all, days]);
  const now = metricsFor(current);
  const before = metricsFor(previous);

  const kpis = [
    { label: t("analytics.revenue"), value: money(now.revenue), delta: pctChange(now.revenue, before.revenue) },
    { label: t("analytics.grossProfit"), value: money(now.profit), delta: pctChange(now.profit, before.profit), note: `${((now.profit / (now.revenue || 1)) * 100).toFixed(1)}% ${t("analytics.margin")}` },
    { label: t("analytics.orders"), value: count(now.orders), delta: pctChange(now.orders, before.orders) },
    { label: t("analytics.unitsSold"), value: count(now.unitsSold), delta: pctChange(now.unitsSold, before.unitsSold) },
  ];

  // Revenue & profit per bucket (daily for 7D, weekly otherwise).
  const buckets = useMemo(() => {
    const size = days <= 7 ? 1 : days <= 30 ? 3 : 7;
    const n = Math.ceil(days / size);
    return Array.from({ length: n }, (_, i) => {
      const endAgo = (n - 1 - i) * size;
      const list = all.filter((o) => inRange(o, endAgo + size, endAgo));
      const m = metricsFor(list);
      const start = new Date(today.getTime() - (endAgo + size - 1) * DAY);
      return { label: start.toLocaleDateString(locale, { month: "short", day: "numeric" }), revenue: m.revenue, profit: m.profit };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, days, locale]);

  const channels = useMemo(() => {
    const keys = ["Online store", "Mobile app", "Marketplace"] as const;
    return keys.map((c) => ({ c, revenue: current.filter((o) => o.channel === c && isRevenue(o)).reduce((s, o) => s + o.total, 0) }));
  }, [current]);
  const channelTotal = channels.reduce((s, c) => s + c.revenue, 0) || 1;

  const weekdays = useMemo(() => {
    const counts = Array(7).fill(0);
    current.forEach((o) => counts[o.date.getDay()]++);
    const names = Array.from({ length: 7 }, (_, d) => new Date(2024, 0, 7 + d).toLocaleDateString(locale, { weekday: "short" }));
    return names.map((name, d) => ({ name, orders: counts[d] }));
  }, [current, locale]);

  const cities = useMemo(() => {
    const m = new Map<string, { orders: number; revenue: number }>();
    current.filter(isRevenue).forEach((o) => {
      const c = getCustomer(o.customerId).city;
      const cur = m.get(c) ?? { orders: 0, revenue: 0 };
      cur.orders++;
      cur.revenue += o.total;
      m.set(c, cur);
    });
    return [...m.entries()].map(([city, v]) => ({ city, ...v })).sort((a, b) => b.revenue - a.revenue).slice(0, 6);
  }, [current]);

  const products = topProducts(current, 6);
  const cats = salesByCategory(current);
  const prevCats = salesByCategory(previous);
  const busiest = [...weekdays].sort((a, b) => b.orders - a.orders)[0];
  const fastestCat = cats
    .map((c) => ({ ...c, growth: pctChange(c.revenue, prevCats.find((p) => p.category === c.category)?.revenue ?? 0) }))
    .sort((a, b) => b.growth - a.growth)[0];

  const insights = [
    t("analytics.insightRevenue", { pct: Math.abs(kpis[0].delta).toFixed(1), dir: kpis[0].delta >= 0 ? t("analytics.up") : t("analytics.down"), n: days }),
    t("analytics.insightCategory", { cat: t(`categories.${fastestCat.category}`), pct: fastestCat.growth.toFixed(1) }),
    t("analytics.insightWeekday", { day: busiest.name }),
    t("analytics.insightCity", { city: cities[0]?.city ?? "—", share: (((cities[0]?.revenue ?? 0) / (now.revenue || 1)) * 100).toFixed(0) }),
  ];

  const axis = {
    x: { reverse: rtl, grid: { display: false }, border: { display: false }, ticks: { color: "#98A2B3", font: { size: 11 }, maxRotation: 0, autoSkipPadding: 12 } },
    y: { position: (rtl ? "right" : "left") as "right" | "left", beginAtZero: true, border: { display: false }, grid: { color: "#F2F4F7" }, ticks: { color: "#98A2B3", font: { size: 11 }, maxTicksLimit: 5 } },
  };

  const revOptions: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: { legend: { display: false }, tooltip: { ...tooltipBase(rtl), callbacks: { label: (c) => ` ${c.dataset.label}: ${money(c.parsed.y ?? 0)}` } } },
    scales: { ...axis, y: { ...axis.y, ticks: { ...axis.y.ticks, callback: (v) => money(Number(v), { compact: true }) } } },
  };

  const exportCsv = () =>
    downloadCSV(
      `souqly-analytics-${days}d.csv`,
      ["Section", "Name", "Value"],
      [
        ...kpis.map((k) => ["KPI", k.label, k.value]),
        ...cats.map((c) => ["Category revenue", c.category, c.revenue]),
        ...products.map((p) => ["Top product revenue", p.product.name, p.revenue]),
        ...cities.map((c) => ["City revenue", c.city, c.revenue]),
      ],
    );

  const exportPdf = () => {
    const doc = new jsPDF({ unit: "pt" });
    let y = 56;
    doc.setFont("helvetica", "bold").setFontSize(18).text("Souqly · Analytics report", 48, y);
    doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(110).text(`Last ${days} days · generated ${new Date().toLocaleDateString("en-US", { dateStyle: "medium" })}`, 48, (y += 18));
    doc.setTextColor(20);
    const section = (title: string, rows: [string, string][]) => {
      y += 30;
      doc.setFont("helvetica", "bold").setFontSize(12).text(title, 48, y);
      doc.setFont("helvetica", "normal").setFontSize(10);
      rows.forEach(([k, v]) => {
        y += 18;
        doc.text(k, 48, y);
        doc.text(v, 547, y, { align: "right" });
      });
    };
    section("Key metrics", [
      ["Revenue", money(now.revenue)],
      ["Gross profit", money(now.profit)],
      ["Orders", count(now.orders)],
      ["Units sold", count(now.unitsSold)],
      ["Average order value", money(now.aov, { cents: true })],
    ]);
    section("Revenue by category", cats.map((c) => [c.category, money(c.revenue)]));
    section("Top products", products.map((p) => [`${p.product.name} (${p.units} sold)`, money(p.revenue)]));
    section("Top cities", cities.map((c) => [`${c.city} (${c.orders} orders)`, money(c.revenue)]));
    doc.save(`souqly-analytics-${days}d.pdf`);
  };

  return (
    <PageWrapper>
      <PageHeader
        title={t("analytics.title")}
        subtitle={t("analytics.subtitle")}
        actions={
          <>
            <div className="segmented" role="group">
              {RANGES.map((r) => (
                <button key={r} aria-pressed={days === r} onClick={() => setDays(r)}>
                  {t("dashboard.lastNDays", { n: r })}
                </button>
              ))}
            </div>
            <button className="btn-secondary h-9" onClick={exportCsv}><Download className="h-4 w-4" /> CSV</button>
            <button className="btn-secondary h-9" onClick={exportPdf}><FileText className="h-4 w-4" /> PDF</button>
          </>
        }
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="card card-pad">
              <div className="text-[13.5px] font-medium text-ink-muted">{k.label}</div>
              <div className="num mt-2 text-[26px] font-semibold tracking-tight text-ink">{k.value}</div>
              <div className="mt-2 flex items-center gap-1.5 text-[12.5px] text-ink-muted">
                <Delta value={k.delta} />
                <span className="truncate">{k.note ?? t("dashboard.vsPrevious", { n: days })}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="card card-pad xl:col-span-2">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="card-title">{t("analytics.revenueProfit")}</h3>
                <p className="card-subtitle">{days <= 7 ? t("analytics.perDay") : days <= 30 ? t("analytics.per3Days") : t("analytics.perWeek")}</p>
              </div>
              <div className="flex items-center gap-4 text-[12.5px] text-ink-muted">
                <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: SERIES[0] }} />{t("analytics.revenue")}</span>
                <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: SERIES[1] }} />{t("analytics.grossProfit")}</span>
              </div>
            </div>
            <div className="h-[300px]">
              <Bar
                options={revOptions}
                data={{
                  labels: buckets.map((b) => b.label),
                  datasets: [
                    { label: t("analytics.revenue"), data: buckets.map((b) => b.revenue), backgroundColor: SERIES[0], borderRadius: 4, borderSkipped: "start", maxBarThickness: 22, categoryPercentage: 0.7, barPercentage: 0.9 },
                    { label: t("analytics.grossProfit"), data: buckets.map((b) => b.profit), backgroundColor: SERIES[1], borderRadius: 4, borderSkipped: "start", maxBarThickness: 22, categoryPercentage: 0.7, barPercentage: 0.9 },
                  ],
                }}
              />
            </div>
          </div>

          <div className="card card-pad flex flex-col">
            <h3 className="card-title">{t("analytics.byChannel")}</h3>
            <p className="card-subtitle">{t("analytics.byChannelSub")}</p>
            <div className="relative mx-auto mt-4 h-[190px] w-[190px]">
              <Doughnut
                options={{
                  cutout: "72%",
                  plugins: { legend: { display: false }, tooltip: { ...tooltipBase(rtl), callbacks: { label: (c) => ` ${c.label}: ${money(Number(c.raw))}` } } },
                }}
                data={{
                  labels: channels.map((c) => t(`channel.${channelKey(c.c)}`)),
                  datasets: [{ data: channels.map((c) => c.revenue), backgroundColor: SERIES, borderColor: "#fff", borderWidth: 2, hoverOffset: 4 }],
                }}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[12px] text-ink-muted">{t("analytics.revenue")}</span>
                <span className="num text-[18px] font-semibold text-ink">{money(channelTotal, { compact: true })}</span>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {channels.map((c, i) => (
                <li key={c.c} className="flex items-center gap-2.5 text-[13px]">
                  <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: SERIES[i] }} />
                  <span className="flex-1 text-ink-soft">{t(`channel.${channelKey(c.c)}`)}</span>
                  <span className="num text-ink-muted">{((c.revenue / channelTotal) * 100).toFixed(0)}%</span>
                  <span className="num w-20 text-end font-medium text-ink">{money(c.revenue, { compact: true })}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="card card-pad">
            <h3 className="card-title">{t("analytics.ordersByWeekday")}</h3>
            <p className="card-subtitle">{t("analytics.ordersByWeekdaySub")}</p>
            <div className="mt-5 h-[220px]">
              <Bar
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false }, tooltip: { ...tooltipBase(rtl), displayColors: false, callbacks: { label: (c) => `${c.parsed.y} ${t("analytics.ordersLower")}` } } },
                  scales: { ...axis, y: { ...axis.y, ticks: { ...axis.y.ticks, precision: 0 } } },
                }}
                data={{
                  labels: weekdays.map((w) => w.name),
                  datasets: [{ data: weekdays.map((w) => w.orders), backgroundColor: weekdays.map((w) => (w.name === busiest.name ? "#4F46E5" : "#C7D2FE")), borderRadius: 4, borderSkipped: "start", maxBarThickness: 28 }],
                }}
              />
            </div>
          </div>

          <div className="card card-pad">
            <h3 className="card-title">{t("analytics.topCities")}</h3>
            <p className="card-subtitle">{t("analytics.topCitiesSub")}</p>
            <ul className="mt-5 space-y-3.5">
              {cities.map((c) => (
                <li key={c.city}>
                  <div className="mb-1.5 flex items-baseline justify-between text-[13px]">
                    <span className="font-medium text-ink-soft">{c.city}</span>
                    <span className="num text-ink">{money(c.revenue, { compact: true })} <span className="text-ink-faint">· {c.orders}</span></span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: `${(c.revenue / (cities[0]?.revenue || 1)) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card card-pad bg-gradient-to-br from-brand-600 to-brand-800 !border-brand-700 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Lightbulb className="h-4 w-4" /></span>
              <h3 className="text-[15px] font-semibold">{t("analytics.insights")}</h3>
            </div>
            <ul className="mt-5 space-y-3.5 text-[13.5px] leading-relaxed text-brand-50">
              {insights.map((s) => (
                <li key={s} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-200" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="px-6 pb-4 pt-5">
            <h3 className="card-title">{t("analytics.productPerformance")}</h3>
            <p className="card-subtitle">{t("analytics.productPerformanceSub")}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="table-ui">
              <thead>
                <tr>
                  <th>{t("table.product")}</th>
                  <th>{t("productForm.category")}</th>
                  <th className="text-end">{t("analytics.unitsSold")}</th>
                  <th className="text-end">{t("analytics.revenue")}</th>
                  <th className="text-end">{t("analytics.grossProfit")}</th>
                  <th className="min-w-[160px]">{t("analytics.shareOfRevenue")}</th>
                </tr>
              </thead>
              <tbody>
                {products.map(({ product, units, revenue }) => {
                  const p = getProduct(product.id);
                  const profit = units * (p.price - p.cost);
                  const share = (revenue / (now.revenue || 1)) * 100;
                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <ProductThumb product={product} size={36} />
                          <span className="font-medium text-ink">{product.name}</span>
                        </div>
                      </td>
                      <td>{t(`categories.${product.category}`)}</td>
                      <td className="num text-end">{count(units)}</td>
                      <td className="num text-end font-medium text-ink">{money(revenue)}</td>
                      <td className="num text-end">{money(profit)}</td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                            <div className="h-full rounded-full bg-brand-500" style={{ width: `${Math.min(100, share * 2.5)}%` }} />
                          </div>
                          <span className="num w-10 text-end text-[12.5px] text-ink-muted">{share.toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Analytics;
