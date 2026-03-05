import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "Supabase URL or Anon Key is missing. Check your .env file and restart your build.",
    { supabaseUrl, hasKey: !!supabaseAnonKey },
  );
}

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");

// Auth functions
export async function register(
  email: string,
  password: string,
  displayName: string,
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName } },
  });
  if (error) throw error;
  return data.user;
}

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data.user;
}

export async function logout() {
  await supabase.auth.signOut();
}

export async function updateProfile({
  displayName,
  avatarFile,
}: {
  displayName?: string;
  avatarFile?: File;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  let avatarUrl = user.user_metadata?.avatar_url;

  if (avatarFile) {
    const fileExt = avatarFile.name.split(".").pop();
    const filePath = `${user.id}/avatar-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("profiles")
      .upload(filePath, avatarFile, { upsert: true });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from("profiles").getPublicUrl(filePath);
    avatarUrl = data.publicUrl;
  }

  const { data: updatedUser, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        display_name: displayName || user.user_metadata?.display_name,
        avatar_url: avatarUrl,
      },
    });

  if (updateError) throw updateError;

  return {
    displayName: updatedUser.user.user_metadata.display_name,
    avatarUrl: updatedUser.user.user_metadata.avatar_url,
  };
}

export async function updatePassword(newPassword: string) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}
