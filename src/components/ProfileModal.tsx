import { useState, useEffect, useRef } from "react";
import { updateProfile, updatePassword } from "@/supabase/supabase";
import { useAuthStore } from "@/store/useAuthStore";
import ProfileImg from "@/assets/images/empty-avatar.jpg";
import { useTranslation } from "react-i18next";

type Props = {
  onClose: () => void;
};

export default function ProfileModal({ onClose }: Props) {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const isDemo = useAuthStore((state) => state.isDemo);
  const [loading, setLoading] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [password, setPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    user?.avatarUrl || null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (avatarFile) {
      const url = URL.createObjectURL(avatarFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [avatarFile]);

  const handleSave = async () => {
    try {
      setLoading(true);
      if (isDemo && user) {
        // Demo: update locally only (avatar preview kept for this session).
        useAuthStore.setState({ user: { ...user, displayName, avatarUrl: previewUrl ?? user.avatarUrl } });
        alert(t("profile.profileUpdated"));
        onClose();
        return;
      }
      await updateProfile({
        displayName,
        avatarFile: avatarFile || undefined,
      });

      if (password) await updatePassword(password);

      alert(t("profile.profileUpdated"));
      onClose();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          {t("profile.editProfile")}
        </h2>

        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="group relative">
            <img
              src={previewUrl || ProfileImg}
              className="h-24 w-24 rounded-full border-4 border-gray-100 object-cover shadow-md"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition-opacity group-hover:opacity-100"
            >
              <span className="text-sm font-medium text-white">
                {t("profile.change")}
              </span>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
            className="hidden"
          />
          <p className="text-xs text-gray-400">{t("profile.allowedFormats")}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              {t("profile.displayName")}
            </label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              placeholder={t("profile.yourName")}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              {t("profile.newPassword")}
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <p className="mt-1 text-xs text-gray-400">
              {t("profile.leaveEmpty")}
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl px-6 py-2.5 font-semibold text-gray-600 transition-colors hover:bg-gray-100"
          >
            {t("profile.cancel")}
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex min-w-[100px] items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? t("profile.saving") : t("profile.save")}
          </button>
        </div>
      </div>
    </div>
  );
}
