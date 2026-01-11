import { create } from "zustand";

// Allow translations to be string or nested object
type TranslationValue = string | Record<string, any>;

type TranslationStoreState = {
  language: string;
  translations: Record<string, Record<string, TranslationValue>>;
  setLanguage: (language: string) => void;
  setTranslations: (
    translations: Record<string, Record<string, TranslationValue>>
  ) => void;
  getTranslation: (key: string) => string;
};

const enTranslations = await import("../translations/en.json");
const arTranslations = await import("../translations/ar.json");

// Helper function to get language from local storage or default to 'ar'
const getInitialLanguage = (): string => {
  if (typeof localStorage !== "undefined") {
    const savedLanguage = localStorage.getItem("language");
    return savedLanguage ? savedLanguage : "ar";
  }
  return "ar";
};

const useTranslationStore = create<TranslationStoreState>((set, get) => ({
  language: getInitialLanguage(),
  translations: {
    en: enTranslations.default,
    ar: arTranslations.default,
  },
  setLanguage: (language) => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("language", language);
    }
    set({ language });
  },
  setTranslations: (translations) => {
    set({ translations });
  },
  getTranslation: (key: string) => {
    const { language, translations } = get();

    const keys = key.split(".");
    let result: any = translations?.[language];
    for (const k of keys) {
      if (typeof result === "object" && result !== null && k in result) {
        result = result[k];
      } else {
        return key; // fallback to key if missing
      }
    }

    return typeof result === "string" ? result : key;
  },
}));

export default useTranslationStore;
