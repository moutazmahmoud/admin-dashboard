import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpApi from "i18next-http-backend";
import { useLanguageStore } from "./store/useLanguageStore";

// Initialize the document based on the store's initial value
const initialLanguage = useLanguageStore.getState().language;
document.documentElement.dir = initialLanguage === "ar" ? "rtl" : "ltr";
document.documentElement.lang = initialLanguage;

i18n
  .use(HttpApi) // loads translations from /public/locales
  .use(initReactI18next)
  .init({
    lng: initialLanguage,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    interpolation: {
      escapeValue: false, // React already safeguards from XSS
    },
    backend: {
      loadPath: "/locales/{{lng}}/translation.json",
    },
  });

// Sync i18n language with the Zustand store changes
useLanguageStore.subscribe((state, prevState) => {
  if (state.language !== prevState.language) {
    if (i18n.language !== state.language) {
      i18n.changeLanguage(state.language);
    }
  }
});

export default i18n;
