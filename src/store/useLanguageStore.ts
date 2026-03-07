import { create } from "zustand";
import { persist } from "zustand/middleware";

type LanguageState = {
  language: string;
  setLanguage: (lang: string) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "en", // Default language
      setLanguage: (lang) => {
        set({ language: lang });
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lang;
      },
    }),
    {
      name: "language-storage",
    },
  ),
);
