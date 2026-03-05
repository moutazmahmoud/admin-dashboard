import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "@/supabase/supabase";
import { AuthUser } from "@/types/AuthUser";

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  isAuthResolved: boolean;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  initAuthListener: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      error: null,
      isAuthResolved: false,

      register: async (email, password, displayName) => {
        try {
          set({ loading: true, error: null });
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { display_name: displayName } },
          });
          if (error) throw error;

          if (data.user) {
            const { id, email } = data.user;
            set({ user: { id, email: email ?? null, displayName } });
          }
        } catch (err: any) {
          set({ error: err.message });
        } finally {
          set({ loading: false });
        }
      },

      login: async (email, password) => {
        try {
          set({ loading: true, error: null });
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;

          if (data.user) {
            const { id, email, user_metadata } = data.user;
            set({
              user: {
                id,
                email: email ?? null,
                displayName: user_metadata?.display_name,
                avatarUrl: user_metadata?.avatar_url,
              },
            });
          }
        } catch (err: any) {
          set({ error: err.message });
        } finally {
          set({ loading: false });
        }
      },

      logout: async () => {
        await supabase.auth.signOut();
        set({ user: null });
      },

      setUser: (user) => {
        set({ user });
      },

      initAuthListener: () => {
        supabase.auth.onAuthStateChange((_event, session) => {
          const u = session?.user;
          if (u) {
            const { id, email, user_metadata } = u;
            set({
              user: {
                id,
                email: email ?? null,
                displayName: user_metadata?.display_name,
                avatarUrl: user_metadata?.avatar_url,
              },
            });
          } else {
            set({ user: null });
          }
          set({ isAuthResolved: true });
        });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user, // persist only user info
      }),
    },
  ),
);
