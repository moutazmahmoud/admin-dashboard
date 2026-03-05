import { useState } from "react";
import { supabase } from "@/supabase/supabase";
import InputField from "@/components/Input";
import AuthModal from "@/components/AuthModal";
import PageWrapper from "@/components/PageWrapper";

export default function UpdatePassword() {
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

      setSuccess("Password updated successfully");
    } catch (err: any) {
      setError(err.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <AuthModal
        title="Set New Password"
        description="Enter your new password"
        buttonText={loading ? "Loading..." : "Update Password"}
        onClick={handleUpdatePassword}
        buttonDisabled={loading}
      >
        <InputField
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          error={error}
          classes="mb-6"
        />

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
      </AuthModal>
    </PageWrapper>
  );
 
}
