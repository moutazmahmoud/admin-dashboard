import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "@/supabase/supabase";
import { AuthUser } from "@/types/AuthUser";

/** Visitor account used by "Try the demo": no Supabase sign-in, data stays in this browser. */
export const DEMO_USER: AuthUser = {
  id: "demo-user",
  email: "demo@admin-dashboard.app",
  displayName: "Demo Admin",
};

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  isAuthResolved: boolean;
  isDemo: boolean;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  loginDemo: () => void;
  initAuthListener: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: false,
      error: null,
      isAuthResolved: false,
      isDemo: false,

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
        if (get().isDemo) {
          set({ user: null, isDemo: false });
          return;
        }
        await supabase.auth.signOut();
        set({ user: null });
      },

      setUser: (user) => {
        set({ user, isDemo: false });
      },

      loginDemo: () => {
        set({ user: DEMO_USER, isDemo: true, error: null, isAuthResolved: true });
      },

      initAuthListener: () => {
        // Never leave the app stuck on the splash screen if Supabase is slow or unreachable.
        setTimeout(() => {
          if (!get().isAuthResolved) set({ isAuthResolved: true });
        }, 4000);

        supabase.auth.onAuthStateChange((_event, session) => {
          if (get().isDemo) {
            set({ isAuthResolved: true });
            return;
          }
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
        isDemo: state.isDemo,
      }),
    },
  ),
);
