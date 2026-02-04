"use client";

import { createContext, useContext, ReactNode } from "react";
import thMessages from "@/messages/th.json";
import enMessages from "@/messages/en.json";

type Messages = typeof thMessages;

interface I18nContextType {
  locale: string;
  messages: Messages;
  t: (key: string, values?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

function getNestedValue(obj: unknown, path: string): string | undefined {
  const keys = path.split(".");
  let result: unknown = obj;
  for (const key of keys) {
    if (result && typeof result === "object" && key in result) {
      result = (result as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return typeof result === "string" ? result : undefined;
}

function createTranslator(messages: Messages) {
  return function t(key: string, values?: Record<string, string | number>): string {
    const result = getNestedValue(messages, key);
    if (!result) {
      console.warn(`Translation missing: ${key}`);
      return key;
    }
    if (values) {
      return result.replace(/\{(\w+)\}/g, (_, k) => values[k]?.toString() ?? `{${k}}`);
    }
    return result;
  };
}

interface I18nProviderProps {
  locale: string;
  children: ReactNode;
}

export function I18nProvider({ locale, children }: I18nProviderProps) {
  const messages = locale === "en" ? enMessages : thMessages;
  const t = createTranslator(messages);

  return (
    <I18nContext.Provider value={{ locale, messages, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslations(namespace?: string) {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslations must be used within I18nProvider");
  }

  return function t(key: string, values?: Record<string, string | number>): string {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return context.t(fullKey, values);
  };
}

export function useLocale(): string {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useLocale must be used within I18nProvider");
  }
  return context.locale;
}
