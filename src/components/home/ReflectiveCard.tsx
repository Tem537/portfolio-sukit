"use client";

import React, { type CSSProperties } from "react";
import Image from "next/image";
import { Fingerprint, Activity, Lock } from "lucide-react";
import styles from "./ReflectiveCard.module.css";

interface ReflectiveCardProps {
  blurStrength?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  overlayColor?: string;
  displacementStrength?: number;
  noiseScale?: number;
  specularConstant?: number;
  grayscale?: number;
  className?: string;
  style?: CSSProperties;
  imageUrl?: string | null;
  name?: string | null;
  role?: string | null;
  idNumber?: string | null;
}

const ReflectiveCard: React.FC<ReflectiveCardProps> = ({
  blurStrength = 12,
  color = "white",
  metalness = 1,
  roughness = 0.4,
  overlayColor = "rgba(255, 255, 255, 0.1)",
  displacementStrength = 20,
  noiseScale = 1,
  specularConstant = 1.2,
  grayscale = 1,
  className = "",
  style = {},
  imageUrl,
  name,
  role,
  idNumber,
}) => {
  const baseFrequency = 0.03 / Math.max(0.1, noiseScale);
  const saturation = 1 - Math.max(0, Math.min(1, grayscale));

  const cssVariables: CSSProperties = {
    "--blur-strength": `${blurStrength}px`,
    "--metalness": metalness,
    "--roughness": roughness,
    "--overlay-color": overlayColor,
    "--text-color": color,
    "--saturation": saturation,
  } as CSSProperties;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.container} ${className || ""}`} style={{ ...style, ...cssVariables }}>
        <svg className={styles.svgFilters} aria-hidden="true">
        <defs>
          <filter id="metallic-displacement" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency={baseFrequency} numOctaves="2" result="noise" />
            <feColorMatrix in="noise" type="luminanceToAlpha" result="noiseAlpha" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displacementStrength}
              xChannelSelector="R"
              yChannelSelector="G"
              result="rippled"
            />
            <feSpecularLighting
              in="noiseAlpha"
              surfaceScale={displacementStrength}
              specularConstant={specularConstant}
              specularExponent="20"
              lightingColor={color}
              result="light"
            >
              <fePointLight x="0" y="0" z="300" />
            </feSpecularLighting>
            <feComposite in="light" in2="rippled" operator="in" result="light-effect" />
            <feBlend in="light-effect" in2="rippled" mode="screen" result="metallic-result" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
              result="solidAlpha"
            />
            <feMorphology in="solidAlpha" operator="erode" radius="45" result="erodedAlpha" />
            <feGaussianBlur in="erodedAlpha" stdDeviation="10" result="blurredMap" />
            <feComponentTransfer in="blurredMap" result="final">
              <feFuncA type="linear" slope="0.5" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

        <div className={styles.noise} />
        <div className={styles.sheen} />
        <div className={styles.border} />

        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.badge}>
              <Lock size={14} />
              <span>SECURE ACCESS</span>
            </div>
            <Activity className={styles.statusIcon} size={20} />
          </div>

          <div className={styles.body}>
            {imageUrl && (
              <div className={`${styles.avatarWrapper} relative`}>
                <Image src={imageUrl} alt="Profile" fill className={styles.avatarImage} sizes="80px" />
              </div>
            )}
            <div>
              <h2 className={styles.userName}>{name || 'YOUR NAME'}</h2>
              <p className={styles.userRole}>{role || 'DEVELOPER'}</p>
            </div>
          </div>

          <div className={styles.footer}>
            <div className={styles.idSection}>
              <span className={styles.label}>ID NUMBER</span>
              <span className={styles.value}>{idNumber || '0000-0000-0000'}</span>
            </div>
            <div>
              <Fingerprint size={32} className={styles.fingerprintIcon} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReflectiveCard;

