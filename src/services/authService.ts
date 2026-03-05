import { supabase } from "@/supabase/supabase";
import { AuthUser } from "@/types/AuthUser";

export const registerUser = async (
  email: string,
  password: string,
  displayName?: string,
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName ?? "" } },
  });
  if (error) throw error;
  return data.user;
};

export async function loginUser(
  email: string,
  password: string,
): Promise<AuthUser> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    throw error ?? new Error("No user returned");
  }

  const user = data.user;

  return {
    id: user.id,
    email: user.email ?? null,
    displayName: user.user_metadata?.display_name ?? null,
    avatarUrl: user.user_metadata?.avatar_url ?? null,
  };
}

export const logoutUser = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const subscribeToAuthChanges = (
  callback: (user: any | null) => void,
) => {
  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      callback(session?.user ?? null);
    },
  );
  return listener;
};
