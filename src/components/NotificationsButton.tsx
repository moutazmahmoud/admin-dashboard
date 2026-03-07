import NotificationIcon from "@/assets/icons/notification.svg?react";
import { useTranslation } from "react-i18next";

const NotificationsButton = () => {
  const { t } = useTranslation();

  return (
    <div className="dropdown-end dropdown">
      <button tabIndex={0} className="btn-ghost btn-circle btn">
        <NotificationIcon />
      </button>
      <ul
        tabIndex={0}
        className="dropdown-content menu rounded-box z-[1] w-52 bg-base-100 p-2 shadow"
      >
        <li>
          <a>{t("notifications.newUser")}</a>
        </li>
        <li>
          <a>{t("notifications.systemUpdate")}</a>
        </li>
      </ul>
    </div>
  );
};

export default NotificationsButton;
