"use client";

import * as React from "react";

import type { Language } from "./index";
import { createT } from "./index";

export type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const I18nContext = React.createContext<I18nContextValue | null>(null);

export function I18nProvider({
  language,
  setLanguage,
  children,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = React.useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export function useT() {
  const { language } = useI18n();
  return React.useMemo(() => createT(language), [language]);
}
