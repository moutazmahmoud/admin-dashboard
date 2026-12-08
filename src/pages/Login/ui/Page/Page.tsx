import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "@/components/PageWrapper";
import { loginUser } from "@/services/authService";
import { useTranslation } from "react-i18next";
import { ArrowRight, Sparkles } from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { t } = useTranslation();
  const setUser = useAuthStore((state) => state.setUser);
  const loginDemo = useAuthStore((state) => state.loginDemo);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const isFormInvalid = !email || !password;

  const handleLogin = async () => {
    if (loading) return;

    if (!email || !password) {
      return setGeneralError(t("auth.errorEmptyFields"));
    }

    if (!emailRegex.test(email)) {
      return setErrors((prev) => ({
        ...prev,
        email: t("auth.errorInvalidEmail"),
      }));
    }

    setLoading(true);
    try {
      const result = await loginUser(email, password);
      setUser(result);
      navigate("/"); // redirect to dashboard
    } catch (err: any) {
      setGeneralError(err.message || t("auth.errorLogin"));
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    loginDemo();
    navigate("/");
  };

  return (
    <PageWrapper>
      <AuthModal
        title={t("auth.loginTitle")}
        description={t("auth.loginDesc")}
        buttonText={loading ? t("common.loading") : t("auth.loginBtn")}
        onClick={handleLogin}
        buttonDisabled={loading || isFormInvalid}
        topChildren={
          <>
            <button
              type="button"
              onClick={handleDemo}
              className="group flex w-full items-center gap-4 rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-4 text-start transition hover:border-brand-300 hover:shadow-brand"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-brand">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold text-ink">{t("auth.tryDemo")}</span>
                <span className="block text-[12.5px] text-ink-muted">{t("auth.tryDemoHint")}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-brand-600 transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </button>
            <div className="my-6 flex items-center gap-3 text-[12.5px] text-ink-faint">
              <span className="h-px flex-1 bg-line" />
              {t("auth.orSignIn")}
              <span className="h-px flex-1 bg-line" />
            </div>
          </>
        }
        bottomChildren={
          <div className="mt-6 flex items-center justify-center text-[13.5px] text-ink-muted">
            {t("auth.noAccount")}
            <Link to="/auth/register" className="ms-1.5 font-semibold text-brand-600 hover:text-brand-700">
              {t("auth.signUp")}
            </Link>
          </div>
        }
      >
        <label
          htmlFor="email"
          className="label-ui"
        >
          {t("auth.emailLabel")}
        </label>
        <InputField
          type="email"
          name="email"
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
          }}
          placeholder={t("auth.emailPlaceholder")}
          error={errors.email}
          classes="mb-5"
        />

        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="password"
            className="label-ui !mb-0"
          >
            {t("auth.passwordLabel")}
          </label>
          <Link to="/auth/forgot-password" className="text-[13px] font-medium text-brand-600 hover:text-brand-700">
            {t("auth.forgotPasswordLink")}
          </Link>
        </div>
        <InputField
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password)
              setErrors((prev) => ({ ...prev, password: "" }));
          }}
          placeholder={t("auth.passwordPlaceholder")}
          error={errors.password}
          classes="mb-5"
        />

        {generalError && (
          <p className="mb-3 text-[13px] text-rose-600">{generalError}</p>
        )}
      </AuthModal>
    </PageWrapper>
  );
}
