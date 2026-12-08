import { useState } from "react";
import { supabase } from "@/supabase/supabase";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import PageWrapper from "@/components/PageWrapper";
import { useTranslation } from "react-i18next";

export default function UpdatePassword() {
  const { t } = useTranslation();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleUpdatePassword = async () => {
    if (!password) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setSuccess(t("auth.successPasswordUpdate"));
    } catch (err: any) {
      setError(err.message || t("auth.errorPasswordUpdate"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <AuthModal
        title={t("auth.updateTitle")}
        description={t("auth.updateDesc")}
        buttonText={loading ? t("common.loading") : t("auth.updateBtn")}
        onClick={handleUpdatePassword}
        buttonDisabled={loading}
      >
        <InputField
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t("auth.passwordPlaceholder")}
          error={error}
          classes="mb-5"
        />

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </AuthModal>
    </PageWrapper>
  );
}
