"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/lib/lenis";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Scroll distance (px) after which the hero switches to the framed variant. */
const SCROLLED_THRESHOLD = 8;

/** Matches the frame's CSS transition (duration-500) plus a small buffer (ms). */
const TRANSITION_LOCK_MS = 560;

/** Keys that scroll the page; "down" ones start the transition from the top. */
const DOWN_KEYS = new Set(["ArrowDown", "PageDown", " ", "End"]);
const UP_KEYS = new Set(["ArrowUp", "PageUp", "Home"]);

/**
 * Hero background with the two Figma variants ("Component Degamon" > heroSection):
 * - `default`: full-bleed image.
 * - `scrolled` ("Scrolling-Trigered"): image inside a rounded frame with margin
 *   and notches (top for the logo, bottom corners).
 * The variant is stored as `data-variant` on the closest `.top-section`, so the
 * sibling logo / scroll button can react to it with `group-data-[variant=…]/hero`.
 * Frame changes are CSS transitions (reversible, no scrub).
 */
export default function HeroBg() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Keep ScrollTrigger in sync with Lenis smooth scrolling.
  const lenis = useLenis(() => ScrollTrigger.update());
  const lenisRef = useRef<Lenis | undefined>(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // Variant switch with a scroll lock: scrolling down from the top first plays
  // the whole transition (page held in place, input discarded), only then does
  // the page start moving. Reaching the top again plays it back the same way.
  useEffect(() => {
    const root = frameRef.current?.closest<HTMLElement>(".top-section");
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let locked = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let touchY = 0;

    const setVariant = (next: "default" | "scrolled") => {
      if (root.dataset.variant !== next) root.dataset.variant = next;
    };

    const lock = (next: "default" | "scrolled") => {
      setVariant(next);
      if (reduceMotion.matches) return;
      locked = true;
      lenisRef.current?.stop();
      clearTimeout(timer);
      timer = setTimeout(() => {
        locked = false;
        lenisRef.current?.start();
      }, TRANSITION_LOCK_MS);
    };

    const atTop = () => window.scrollY <= 1;
    const isDefault = () => root.dataset.variant !== "scrolled";

    // Returns true when the input was consumed (caller prevents default).
    const gate = (down: boolean, up: boolean) => {
      if (locked) return true;
      if (down && atTop() && isDefault()) {
        lock("scrolled");
        return true;
      }
      if (up && atTop() && !isDefault()) {
        lock("default");
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      if (gate(e.deltaY > 0, e.deltaY < 0)) e.preventDefault();
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? touchY;
      const dy = touchY - y; // > 0: finger moving up = scrolling down
      if (gate(dy > 4, dy < -4) && e.cancelable) e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable=true]")) return;
      const down = DOWN_KEYS.has(e.key) && !(e.key === " " && e.shiftKey);
      const up = UP_KEYS.has(e.key) || (e.key === " " && e.shiftKey);
      if ((down || up) && gate(down, up)) e.preventDefault();
    };

    // Fallback for programmatic scrolling (anchors, restored position, "to top").
    const onScroll = () => {
      if (locked) return;
      if (window.scrollY > SCROLLED_THRESHOLD) setVariant("scrolled");
      else if (atTop() && !isDefault()) lock("default");
    };

    setVariant(window.scrollY > SCROLLED_THRESHOLD ? "scrolled" : "default");
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown, { capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      if (locked) lenisRef.current?.start();
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Parallax: the image moves slower than the content.
  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(image, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: frame.closest(".top-section"),
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true" className="hero-bg-container absolute inset-0 -z-1">
      <div
        ref={frameRef}
        className="hero-frame absolute inset-0 transition-[inset] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:top-[16px] group-data-[variant=scrolled]/hero:inset-x-[16px] md:group-data-[variant=scrolled]/hero:top-[40px] md:group-data-[variant=scrolled]/hero:inset-x-[32px]"
      >
        <div className="hero-frame-clip absolute inset-0 overflow-hidden rounded-none transition-[border-radius] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:rounded-[12px]">
          {/* Mobile */}
          <Image
            src="/assets/home/bg-hero-transparent-mobile.webp"
            alt=""
            fill
            priority
            className="md:hidden"
          />
          {/* Desktop */}
          <div
            ref={imageRef}
            className="absolute -top-[15px] -bottom-[15%] inset-x-0 hidden md:block"
          >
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

        {/* Notches (page-colored cut-outs from the Figma shape), visible only in the framed variant. */}
        <svg
          viewBox="505 -1 206 51"
          className="hero-notch-top pointer-events-none absolute left-1/2 -top-px -translate-x-1/2 h-auto w-[119px] md:w-[169px] lg:w-[206px] opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100"
        >
          <path
            d="M505 -1H711V0H705.948C701.758 0 697.871 2.18554 695.695 5.76579L672.305 44.2342C670.129 47.8145 666.242 50 662.052 50H553.948C549.758 50 545.871 47.8145 543.695 44.2342L520.305 5.76578C518.129 2.18554 514.242 0 510.052 0H505Z"
            fill="#f8f9fa"
          />
        </svg>
        <svg
          viewBox="0 590 159 63"
          className="hero-notch-bottom-left pointer-events-none absolute left-0 -bottom-px h-auto w-[92px] md:w-[131px] lg:w-[159px] opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100"
        >
          <path
            d="M0 590C0 596.627 5.37258 602 12 602H108.307C112.072 602 115.619 603.768 117.887 606.774L148.399 647.226C150.667 650.232 154.214 652 157.98 652H159V653H0Z"
            fill="#f8f9fa"
          />
        </svg>
        <svg
          viewBox="0 590 159 63"
          className="hero-notch-bottom-right pointer-events-none absolute right-0 -bottom-px h-auto w-[92px] md:w-[131px] lg:w-[159px] -scale-x-100 opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100"
        >
          <path
            d="M0 590C0 596.627 5.37258 602 12 602H108.307C112.072 602 115.619 603.768 117.887 606.774L148.399 647.226C150.667 650.232 154.214 652 157.98 652H159V653H0Z"
            fill="#f8f9fa"
          />
        </svg>
      </div>
    </div>
  );
}
