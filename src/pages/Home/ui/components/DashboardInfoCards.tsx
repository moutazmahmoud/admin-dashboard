import InfoCard from "./InfoCard";
import usersIcon from "../../../../assets/icons/users-icon.svg";
import ordersIcon from "../../../../assets/icons/orders-icon.svg";
import SalesIcon from "../../../../assets/icons/sales-icon.svg";
import PendingIcon from "../../../../assets/icons/pending-icon.svg";
import { useTranslation } from "react-i18next";

const DashboardCards = () => {
  const { t } = useTranslation();

  const cardData = [
    {
      title: t("dashboard.totalUsers"),
      stats: 12500,
      imageUrl: usersIcon,
      change: {
        percent: 8.5,
        direction: "up",
        note: t("dashboard.fromYesterday"),
      },
    },
    {
      title: t("dashboard.visitors"),
      stats: 2800,
      imageUrl: ordersIcon,
      change: {
        percent: 3.2,
        direction: "down",
        note: t("dashboard.sinceLastWeek"),
      },
    },
    {
      title: t("dashboard.orders"),
      stats: 320,
      imageUrl: SalesIcon,
      change: {
        percent: 6.7,
        direction: "up",
        note: t("dashboard.thisMonth"),
      },
    },
    {
      title: t("dashboard.revenue"),
      stats: 27300,
      statsPerfix: "$",
      imageUrl: PendingIcon,
      change: {
        percent: 2.1,
        direction: "down",
        note: t("dashboard.thisWeek"),
      },
    },
  ] as const;

  return (
    <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {cardData.map((card) => (
        <InfoCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default DashboardCards;
