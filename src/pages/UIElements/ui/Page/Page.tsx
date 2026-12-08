import PageWrapper from "@/components/PageWrapper";
import { FC } from "react";
import { useTranslation } from "react-i18next";

const UIElements: FC = () => {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <div className="p-6">
        <h1 className="mb-4 text-2xl font-bold">{t("uiElements")}</h1>
        <div className="rounded-lg bg-white p-6 shadow">
          <p className="text-gray-500">
            UI component library showcases go here...
          </p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default UIElements;
