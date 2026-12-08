import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  Chart as ChartJS,
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
  type Plugin,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { dailySeries, metricsFor, money, ordersInLast } from "@/lib/storeData";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const BRAND = "#4F46E5";
const PREV = "#98A2B3";

// Vertical guide line under the cursor.
const crosshair: Plugin<"line"> = {
  id: "crosshair",
  afterDatasetsDraw(chart) {
    const active = chart.tooltip?.getActiveElements();
    if (!active?.length) return;
    const { ctx, chartArea } = chart;
    const x = active[0].element.x;
    ctx.save();
    ctx.strokeStyle = "rgba(16,24,40,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, chartArea.top);
    ctx.lineTo(x, chartArea.bottom);
    ctx.stroke();
    ctx.restore();
  },
};

export default function RevenueChart({ days }: { days: number }) {
  const { t, i18n } = useTranslation();
  const current = dailySeries(days);
  const previous = dailySeries(days, days);
  const total = metricsFor(ordersInLast(days)).revenue;
  const locale = i18n.language === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const fmtDay = (d: Date) => d.toLocaleDateString(locale, { month: "short", day: "numeric" });

  const data = useMemo(
    () => ({
      labels: current.map((d) => fmtDay(d.date)),
      datasets: [
        {
          label: t("dashboard.thisPeriod"),
          data: current.map((d) => d.revenue),
          borderColor: BRAND,
          borderWidth: 2,
          tension: 0.3,
          cubicInterpolationMode: "monotone" as const,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBorderWidth: 2,
          pointHoverBorderColor: "#fff",
          pointHoverBackgroundColor: BRAND,
          fill: true,
          backgroundColor: (ctx: { chart: ChartJS }) => {
            const { ctx: c, chartArea } = ctx.chart;
            if (!chartArea) return "rgba(79,70,229,0.08)";
            const g = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            g.addColorStop(0, "rgba(79,70,229,0.18)");
            g.addColorStop(1, "rgba(79,70,229,0)");
            return g;
          },
        },
        {
          label: t("dashboard.previousPeriod"),
          data: previous.map((d) => d.revenue),
          borderColor: PREV,
          borderWidth: 1.5,
          borderDash: [4, 4],
          tension: 0.3,
          cubicInterpolationMode: "monotone" as const,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: PREV,
          fill: false,
        },
      ],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [days, i18n.language],
  );

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    animation: { duration: 500 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#101828",
        padding: 10,
        cornerRadius: 8,
        titleFont: { size: 12, weight: 500 },
        bodyFont: { size: 12.5 },
        boxWidth: 8,
        boxHeight: 8,
        boxPadding: 4,
        usePointStyle: true,
        rtl: i18n.dir() === "rtl",
        callbacks: {
          title: (items) => {
            const i = items[0].dataIndex;
            return `${fmtDay(current[i].date)}  ·  ${t("dashboard.vs")} ${fmtDay(previous[i].date)}`;
          },
          label: (item) => ` ${item.dataset.label}: ${money(item.parsed.y ?? 0)}`,
        },
      },
    },
    scales: {
      x: {
        reverse: i18n.dir() === "rtl",
        grid: { display: false },
        border: { display: false },
        ticks: { color: "#98A2B3", font: { size: 11.5 }, maxTicksLimit: 8, maxRotation: 0 },
      },
      y: {
        position: i18n.dir() === "rtl" ? "right" : "left",
        beginAtZero: true,
        border: { display: false },
        grid: { color: "#F2F4F7" },
        ticks: {
          color: "#98A2B3",
          font: { size: 11.5 },
          maxTicksLimit: 5,
          callback: (v) => money(Number(v), { compact: true }),
        },
      },
    },
  };

  return (
    <div className="card card-pad">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="card-title">{t("dashboard.revenueOverTime")}</h3>
          <div className="num mt-1 text-[24px] font-semibold tracking-tight text-ink">{money(total)}</div>
        </div>
        <div className="flex items-center gap-4 text-[12.5px] text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 rounded-full bg-brand-600" /> {t("dashboard.thisPeriod")}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 border-t-[1.5px] border-dashed border-[#98A2B3]" /> {t("dashboard.previousPeriod")}
          </span>
        </div>
      </div>
      <div className="h-[290px]">
        <Line data={data} options={options} plugins={[crosshair]} />
      </div>
    </div>
  );
}
