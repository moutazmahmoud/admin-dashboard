import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "@/components/PageWrapper";
import { loginUser } from "@/services/authService";
import { useTranslation } from "react-i18next";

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
      console.log("result:", result.id);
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
        bottomChildren={
          <>
            <div className="my-5 flex items-center gap-3 text-sm text-gray-400">
              <span className="h-px flex-1 bg-gray-200" />
              {t("auth.or")}
              <span className="h-px flex-1 bg-gray-200" />
            </div>
            <button
              type="button"
              onClick={handleDemo}
              className="w-full rounded-lg border-2 border-[#4880FF] py-3 font-bold text-[#4880FF] transition hover:bg-[#4880FF] hover:text-white"
            >
              {t("auth.tryDemo")}
            </button>
            <p className="mt-2 text-center text-xs text-gray-500">
              {t("auth.tryDemoHint")}
            </p>
            <div className="mt-4 flex items-center justify-center">
              {t("auth.noAccount")}
              <Link to="/auth/register" className="ml-2 text-blue-600 underline">
                {t("auth.signUp")}
              </Link>
            </div>
          </>
        }
      >
        <label
          htmlFor="email"
          className="mb-2 block text-[1.125rem] font-semibold"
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
          classes="mb-6"
        />

        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-[1.125rem] font-semibold"
          >
            {t("auth.passwordLabel")}
          </label>
          <Link to="/auth/forgot-password">{t("auth.forgotPasswordLink")}</Link>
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
          classes="mb-6"
        />

        {generalError && (
          <p className="mt-4 text-sm text-red-500">{generalError}</p>
        )}
      </AuthModal>
    </PageWrapper>
  );
}
