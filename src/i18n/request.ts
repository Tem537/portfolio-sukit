import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ requestLocale }) => {
  const locales = ["th", "en"];
  const defaultLocale = "th";

  let locale = await requestLocale;
  if (!locale || !locales.includes(locale)) {
    locale = defaultLocale;
  }

  let messages;
  if (locale === "en") {
    messages = (await import("../messages/en.json")).default;
  } else {
    messages = (await import("../messages/th.json")).default;
  }

  return {
    locale,
    messages,
    timeZone: "Asia/Bangkok",
  };
});
