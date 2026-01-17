"use client";

import * as React from "react";

import { I18nProvider, useI18n } from "@/shared/i18n/react";
import type { Language } from "@/shared/i18n";

const STORAGE_KEY = "tezpost.language";
const COOKIE_KEY = "tezpost_language";

function isLanguage(value: unknown): value is Language {
  return value === "ru" || value === "en" || value === "tj";
}

function readCookieLanguage(): Language | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";").map((x) => x.trim());
  const found = parts.find((x) => x.startsWith(`${COOKIE_KEY}=`));
  if (!found) return null;
  const raw = decodeURIComponent(found.split("=")[1] ?? "");
  return isLanguage(raw) ? raw : null;
}

function writeCookieLanguage(language: Language) {
  document.cookie = `${COOKIE_KEY}=${encodeURIComponent(language)}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = React.useState<Language>("ru");

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) {
      setLanguageState(stored);
      return;
    }

    const cookieLang = readCookieLanguage();
    if (cookieLang) {
      setLanguageState(cookieLang);
    }
  }, []);

  const setLanguage = React.useCallback((next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    writeCookieLanguage(next);
  }, []);

  return (
    <I18nProvider language={language} setLanguage={setLanguage}>
      {children}
    </I18nProvider>
  );
}

export function useLanguage() {
  return useI18n();
}
