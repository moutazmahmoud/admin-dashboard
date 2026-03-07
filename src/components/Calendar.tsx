import { useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

const weekDaysKeys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export default function Calendar() {
  const { t, i18n } = useTranslation();
  const [params, setParams] = useSearchParams();
  const [currentDate, setCurrentDate] = useState(new Date());

  // ---- URL → Dates
  const startDate = useMemo(() => {
    const v = params.get("start");
    return v ? new Date(v) : null;
  }, [params]);

  const endDate = useMemo(() => {
    const v = params.get("end");
    return v ? new Date(v) : null;
  }, [params]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getMonthDays(year, month);

  // ---- Selection logic
  const handleSelect = (date: Date) => {
    const start = startDate;
    const end = endDate;

    // reset or first click
    if (!start || (start && end)) {
      setParams({ start: toParam(date) });
      return;
    }

    // second click before start
    if (date < start) {
      setParams({ start: toParam(date) });
      return;
    }

    // valid range
    setParams({
      start: toParam(start),
      end: toParam(date),
    });
  };

  const isSameDay = (a?: Date | null, b?: Date | null) =>
    a && b && a.toDateString() === b.toDateString();

  const isInRange = (date: Date) =>
    startDate && endDate && date >= startDate && date <= endDate;

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
          className="rounded-lg p-2 hover:bg-gray-100"
        >
          ←
        </button>

        <h2 className="text-lg font-semibold">
          {currentDate.toLocaleString(i18n.language, {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button
          onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
          className="rounded-lg p-2 hover:bg-gray-100"
        >
          →
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 text-center text-sm text-gray-500">
        {weekDaysKeys.map((k) => (
          <div key={k}>{t(`calendar.${k}`)}</div>
        ))}
      </div>

      {/* Days */}
      <div className="mt-2 grid grid-cols-7 gap-1">
        {days.map((date, i) => {
          if (!date) return <div key={i} />;

          const isStart = isSameDay(date, startDate);
          const isEnd = isSameDay(date, endDate);
          const inRange = isInRange(date);
          const base =
            "flex h-10 items-center justify-center rounded-lg text-sm transition";

          const normal = "text-gray-700 hover:bg-gray-100";

          const inRangeClasses = "bg-blue-100 text-blue-800 hover:bg-blue-200";

          const selected = "bg-blue-500 text-white hover:bg-blue-600";

          let stateClass = normal;

          if (isStart || isEnd) {
            stateClass = selected;
          } else if (inRange) {
            stateClass = inRangeClasses;
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(date)}
              className={`${base} ${stateClass}`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const toParam = (date: Date) => toDateParam(date);

const getMonthDays = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days: (Date | null)[] = [];
  const offset = firstDay.getDay();

  for (let i = 0; i < offset; i++) days.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
};

const toDateParam = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
