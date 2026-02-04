import thMessages from "@/messages/th.json";
import enMessages from "@/messages/en.json";

type Messages = typeof thMessages;
type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
          : `${K}`
        : never;
    }[keyof T]
  : never;

const messages: Record<string, Messages> = {
  th: thMessages,
  en: enMessages,
};

export function getMessages(locale: string): Messages {
  return messages[locale] || messages.th;
}

export function createTranslator(locale: string, namespace?: string) {
  const allMessages = getMessages(locale);

  return function t(key: string, values?: Record<string, string | number>): string {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    const keys = fullKey.split(".");

    let result: unknown = allMessages;
    for (const k of keys) {
      if (result && typeof result === "object" && k in result) {
        result = (result as Record<string, unknown>)[k];
      } else {
        console.warn(`Translation missing: ${fullKey}`);
        return fullKey;
      }
    }

    if (typeof result !== "string") {
      console.warn(`Translation is not a string: ${fullKey}`);
      return fullKey;
    }

    // Replace placeholders like {name} with values
    if (values) {
      return result.replace(/\{(\w+)\}/g, (_, key) => {
        return values[key]?.toString() ?? `{${key}}`;
      });
    }

    return result;
  };
}

// Server-side getTranslations replacement
export async function getServerTranslations(
  locale: string,
  namespace?: string
) {
  return createTranslator(locale, namespace);
}
