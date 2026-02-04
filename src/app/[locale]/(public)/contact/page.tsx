import { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerTranslations } from "@/i18n/translations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "contact");
  return {
    title: t("metaTitle"),
    description: t("metaDesc"),
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const t = await getServerTranslations(locale, "contact");

  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("email, phone")
    .limit(1)
    .maybeSingle();
  const profile = data as { email: string | null; phone: string | null } | null;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("title")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t("subtitle")}</p>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  {t("email")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {profile?.email ? (
                    <a href={`mailto:${profile.email}`} className="text-foreground hover:text-primary transition-colors">
                      {profile.email}
                    </a>
                  ) : (
                    "example@email.com"
                  )}
                </CardDescription>
              </CardContent>
            </Card>

            {profile?.phone && (
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    {t("phone")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    <a href={`tel:${profile.phone}`} className="text-foreground hover:text-primary transition-colors">
                      {profile.phone}
                    </a>
                  </CardDescription>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  {t("address")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{t("addressValue")}</CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t("sendMessage")}</CardTitle>
                <CardDescription>{t("formDesc")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
