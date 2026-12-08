import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import CheckboxWithLabel from "@/components/Checkbox";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "@/components/PageWrapper";
import { useTranslation } from "react-i18next";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const { t } = useTranslation();
  const { register } = useAuthStore();
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    userName: "",
    password: "",
    terms: "",
  });
  const navigate = useNavigate();

  const isFormInvalid = !email || !password || !userName || !terms;

  const handleRegister = async () => {
    if (loading) return;

    if (!email || !password || !userName) {
      return setGeneralError(t("auth.errorEmptyFields"));
    }

    if (!emailRegex.test(email)) {
      return setErrors((prev) => ({
        ...prev,
        email: t("auth.errorInvalidEmail"),
      }));
    }

    if (password.length < 6) {
      return setErrors((prev) => ({
        ...prev,
        password: t("auth.errorShortPassword"),
      }));
    }
    if (!terms) {
      return setErrors((prev) => ({
        ...prev,
        terms: t("auth.errorTerms"),
      }));
    }
    setLoading(true);
    try {
      const result = await register(email, password, userName);
      // setUser({ ...result.user, displayName: userName });

      navigate("/");

      console.log("result:", result);
    } catch (err: any) {
      setGeneralError(err.message || t("auth.errorRegister"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <AuthModal
        title={t("auth.registerTitle")}
        description={t("auth.registerDesc")}
        buttonText={loading ? t("common.loading") : t("auth.registerBtn")}
        onClick={handleRegister}
        buttonDisabled={loading || isFormInvalid}
        bottomChildren={
          <div className="mt-6 flex items-center justify-center text-[13.5px] text-ink-muted">
            {t("auth.hasAccount")}
            <Link to="/auth/login" className="ms-1.5 font-semibold text-brand-600 hover:text-brand-700">
              {t("auth.loginLink")}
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
        <label
          htmlFor="user-name"
          className="label-ui"
        >
          {t("auth.userNameLabel")}
        </label>
        <InputField
          type="text"
          id="user-name"
          name="user-name"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
            if (errors.userName)
              setErrors((prev) => ({ ...prev, userName: "" }));
          }}
          placeholder={t("auth.userNamePlaceholder")}
          error={errors.userName}
          classes="mb-5"
        />
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="password"
            className="label-ui !mb-0"
          >
            {t("auth.passwordLabel")}
          </label>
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
        <CheckboxWithLabel
          checked={terms}
          onChange={() => setTerms(!terms)}
          label={t("auth.termsCheck")}
          id="terms-checkbox"
        />
        {errors.terms && (
          <p className="mb-3 text-[13px] text-rose-600">{errors.terms}</p>
        )}
        {generalError && (
          <p className="mb-3 text-[13px] text-rose-600">{generalError}</p>
        )}
      </AuthModal>
    </PageWrapper>
  );
}
