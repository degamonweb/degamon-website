"use client";

import React, { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HoloCardProps {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
  disabledBehaviour?: boolean;
  className?: string;
}

export default function HoloCard({
  src,
  width = 300,
  height = 420,
  alt = "",
  disabledBehaviour = false,
  className,
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const [bgPosition, setBgPosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || disabledBehaviour) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (max 15 degrees)
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    setRotate({ x: rotateX, y: rotateY });
    setOpacity(1);
    setBgPosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
    setOpacity(0);
    setBgPosition({ x: 50, y: 50 });
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative z-10 transition-all duration-200 ease-out will-change-transform perspective-1000",
        className
      )}
      style={{
        perspective: "1000px",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}>
      <div
        className="relative w-full h-full overflow-hidden transition-all duration-100 ease-out shadow-xl"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)`,
          transformStyle: "preserve-3d",
        }}>
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          className="w-full h-auto object-cover"
          priority
        />

        {/* Holographic Overlay */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-color-dodge"
          style={{
            opacity: opacity,
            background: `
                linear-gradient(
                    115deg,
                    transparent 0%,
                    rgba(255, 0, 180, 0.4) 30%,
                    rgba(0, 255, 255, 0.4) 70%,
                    transparent 100%
                )
            `,
            backgroundPosition: `${bgPosition.x}% ${bgPosition.y}%`,
            backgroundSize: "200% 200%",
            zIndex: 20,
            transition: "opacity 0.2s ease",
          }}
        />

        {/* Specular Glare */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay"
          style={{
            opacity: opacity * 0.8,
            background: `
                radial-gradient(
                    circle at ${bgPosition.x}% ${bgPosition.y}%, 
                    rgba(255, 255, 255, 0.9) 0%, 
                    rgba(255, 255, 255, 0.5) 10%, 
                    rgba(255, 255, 255, 0) 50%
                )
            `,
            zIndex: 30,
            transition: "opacity 0.2s ease",
          }}
        />

        {/* Sparkles/Texture (Optional subtle noise) */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 mix-blend-soft-light"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            opacity: opacity * 0.4,
          }}
        />
      </div>
    </div>
  );
}
