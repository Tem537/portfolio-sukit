import { notFound } from "next/navigation";
import { I18nProvider } from "@/i18n/context";
import { SetLocaleLang } from "@/components/layout/SetLocaleLang";

const locales = ["th", "en"] as const;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as "th" | "en")) {
    notFound();
  }

  return (
    <I18nProvider locale={locale}>
      <SetLocaleLang locale={locale} />
      {children}
    </I18nProvider>
  );
}
