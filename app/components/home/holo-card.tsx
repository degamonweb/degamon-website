"use client";

import React, { useRef, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MonsterRarity } from "@/app/types";

interface HoloCardProps {
  src: string;
  rarity?: MonsterRarity;
  width?: number;
  height?: number;
  alt?: string;
  disabledBehaviour?: boolean;
  className?: string;
  /** Applied to the tilting element, so shadows/rounding move together with the card. */
  contentClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export default function HoloCard({
  src,
  rarity = "common",
  width = 300,
  height = 420,
  alt = "",
  disabledBehaviour = false,
  className,
  contentClassName,
  // Kartu berada di bawah hero; preload hanya berebut bandwidth dengan gambar LCP.
  priority = false,
  sizes,
}: HoloCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Waktu sentuhan terakhir: browser mobile menembakkan event mouse "tiruan"
  // setelah tap; abaikan supaya tilt tidak menempel.
  const lastTouchAt = useRef(0);
  const pressed = useRef(false);

  const applyTilt = useCallback(
    (clientX: number, clientY: number, lift: boolean) => {
      if (!cardRef.current || !contentRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = Math.min(rect.width, Math.max(0, clientX - rect.left));
      const y = Math.min(rect.height, Math.max(0, clientY - rect.top));

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate rotation (max 15 degrees)
      const rotateX = ((y - centerY) / centerY) * -15;
      const rotateY = ((x - centerX) / centerX) * 15;

      // Direct DOM manipulation for transform. Saat ditekan (sentuh) kartu
      // sedikit "timbul": lebih besar, maju ke depan, dan bayangan menebal.
      contentRef.current.style.transform = lift
        ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(24px) scale3d(1.06, 1.06, 1.06)`
        : `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      contentRef.current.style.boxShadow = lift
        ? "0 18px 36px rgba(26, 26, 26, 0.35)"
        : "";

      // Update CSS variables for background positions
      const bgX = (x / rect.width) * 100;
      const bgY = (y / rect.height) * 100;

      cardRef.current.style.setProperty("--bg-x", `${bgX}%`);
      cardRef.current.style.setProperty("--bg-y", `${bgY}%`);
    },
    [],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabledBehaviour || Date.now() - lastTouchAt.current < 800) return;
      applyTilt(e.clientX, e.clientY, false);
    },
    [disabledBehaviour, applyTilt],
  );

  const resetCard = useCallback(() => {
    if (contentRef.current) {
      contentRef.current.style.transform =
        "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      contentRef.current.style.boxShadow = "";
    }
    if (cardRef.current) {
      cardRef.current.style.setProperty("--bg-x", "50%");
      cardRef.current.style.setProperty("--bg-y", "50%");
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (Date.now() - lastTouchAt.current < 800) return;
    resetCard();
  }, [resetCard]);

  // Sentuhan / pena: tekan = kartu timbul, geser = kartu miring mengikuti jari.
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || disabledBehaviour) return;
      lastTouchAt.current = Date.now();
      pressed.current = true;
      applyTilt(e.clientX, e.clientY, true);
    },
    [disabledBehaviour, applyTilt],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || !pressed.current) return;
      lastTouchAt.current = Date.now();
      applyTilt(e.clientX, e.clientY, true);
    },
    [applyTilt],
  );

  const handlePointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse" || !pressed.current) return;
      lastTouchAt.current = Date.now();
      pressed.current = false;
      resetCard();
    },
    [resetCard],
  );

  // Determine effects based on rarity
  const isCommon = rarity === "common";
  const isRare = rarity === "rare";
  const isLimited = rarity === "limited";

  const showOverlay = isRare || isLimited;
  const showGlare = isLimited;
  const showNoise = isRare || isLimited;

  // Define gradients
  const limitedGradient = `
    linear-gradient(
        115deg,
        transparent 0%,
        rgba(255, 0, 180, 0.4) 30%,
        rgba(0, 255, 255, 0.4) 70%,
        transparent 100%
    )
  `;

  const rareGradient = `
    linear-gradient(
        115deg,
        transparent 0%,
        rgba(160, 160, 160, 0.3) 30%,
        rgba(255, 255, 255, 0.4) 50%,
        rgba(160, 160, 160, 0.3) 70%,
        transparent 100%
    )
  `;

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative z-10 transition-all duration-200 ease-out perspective-1000",
        "select-none [-webkit-touch-callout:none]",
        // Jari di atas kartu tidak menggulir halaman (gesekan dipakai untuk tilt/swipe).
        !disabledBehaviour && "touch-none",
        className,
      )}
      style={
        {
          perspective: "1000px",
          "--bg-x": "50%",
          "--bg-y": "50%",
        } as React.CSSProperties
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      // Cegah menu "Open image / Save image" (klik kanan & long-press).
      onContextMenu={(e) => e.preventDefault()}>
      <div
        ref={contentRef}
        className={cn(
          "relative w-full h-full overflow-hidden transition-all duration-100 ease-out shadow-xl",
          contentClassName,
        )}
        style={{
          transformStyle: "preserve-3d",
        }}>
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes ?? `${width}px`}
          className="w-full h-auto object-cover pointer-events-none select-none [-webkit-touch-callout:none] [-webkit-user-drag:none]"
          draggable={false}
          priority={priority}
        />

        {/* Holographic Overlay */}
        {showOverlay && (
          <div
            className={cn(
              "absolute inset-0 pointer-events-none mix-blend-color-dodge",
            )}
            style={{
              background: isRare ? rareGradient : limitedGradient,
              backgroundPosition: "var(--bg-x) var(--bg-y)",
              backgroundSize: isLimited ? "200% 200%" : "100% 100%",
              zIndex: 20,
              transition: "opacity 0.2s ease",
            }}
          />
        )}

        {/* Specular Glare */}
        {showGlare && (
          <div
            className="absolute inset-0 pointer-events-none mix-blend-overlay"
            style={{
              opacity: 0.8,
              background: `
                radial-gradient(
                    circle at var(--bg-x) var(--bg-y), 
                    rgba(255, 255, 255, 0.9) 0%, 
                    rgba(255, 255, 255, 0.5) 10%, 
                    rgba(255, 255, 255, 0) 50%
                )
            `,
              zIndex: 30,
              transition: "opacity 0.2s ease",
            }}
          />
        )}

        {/* Sparkles/Texture (Optional subtle noise) */}
        {showNoise && (
          <div
            className="absolute inset-0 pointer-events-none opacity-30 mix-blend-soft-light"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              opacity: 0.4,
            }}
          />
        )}
      </div>
    </div>
  );
}
