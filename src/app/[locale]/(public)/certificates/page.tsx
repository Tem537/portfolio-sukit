import { Metadata } from "next";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Certificate } from "@/types/database";
import { format } from "date-fns";
import { th, enUS } from "date-fns/locale";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "certificates");
  return { title: t("metaTitle"), description: t("metaDesc") };
}

export default async function CertificatesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "certificates");
  const dateLocale = locale === "th" ? th : enUS;

  const supabase = await createClient();
  const { data } = await supabase
    .from("certificates")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("issue_date", { ascending: false });

  const certificates = (data || []) as Certificate[];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t("subtitle")}</p>
      </div>

      {certificates.length === 0 ? (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">{t("noData")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((certificate) => {
            const mode = (certificate.display_mode as "contain" | "cover") || "cover";
            const rotation = certificate.rotation ?? 0;
            const issueDate = certificate.issue_date ? new Date(certificate.issue_date) : null;
            const expiryDate = certificate.expiry_date ? new Date(certificate.expiry_date) : null;
            const now = new Date();
            const isExpired = expiryDate ? expiryDate < now : false;
            const isNew =
              issueDate != null
                ? (now.getTime() - issueDate.getTime()) / (1000 * 60 * 60 * 24 * 365) < 1
                : false;

            return (
              <Card
                key={certificate.id}
                className="flex flex-col overflow-hidden border border-border/70 bg-card/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/60"
              >
                {certificate.certificate_image_url && (
                  <a
                    href={certificate.certificate_image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-video min-h-[260px] overflow-hidden bg-muted block"
                  >
                    <Image
                      src={certificate.certificate_image_url}
                      alt={certificate.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className={mode === "cover" ? "object-cover" : "object-contain"}
                      style={{ transform: rotation ? `rotate(${rotation}deg)` : undefined, transition: "transform 0.4s ease" }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </a>
                )}

                <CardHeader>
                  <div className="flex items-start gap-3">
                    {certificate.issuer_logo_url && (
                      <Image
                        src={certificate.issuer_logo_url}
                        alt={certificate.issuer}
                        width={40}
                        height={40}
                        className="rounded"
                      />
                    )}
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">{certificate.title}</CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="font-medium">{certificate.issuer}</span>
                        {certificate.issue_date && (
                          <Badge variant="secondary" className="text-xs">
                            {t("issuedOn")} {format(new Date(certificate.issue_date), "d MMM yyyy", { locale: dateLocale })}
                          </Badge>
                        )}
                        {isNew && (
                          <Badge variant="default" className="text-xs">
                            {t("new")}
                          </Badge>
                        )}
                        {expiryDate && (
                          <Badge variant={isExpired ? "destructive" : "outline"} className="text-xs">
                            {isExpired ? t("expired") : t("valid")}
                          </Badge>
                        )}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-3">
                  {certificate.description && (
                    <p className="text-sm text-muted-foreground line-clamp-3">{certificate.description}</p>
                  )}
                  {certificate.expiry_date && (
                    <p className="text-xs text-muted-foreground">
                      {t("expiryDate")}: {format(new Date(certificate.expiry_date), "d MMM yyyy", { locale: dateLocale })}
                    </p>
                  )}
                  {certificate.credential_id && (
                    <p className="text-xs text-muted-foreground">
                      {t("credentialId")}: {certificate.credential_id}
                    </p>
                  )}
                  {certificate.credential_url && (
                    <Button asChild variant="outline" size="sm" className="mt-auto w-full group">
                      <a href={certificate.credential_url} target="_blank" rel="noopener noreferrer">
                        {t("viewFullCertificate")}
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
