"use client";

import { useRef, useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";

interface ProjectEmbedProps {
  url: string;
  title: string;
}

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
  // ถ้าเป็น preview อยู่แล้ว ใช้เลย
  if (url.includes("/preview")) return url;
  // แปลง /view เป็น /preview
  if (url.includes("/view")) {
    return url.replace("/view", "/preview");
  }
  // ดึง file ID และสร้าง embed URL
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

// ตรวจสอบว่าเป็น special embed (Figma, Google Drive) หรือไม่
function isSpecialEmbed(url: string): boolean {
  return isFigmaUrl(url) || isGoogleDriveUrl(url);
}

// รับ embed URL ตาม platform
function getEmbedUrl(url: string): string {
  if (isFigmaUrl(url)) return getFigmaEmbedUrl(url);
  if (isGoogleDriveUrl(url)) return getGoogleDriveEmbedUrl(url);
  return url;
}

// รับชื่อ platform
function getPlatformName(url: string): string {
  if (isFigmaUrl(url)) return "Figma Design";
  if (isGoogleDriveUrl(url)) return "Google Drive";
  return "Live Preview";
}

export function ProjectEmbed({ url, title }: ProjectEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const isSpecial = isSpecialEmbed(url);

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

  const embedUrl = getEmbedUrl(url);
  const platformName = getPlatformName(url);

  return (
    <div className="rounded-lg border bg-muted mb-8 overflow-hidden">
      <div className="bg-muted px-3 py-2 text-sm text-muted-foreground flex items-center gap-2">
        <ExternalLink className="h-4 w-4" />
        {platformName}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-primary hover:underline"
        >
          เปิดในแท็บใหม่
        </a>
      </div>
      {isSpecial ? (
        // Figma/Google Drive ใช้ iframe responsive ปกติ
        <div className="relative aspect-video overflow-hidden bg-white">
          <iframe
            src={embedUrl}
            title={title}
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
          />
        </div>
      ) : (
        // เว็บปกติใช้ scale 1920x1080
        <div ref={containerRef} className="relative aspect-video overflow-hidden bg-white">
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: "1920px",
              height: "1080px",
              transform: `scale(${scale})`,
            }}
          >
            <iframe
              src={embedUrl}
              title={title}
              width={1920}
              height={1080}
              className="border-0 block w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
              allowFullScreen
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            />
          </div>
        </div>
      )}
    </div>
  );
}
