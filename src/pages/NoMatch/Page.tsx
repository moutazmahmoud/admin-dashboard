import PageWrapper from "@/components/PageWrapper";
import { FC } from "react";
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { useTranslation } from "react-i18next";

const NoMatch: FC = () => {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <div className="card flex flex-col items-center px-6 py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-8 ring-brand-50/50">
          <Compass className="h-6 w-6" />
        </span>
        <div className="num mt-6 text-[13px] font-semibold text-brand-600">404</div>
        <h2 className="mt-1 text-[24px] font-semibold tracking-tight text-ink">{t("notFound.title")}</h2>
        <p className="mt-2 max-w-sm text-[14px] text-ink-muted">{t("notFound.text")}</p>
        <Link className="btn-primary mt-6" to="/">
          {t("notFound.back")}
        </Link>
      </div>
    </PageWrapper>
  );
};

export default NoMatch;
