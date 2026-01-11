// LanguageContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import useTranslationStore from "../stores/LanguageStore";

// type LanguageContextType = {
//   language: string;
//   setLanguage: React.Dispatch<React.SetStateAction<string>>;
//   translations: Record<string, Record<string, string>>;
// };
type Translations = Record<string, string | Record<string, string>>;

type LanguageContextType = {
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
  translations: Record<string, Translations>;
};
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState("en");
  const [translations, setTranslations] = useState<
    Record<string, Translations>
  >({});

  const { setTranslations: setTranslationsStore } = useTranslationStore();

  useEffect(() => {
    async function loadTranslations() {
      const enTranslations = await import("../translations/en.json");
      const arTranslations = await import("../translations/ar.json");

      const parsedTranslations: Record<string, Translations> = {
        en: enTranslations.default,
        ar: arTranslations.default,
      };

      setTranslations(parsedTranslations);
      setTranslationsStore(parsedTranslations);
    }

    loadTranslations();
  }, [language]);

  const contextValue = { language, setLanguage, translations };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
