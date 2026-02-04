"use client";

import { useTranslations } from "@/i18n/context";
import { Link } from "@/i18n/navigation";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-muted-foreground/30">404</h1>
        <h2 className="text-3xl font-bold mt-4 mb-2">{t("title")}</h2>
        <p className="text-muted-foreground mb-8 max-w-md">{t("description")}</p>
        <Button asChild size="lg">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            {t("backHome")}
          </Link>
        </Button>
      </div>
    </div>
  );
}
