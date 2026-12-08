import PageWrapper from "@/components/PageWrapper";
import { FC } from "react";
import { useTranslation } from "react-i18next";

const Invoice: FC = () => {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <div className="p-6">
        <h1 className="mb-4 text-2xl font-bold">{t("invoice")}</h1>
        <div className="rounded-lg bg-white p-6 shadow">
          <p className="text-gray-500">Invoice list and details go here...</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Invoice;
