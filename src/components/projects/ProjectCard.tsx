"use client";

import { useTranslations } from "@/i18n/context";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/database";
import { useRef, useState, useEffect } from "react";

// ตรวจสอบว่าเป็น Figma URL หรือไม่
function isFigmaUrl(url: string): boolean {
  return url.includes("figma.com");
}

// ตรวจสอบว่าเป็น Google Drive URL หรือไม่
function isGoogleDriveUrl(url: string): boolean {
  return url.includes("drive.google.com");
}

// แปลง Figma URL เป็น embed URL
function getFigmaEmbedUrl(url: string): string {
  if (url.includes("/embed")) return url;
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
}

// แปลง Google Drive URL เป็น embed URL
function getGoogleDriveEmbedUrl(url: string): string {
  if (url.includes("/preview")) return url;
  if (url.includes("/view")) {
    return url.replace("/view", "/preview");
  }
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

// ตรวจสอบว่าเป็น special embed หรือไม่
function isSpecialEmbed(url: string): boolean {
  return isFigmaUrl(url) || isGoogleDriveUrl(url);
}

// รับ embed URL ตาม platform
function getEmbedUrl(url: string): string {
  if (isFigmaUrl(url)) return getFigmaEmbedUrl(url);
  if (isGoogleDriveUrl(url)) return getGoogleDriveEmbedUrl(url);
  return url;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const t = useTranslations("projects");
  const tCommon = useTranslations("common");
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  const isSpecial = project.demo_url ? isSpecialEmbed(project.demo_url) : false;

  useEffect(() => {
    if (isSpecial) return; // Figma/Google Drive ไม่ต้อง scale
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setScale(containerWidth / 1920);
      }
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [isSpecial]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col overflow-hidden group hover:shadow-lg transition-shadow">
        <div ref={containerRef} className="relative aspect-video overflow-hidden bg-muted">
          {project.demo_url ? (
            isSpecial ? (
              // Figma/Google Drive ใช้ iframe responsive ปกติ
              <iframe
                src={getEmbedUrl(project.demo_url)}
                title={project.title}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
              />
            ) : (
              // เว็บปกติใช้ scale 1920x1080
              <div
                className="absolute top-0 left-0 origin-top-left bg-white"
                style={{
                  width: "1920px",
                  height: "1080px",
                  transform: `scale(${scale})`,
                }}
              >
                <iframe
                  src={project.demo_url}
                  title={project.title}
                  width={1920}
                  height={1080}
                  className="border-0 block w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
                  allowFullScreen
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>
            )
          ) : project.thumbnail_url ? (
            <Image
              src={project.thumbnail_url}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
              <span className="text-4xl font-bold text-primary/30">{project.title.charAt(0)}</span>
            </div>
          )}
          {project.is_featured && (
            <Badge className="absolute top-2 right-2 z-10">{t("featured")}</Badge>
          )}
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </CardTitle>
          <CardDescription className="line-clamp-2">
            {project.description || tCommon("noDescription")}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1">
          <div className="flex flex-wrap gap-2">
            {project.technologies?.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
            {project.technologies && project.technologies.length > 4 && (
              <Badge variant="outline">+{project.technologies.length - 4}</Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex gap-2">
          <Button asChild variant="default" size="sm" className="flex-1">
            <Link href={`/projects/${project.slug}`}>{t("viewDetails")}</Link>
          </Button>
          {project.demo_url && (
            <Button asChild variant="outline" size="icon">
              <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                <span className="sr-only">{t("viewDemo")}</span>
              </a>
            </Button>
          )}
          {project.github_url && (
            <Button asChild variant="outline" size="icon">
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                <span className="sr-only">{t("viewCode")}</span>
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
