"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { useLenis } from "@/lib/lenis";
import type Lenis from "lenis";

const HERO_DESKTOP = "/assets/home/bg-hero-dither.webp";
// Potongan potret: di HP hanya bagian tengah gambar lebar yang terlihat.
const HERO_MOBILE = "/assets/home/bg-hero-dither-mobile.webp";
const DESKTOP_MEDIA = "(min-width: 768px)";

/** Scroll distance (px) after which the hero switches to the framed variant. */
const SCROLLED_THRESHOLD = 8;

/** Matches the frame's CSS transition (duration-500) plus a small buffer (ms). */
const TRANSITION_LOCK_MS = 560;

/** Content fade-in after the layout switch (same as the 500ms frame transition). */
const REFLOW_IN_MS = 500;

/**
 * Notch geometry per size, taken from the Figma shape ("shapeBg") of each
 * heroSection variant. `width` is the on-screen px width (the viewBox is cropped
 * to the notch, so nothing is scaled); the extra 1px row overlaps the frame edge.
 */
const NOTCH_SETS = [
  {
    id: "sm",
    visible: "md:hidden",
    top: {
      viewBox: "128.838 -1 130.324 52.0508",
      width: 130.324,
      d: "M128.838 -1H259.162V0C254.144 0 249.656 3.12188 247.911 7.82626L234.779 43.2245C233.034 47.9289 228.546 51.0508 223.529 51.0508H164.471C159.454 51.0508 154.966 47.9289 153.221 43.2245L140.089 7.82626C138.344 3.12188 133.856 0 128.838 0Z",
    },
    corner: {
      viewBox: "0 895.242 74.4857 56.758",
      width: 74.4857,
      d: "M0 895.242C0 901.87 5.37258 907.242 12 907.242H38.1949C42.7884 907.242 46.9789 909.864 48.9872 913.996L63.6934 944.247C65.7018 948.378 69.8922 951 74.4857 951V952H0Z",
    },
  },
  {
    id: "md",
    visible: "hidden md:block lg:hidden",
    top: {
      viewBox: "401.183 -1 157.634 41.2607",
      width: 157.634,
      d: "M401.183 -1H558.817V0C554.59 0 550.674 2.22436 548.509 5.85554L531.491 34.4052C529.326 38.0364 525.41 40.2607 521.183 40.2607H438.817C434.59 40.2607 430.674 38.0364 428.509 34.4052L411.491 5.85553C409.326 2.22435 405.41 0 401.183 0Z",
    },
    corner: {
      viewBox: "0 472.739 126.051 53.261",
      width: 126.051,
      d: "M0 472.739C0 479.367 5.37258 484.739 12 484.739H84.175C87.9806 484.739 91.5605 486.544 93.8233 489.604L116.402 520.135C118.665 523.195 122.245 525 126.051 525V526H0Z",
    },
  },
  {
    id: "lg",
    visible: "hidden lg:block",
    top: {
      viewBox: "505 -1 206 51",
      width: 206,
      d: "M505 -1H711V0H705.948C701.758 0 697.871 2.18554 695.695 5.76579L672.305 44.2342C670.129 47.8145 666.242 50 662.052 50H553.948C549.758 50 545.871 47.8145 543.695 44.2342L520.305 5.76578C518.129 2.18554 514.242 0 510.052 0H505Z",
    },
    corner: {
      viewBox: "0 590 159 63",
      width: 159,
      d: "M0 590C0 596.627 5.37258 602 12 602H108.307C112.072 602 115.619 603.768 117.887 606.774L148.399 647.226C150.667 650.232 154.214 652 157.98 652H159V653H0Z",
    },
  },
] as const;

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
  // Gambar LCP: React menaruh preload-nya di awal <head>.
  preload(HERO_MOBILE, {
    as: "image",
    fetchPriority: "high",
    media: `not all and ${DESKTOP_MEDIA}`,
  });
  preload(HERO_DESKTOP, {
    as: "image",
    fetchPriority: "high",
    media: DESKTOP_MEDIA,
  });

  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const lenis = useLenis();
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

    // `data-layout` drives the hero content's padding/gap. It normally follows
    // the variant, but during a transition it is switched mid-way, while the
    // content is faded out (see softenReflow).
    const setLayout = (next: "default" | "scrolled") => {
      if (root.dataset.layout !== next) root.dataset.layout = next;
    };
    const setVariant = (next: "default" | "scrolled") => {
      if (root.dataset.variant !== next) root.dataset.variant = next;
      if (!locked) setLayout(next);
    };

    // Padding/gap of the hero content change instantly (animating them would
    // re-layout the whole page every frame). Hide the jump with a fade-in, which
    // only animates opacity/transform and so stays on the compositor.
    const softenReflow = (next: "default" | "scrolled") => {
      setLayout(next);
      if (!window.matchMedia("(max-width: 1023px)").matches) return;
      root.querySelector<HTMLElement>(".content-section")?.animate(
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: REFLOW_IN_MS, easing: "ease-out" },
      );
    };

    // Mobile only: the hero is taller in the framed variant (more gap, text
    // wraps differently). Size the image for that taller state once and scale it
    // down in the default variant, so switching variant never re-fits the image
    // (which would make it jump). Measured with a synchronous layout toggle.
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const fitImage = () => {
      if (locked) return;
      const style = root.style;
      const vars = ["--hero-img-top", "--hero-img-bottom", "--hero-img-h", "--hero-s0"];
      const content = root.querySelector<HTMLElement>(".home-section");
      if (!content || !mobileQuery.matches) {
        vars.forEach((v) => style.removeProperty(v));
        return;
      }
      const prev = root.dataset.layout ?? "default";
      root.dataset.layout = "default";
      const h0 = content.offsetHeight;
      root.dataset.layout = "scrolled";
      const h1 = Math.max(h0, content.offsetHeight);
      root.dataset.layout = prev;
      style.setProperty("--hero-img-top", `${-0.15 * h1}px`);
      style.setProperty("--hero-img-bottom", "auto");
      style.setProperty("--hero-img-h", `${1.15 * h1}px`);
      style.setProperty("--hero-s0", String(h0 / h1));
    };
    let fitTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(fitTimer);
      fitTimer = setTimeout(fitImage, 150);
    };

    const lock = (next: "default" | "scrolled") => {
      if (reduceMotion.matches) {
        setVariant(next);
        return;
      }
      locked = true;
      setVariant(next);
      softenReflow(next);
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
    // Going back to variant 1 requires actually moving *up* into the top zone:
    // a downward scroll that starts with fractional frames (0.3px, 0.7px, ...)
    // from smooth scrolling must not be mistaken for "reached the top".
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const movingUp = y < lastY;
      lastY = y;
      if (locked) return;
      if (y > SCROLLED_THRESHOLD) setVariant("scrolled");
      else if (movingUp && atTop() && !isDefault()) lock("default");
    };

    setVariant(window.scrollY > SCROLLED_THRESHOLD ? "scrolled" : "default");
    fitImage();
    document.fonts?.ready.then(fitImage);
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown, { capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      clearTimeout(fitTimer);
      window.removeEventListener("resize", onResize);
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

    // Plain scroll listener instead of GSAP/ScrollTrigger: keeps the GSAP
    // bundle out of the critical path. Same effect as the old scrubbed tween
    // (yPercent 0 -> 12 from "top top" to "bottom top" of the hero).
    const hero = frame.closest<HTMLElement>(".top-section");
    if (!hero) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduceMotion.matches) {
        image.style.transform = "";
        return;
      }
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));
      image.style.transform = `translate3d(0, ${(progress * 12).toFixed(3)}%, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      image.style.transform = "";
    };
  }, []);

  return (
    <div aria-hidden="true" className="hero-bg-container absolute inset-0 -z-1">
      <div
        ref={frameRef}
        className="hero-frame absolute inset-0"
      >
        {/* The frame never changes size: only the clip animates (no layout, no image rescale). */}
        <div className="hero-frame-clip absolute inset-0 overflow-hidden bg-[#0a1a0f] [clip-path:inset(0px_0px_0px_0px_round_0px)] transition-[clip-path] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:[clip-path:inset(16px_16px_0px_16px_round_12px)] md:group-data-[variant=scrolled]/hero:[clip-path:inset(40px_32px_0px_32px_round_12px)]">
          {/* Same artwork on every size (Figma: sm is a centered crop of it). */}
          <div
            ref={imageRef}
            className="absolute inset-x-0 will-change-transform max-md:-inset-x-1/2 max-md:top-[var(--hero-img-top,-15%)] max-md:bottom-[var(--hero-img-bottom,0px)] max-md:h-[var(--hero-img-h,auto)] md:-top-[15px] md:-bottom-[15%]"
          >
            {/* Mobile: fitted to the taller (framed) hero, scaled down from the top while in the default variant. */}
            <div className="absolute inset-0 origin-[50%_13.0435%] max-md:scale-[var(--hero-s0,1)] max-md:group-data-[variant=scrolled]/hero:scale-100 max-md:transition-transform max-md:duration-500 max-md:ease-out motion-reduce:transition-none">
              {/* Bukan next/image: tekstur dithering sudah dibakar di file (1 piksel =
                  1 titik), resize/kompres ulang akan merusak pola Bayer-nya.
                  File disimpan 2x (nearest) agar Chrome menghitung gambar pada ukuran
                  penuh sebagai elemen LCP; titiknya tetap sama di layar. */}
              <picture>
                <source media={DESKTOP_MEDIA} srcSet={HERO_DESKTOP} />
                <img
                  src={HERO_MOBILE}
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-center [image-rendering:pixelated]"
                />
              </picture>
            </div>
          </div>
          <div className="absolute inset-0 bg-[#0000004d]" />
          {/* Inner shadow: one fixed layer per variant, cross-faded with opacity. */}
          <div className="absolute inset-0 shadow-[inset_0_0_32px_#00000066] transition-opacity duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-0" />
          <div className="absolute bottom-0 inset-x-[16px] top-[16px] md:top-[40px] md:inset-x-[32px] rounded-[12px] shadow-[inset_0_0_32px_#00000066] opacity-0 transition-opacity duration-500 motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100" />
        </div>

        {/* Notches (page-colored cut-outs from the Figma shape), visible only in the framed variant.
            One set per size: sm (<768), md (768-1023), lg (>=1024). */}
        <div className="absolute bottom-0 top-[16px] inset-x-[16px] md:top-[40px] md:inset-x-[32px] pointer-events-none">
        {NOTCH_SETS.map((set) => (
          <div key={set.id} className={set.visible}>
            <svg
              viewBox={set.top.viewBox}
              style={{ width: set.top.width }}
              className="hero-notch-top pointer-events-none overflow-visible absolute left-1/2 -top-px -translate-x-1/2 -translate-y-[16px] md:-translate-y-[40px] h-auto opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-y-0"
            >
              <path d={set.top.d} fill="#f8f9fa" stroke="#f8f9fa" strokeWidth={1} />
            </svg>
            <svg
              viewBox={set.corner.viewBox}
              style={{ width: set.corner.width }}
              className="hero-notch-bottom-left pointer-events-none overflow-visible absolute left-0 -bottom-px h-auto -translate-x-[16px] md:-translate-x-[32px] opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-x-0"
            >
              <path d={set.corner.d} fill="#f8f9fa" stroke="#f8f9fa" strokeWidth={1} />
            </svg>
            <svg
              viewBox={set.corner.viewBox}
              style={{ width: set.corner.width }}
              className="hero-notch-bottom-right pointer-events-none overflow-visible absolute right-0 -bottom-px h-auto -scale-x-100 translate-x-[16px] md:translate-x-[32px] opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none group-data-[variant=scrolled]/hero:opacity-100 group-data-[variant=scrolled]/hero:translate-x-0"
            >
              <path d={set.corner.d} fill="#f8f9fa" stroke="#f8f9fa" strokeWidth={1} />
            </svg>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}
