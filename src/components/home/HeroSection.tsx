"use client";

import { useTranslations } from "@/i18n/context";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile } from "@/types/database";
import ReflectiveCard from "./ReflectiveCard";

interface HeroStats {
  projects: number;
  skills: number;
}

interface HeroSectionProps {
  profile: Profile | null;
  stats?: HeroStats;
}

export function HeroSection({ profile, stats }: HeroSectionProps) {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center md:justify-start overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/10" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="w-full px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-10 md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted-foreground mb-4"
            >
              {t("greeting")}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-foreground via-foreground/80 to-foreground bg-clip-text">
                {profile?.full_name || t("defaultName")}
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary mb-4"
            >
              <span className="typewriter">
                {profile?.title || t("defaultTitle")}
              </span>
            </motion.h2>

            {stats && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="mb-6 grid grid-cols-2 gap-4 max-w-md text-sm text-muted-foreground"
              >
                <div className="rounded-xl border bg-background/60 px-3 py-2">
                  <p className="text-xs uppercase tracking-wide">{t("projects")}</p>
                  <p className="text-lg font-semibold text-foreground">{stats.projects}</p>
                </div>
                <div className="rounded-xl border bg-background/60 px-3 py-2">
                  <p className="text-xs uppercase tracking-wide">{t("skills")}</p>
                  <p className="text-lg font-semibold text-foreground">{stats.skills}</p>
                </div>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-muted-foreground max-w-2xl mb-8"
            >
              {profile?.bio || t("bio")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-start md:items-center justify-start gap-4 mb-8"
            >
              <Button asChild size="lg" className="group">
                <Link href="/projects">
                  {t("viewProjects")}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              {profile?.resume_url && (
                <Button asChild variant="outline" size="lg">
                  <a href={profile.resume_url} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    {t("downloadResume")}
                  </a>
                </Button>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center justify-start gap-4"
            >
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">{t("github")}</span>
                </a>
              )}
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">{t("linkedin")}</span>
                </a>
              )}
            </motion.div>
          </motion.div>

          <div className="mt-10 md:mt-0 md:self-center md:ml-auto md:mr-40">
            <ReflectiveCard
              overlayColor="rgba(0, 0, 0, 0.25)"
              blurStrength={6.5}
              glassDistortion={30}
              metalness={1}
              roughness={0.75}
              displacementStrength={20}
              noiseScale={1}
              specularConstant={5}
              grayscale={0.15}
              color="#ffffff"
              imageUrl={profile?.avatar_url || null}
              name={profile?.full_name || null}
              role={profile?.title || null}
              idNumber={profile?.phone || null}
            />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
          />
        </div>
      </motion.div>
    </section>
  );
}
