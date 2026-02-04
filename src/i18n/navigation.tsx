"use client";

import { useParams, useRouter as useNextRouter, usePathname as useNextPathname } from "next/navigation";
import NextLink from "next/link";
import { ComponentProps, forwardRef } from "react";

const locales = ["th", "en"] as const;
type Locale = (typeof locales)[number];

export function useLocale(): Locale {
  const params = useParams();
  const locale = params?.locale as string;
  return locales.includes(locale as Locale) ? (locale as Locale) : "th";
}

export function usePathname(): string {
  const pathname = useNextPathname();
  const locale = useLocale();
  // Remove locale prefix from pathname
  const localePrefix = `/${locale}`;
  if (pathname.startsWith(localePrefix)) {
    const rest = pathname.slice(localePrefix.length);
    return rest || "/";
  }
  return pathname;
}

export function useRouter() {
  const router = useNextRouter();
  const locale = useLocale();

  return {
    push: (href: string) => {
      const fullPath = href.startsWith("/") ? `/${locale}${href}` : href;
      router.push(fullPath);
    },
    replace: (href: string) => {
      const fullPath = href.startsWith("/") ? `/${locale}${href}` : href;
      router.replace(fullPath);
    },
    back: () => router.back(),
    forward: () => router.forward(),
    refresh: () => router.refresh(),
    prefetch: (href: string) => {
      const fullPath = href.startsWith("/") ? `/${locale}${href}` : href;
      router.prefetch(fullPath);
    },
  };
}

interface LinkProps extends Omit<ComponentProps<typeof NextLink>, "href"> {
  href: string;
  locale?: Locale;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, locale: localeProp, ...props },
  ref
) {
  const currentLocale = useLocale();
  const locale = localeProp || currentLocale;
  
  // Build full path with locale
  const fullHref = href.startsWith("/") ? `/${locale}${href}` : href;
  
  return <NextLink ref={ref} href={fullHref} {...props} />;
});
