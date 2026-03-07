import { mockDeals } from "@/lib/MockData";
import { Deal } from "@/types/Deal";
import { MoveDown, MoveUp, MoveVertical } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const getStatusColor = (status: Deal["status"]) => {
  switch (status) {
    case "Delivered":
      return "bg-success text-white";
    case "Pending":
      return "bg-warning text-white";
    case "Cancelled":
      return "bg-danger text-white";
    default:
      return "";
  }
};

type SortOrder = "none" | "asc" | "desc";

export default function DealsTable() {
  const { t } = useTranslation();
  const [sortColumn, setSortColumn] = useState<keyof Deal | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("none");

  const handleSort = (column: keyof Deal) => {
    if (sortColumn !== column) {
      setSortColumn(column);
      setSortOrder("asc");
    } else {
      setSortOrder((prev) =>
        prev === "none" ? "asc" : prev === "asc" ? "desc" : "none",
      );
    }
  };

  const renderSortIcon = (column: keyof Deal) => {
    if (sortColumn !== column || sortOrder === "none") {
      return (
        <span className="ml-1">
          <MoveVertical className="h-[0.8rem] w-[0.8rem] text-black" />
        </span>
      );
    }
    if (sortOrder === "asc")
      return (
        <span className="ml-1">
          <MoveUp className="h-[0.8rem] w-[0.8rem] text-black" />
        </span>
      );
    if (sortOrder === "desc")
      return (
        <span className="ml-1">
          <MoveDown className="h-[0.8rem] w-[0.8rem] text-black" />
        </span>
      );
  };

  const sortedDeals = [...mockDeals].sort((a, b) => {
    if (!sortColumn || sortOrder === "none") return 0;

    const valA = a[sortColumn];
    const valB = b[sortColumn];

    if (typeof valA === "number" && typeof valB === "number") {
      return sortOrder === "asc" ? valA - valB : valB - valA;
    }

    return sortOrder === "asc"
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  useEffect(() => {
    const rows = document.querySelectorAll(".deal-row");

    rows.forEach((row, i) => {
      row.addEventListener("mouseenter", () => {
        if (i > 0) {
          rows[i - 1].classList.add("border-transparent");
        }
      });

      row.addEventListener("mouseleave", () => {
        if (i > 0) {
          rows[i - 1].classList.remove("border-transparent");
        }
      });
    });
  }, []);

  return (
    <div className="w-full overflow-x-auto rounded-[0.8rem] bg-white p-8 shadow-md transition duration-300 ease-in-out hover:shadow-lg">
      <div className="mb-8 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{t("dashboard.dealsTable")}</h3>
      </div>

      <table className="min-w-full text-left text-sm text-gray-700">
        <thead className="bg-[#F1F4F9] text-xs uppercase text-gray-500">
          <tr>
            <SortableTH
              onClick={() => handleSort("productName")}
              label={t("table.productName")}
              icon={renderSortIcon("productName")}
              leftRounded
            />
            <SortableTH
              onClick={() => handleSort("location")}
              label={t("table.location")}
              icon={renderSortIcon("location")}
            />
            <SortableTH
              onClick={() => handleSort("dateTime")}
              label={t("table.dateTime")}
              icon={renderSortIcon("dateTime")}
            />
            <SortableTH
              onClick={() => handleSort("pieces")}
              label={t("table.pieces")}
              icon={renderSortIcon("pieces")}
            />
            <SortableTH
              onClick={() => handleSort("amount")}
              label={t("table.amount")}
              icon={renderSortIcon("amount")}
            />
            <SortableTH label={t("table.status")} rightRounded />
          </tr>
        </thead>

        <tbody>
          {sortedDeals.map((deal, idx) => (
            <tr
              key={idx}
              className="rounded-2xl border-b hover:border-transparent hover:bg-gray-50 deal-row transition-colors duration-300 ease-in-out"
            >
              <td className="rounded-bl-2xl rounded-tl-2xl py-4 pl-12">
                <div className="flex items-center">
                  <img
                    className="h-10 w-10 object-cover"
                    src={deal.productImageUrl}
                    alt={deal.productName}
                  />
                  <span className="ml-4 text-sm font-medium">
                    {deal.productName}
                  </span>
                </div>
              </td>

              <td className="px-12 py-4 text-center">{deal.location}</td>
              <td className="px-12 py-4 text-center">{deal.dateTime}</td>
              <td className="px-12 py-4 text-center">{deal.pieces}</td>
              <td className="px-12 py-4 text-center">
                ${deal.amount.toLocaleString()}
              </td>

              <td className="rounded-br-2xl rounded-tr-2xl px-12 py-4 text-center">
                <span
                  className={`rounded-full px-4 py-1 text-xs font-medium ${getStatusColor(
                    deal.status,
                  )}`}
                >
                  {t(`table.${deal.status.toLowerCase()}`)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SortableTH = ({
  label,
  onClick,
  icon,
  leftRounded = false,
  rightRounded = false,
}: {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  leftRounded?: boolean;
  rightRounded?: boolean;
}) => (
  <th
    className={`cursor-pointer select-none px-12 py-4 text-center ${
      leftRounded ? "rounded-bl-2xl rounded-tl-2xl" : ""
    } ${rightRounded ? "rounded-br-2xl rounded-tr-2xl" : ""}`}
    onClick={onClick}
  >
    <div className="flex items-center justify-center">
      {label}
      {icon}
    </div>
  </th>
);
