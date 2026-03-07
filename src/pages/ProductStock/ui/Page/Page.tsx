import PageWrapper from "@/components/PageWrapper";
import { FC } from "react";
import { useTranslation } from "react-i18next";

const Products: FC = () => {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <section>
        <div className="">
          <div className="hero-content flex-col lg:flex-row">
            <div>
              <h1 className="text-5xl font-bold">{t("productStock.title")}</h1>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Products;
