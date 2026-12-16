"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero background (desktop image + dark overlay + inset shadow, per Figma).
 * On scroll: the image moves slower than the content (parallax) and the whole
 * layer shrinks into a rounded frame ("Scrolling-Triggered" variant).
 * Disabled when the user prefers reduced motion.
 */
export default function HeroBg() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Keep ScrollTrigger in sync with Lenis smooth scrolling.
  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = {
          trigger: frame.parentElement,
          start: "top top",
          end: "bottom top",
          scrub: true,
        };
        gsap.to(image, { yPercent: 12, ease: "none", scrollTrigger: trigger });
        gsap.fromTo(
          frame,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          {
            clipPath: "inset(0px 32px 0px 32px round 16px)",
            ease: "none",
            scrollTrigger: trigger,
          },
        );
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="hero-bg-container absolute inset-0 -z-1 overflow-hidden"
    >
      {/* Mobile */}
      <Image
        src="/assets/home/bg-hero-transparent-mobile.webp"
        alt=""
        fill
        priority
        className="md:hidden"
      />
      {/* Desktop */}
      <div ref={imageRef} className="absolute -top-[15px] -bottom-[15%] inset-x-0 hidden md:block">
        <Image
          src="/assets/home/bg-hero-desktop-new.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 100vw, 0px"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 hidden md:block bg-[#0000004d] mix-blend-hard-light" />
      <div className="absolute inset-0 hidden md:block shadow-[inset_0_0_32px_#00000066]" />
    </div>
  );
}
