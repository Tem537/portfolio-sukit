"use client";

import { useTranslations } from "@/i18n/context";
import { Link } from "@/i18n/navigation";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

interface FooterProps {
  profile?: {
    github_url?: string | null;
    linkedin_url?: string | null;
    twitter_url?: string | null;
    email?: string | null;
  } | null;
}

export function Footer({ profile }: FooterProps) {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const currentYear = new Date().getFullYear();

  const githubUrl = profile?.github_url || "https://github.com";
  const linkedinUrl = profile?.linkedin_url || "https://linkedin.com";
  const twitterUrl = profile?.twitter_url || "https://twitter.com";
  const email = profile?.email || "example@email.com";

  const links = [
    { href: "/about", key: "about" as const },
    { href: "/experience", key: "experience" as const },
    { href: "/education", key: "education" as const },
    { href: "/projects", key: "projects" as const },
    { href: "/certificates", key: "certificates" as const },
    { href: "/contact", key: "contact" as const },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-bold">
              {t("brand")}
            </Link>
            <p className="mt-2 text-muted-foreground max-w-md">{t("description")}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {links.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("social")}</h3>
            <div className="flex space-x-4">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {currentYear} {t("brand")}. {t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
