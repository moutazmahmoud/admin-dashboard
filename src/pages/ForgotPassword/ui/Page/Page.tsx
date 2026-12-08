import { supabase } from "@/supabase/supabase";
import { useState } from "react";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import { Link } from "react-router-dom";
import PageWrapper from "@/components/PageWrapper";
import { useTranslation } from "react-i18next";

export default function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isInvalid = !email;

  const handleResetPassword = async () => {
    if (loading || isInvalid) return;

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + "/auth/update-password", // optional redirect URL after reset
      });

      if (error) throw error;

      setMessage(t("auth.successResetSent"));
    } catch (err: any) {
      setError(err.message || t("auth.errorResetSent"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <AuthModal
        title={t("auth.forgotTitle")}
        description={t("auth.forgotDesc")}
        buttonText={loading ? t("auth.sending") : t("auth.sendResetBtn")}
        onClick={handleResetPassword}
        buttonDisabled={isInvalid || loading}
        bottomChildren={
          <div className="mt-6 flex items-center justify-center text-[13.5px] text-ink-muted">
            {t("auth.backTo")}{" "}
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
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("auth.emailPlaceholder")}
          error={error}
          classes="mb-5"
        />
        {message && <p className="mt-1 text-sm text-green-600">{message}</p>}
      </AuthModal>
    </PageWrapper>
  );
}
