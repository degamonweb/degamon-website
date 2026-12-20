"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/lib/lenis";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { DegamonButton } from "../ui/degamon-button";

gsap.registerPlugin(ScrollTrigger);

// The gray side boxes bleed past the page edge (clipped by the wrapper) so they read as cut off.
const decorative =
  "hidden lg:block rounded-[16px] bg-gradient-to-b from-neutral-200/0 to-neutral-200";
const bleedLeft = "lg:-ml-[max(80px,calc((100vw-1536px)/2+80px))]";
const bleedRight = "lg:-mr-[max(80px,calc((100vw-1536px)/2+80px))]";
const card =
  "flex shrink-0 flex-col items-center justify-center gap-[20px] rounded-[16px] px-[12px] py-[20px] md:px-[12px] md:py-[20px] lg:p-[30px] lg:shrink shadow-[0_10px_15px_-3px_#0000001a,0_4px_6px_-2px_#0000000d]";

const SLIDE_QUERY = "(max-width: 1023px)";

/**
 * Mobile + tablet (<1024px): the card row is wider than the screen. The section
 * (together with the section above it) is pinned and the row slides left 1:1 with the vertical scroll (same pattern
 * as slabpixel.com), stopping when the last card meets the right edge, then the
 * pin is released. With reduced motion it is a native horizontal scroller.
 * lg+: static grid.
 */
function usePinnedSlide() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [native, setNative] = useState(false);

  // Keep ScrollTrigger in sync with Lenis smooth scrolling.
  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setNative(reduce.matches);
    const onReduce = () => setNative(reduce.matches);
    reduce.addEventListener("change", onReduce);

    const getMaxShift = () =>
      Math.max(0, track.scrollWidth + track.offsetLeft - wrap.clientWidth);

    const group = wrap.closest<HTMLElement>(".cta-pin-group");

    const mm = gsap.matchMedia();
    mm.add(
      { slide: `${SLIDE_QUERY} and (prefers-reduced-motion: no-preference)` },
      (ctx) => {
        if (!ctx.conditions?.slide) return;
        // Pin the section above together with the cards, so it is not left behind.
        const pin = group ?? wrap;
        gsap.to(track, {
          x: () => -getMaxShift(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "bottom bottom",
            end: () => `+=${getMaxShift()}`,
            pin,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      },
    );

    // Re-measure (debounced). Sections above load lazily and the pinned group can
    // grow/shrink by itself (pin-spacer has a fixed height, so body never resizes).
    let timer = 0;
    const refresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };

    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    // Observe the group's children: the pinned group itself has a fixed inline height.
    group?.childNodes.forEach((node) => {
      if (node instanceof HTMLElement) ro.observe(node);
    });
    document.fonts?.ready.then(refresh);

    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
      reduce.removeEventListener("change", onReduce);
      mm.revert();
    };
  }, []);

  return { wrapRef, trackRef, native };
}

export default function CTACards() {
  const { wrapRef, trackRef, native } = usePinnedSlide();
  return (
    <div className="cta-cards-section-bleed w-full overflow-x-clip">
      <div
        ref={wrapRef}
        className={`cta-cards-section-inner max-w-[1536px] mx-auto pl-[16px] md:pl-[32px] lg:px-0 py-[20px] ${
          native ? "max-lg:overflow-x-auto" : ""
        }`}>
        <div
          ref={trackRef}
          className="cta-cards-grid flex w-max gap-[20px] pr-[16px] will-change-transform lg:grid lg:w-auto lg:grid-cols-4 lg:pr-0 lg:will-change-auto">
          <div
            className={`${decorative} ${bleedLeft} lg:col-start-1 lg:row-start-1 lg:h-auto lg:min-h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedLeft} lg:col-start-1 lg:row-start-2`}
          />
          <div
            className={`${decorative} ${bleedRight} lg:col-start-4 lg:row-start-1 lg:h-auto lg:min-h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedRight} lg:col-start-4 lg:row-start-2`}
          />

          <div
            className={`${card} bg-black order-3 w-[305px] h-[216px] lg:order-none lg:w-auto lg:col-start-2 lg:row-start-1 lg:h-auto lg:min-h-[216px]`}
          >
            <p className="cta-card-text w-full text-center font-sans-paragraph text-[24px] leading-8 font-bold text-[#f8f9fa]">
              Ikuti Perkembangan Website Degamon
            </p>
            <DegamonButton asChild hierarchy="secondary-color" size="md">
              <Link
                href="https://whatsapp.com/channel/0029Vb6A7hFH5JLvy6mJ5a3w"
                target="_blank"
              >
                Gabung Saluran Whatsapp
                <ArrowUpRightIcon size={20} />
              </Link>
            </DegamonButton>
          </div>

          <div
            className={`${card} bg-blue-500 order-2 w-[305px] h-[216px] lg:order-none lg:w-auto lg:col-start-3 lg:row-start-1 lg:h-auto lg:min-h-[216px]`}
          >
            <p className="cta-card-text w-full text-center font-sans-paragraph text-[24px] leading-8 font-bold text-[#f8f9fa]">
              Desain Degamon unikmu, biarkan dunia membelinya!
            </p>
            <DegamonButton
              hierarchy="secondary-color"
              size="md"
              disabled
              trailingIcon={<ArrowUpRightIcon size={20} />}
            >
              Mulai Berkreasi
            </DegamonButton>
          </div>

          <div
            className={`${card} bg-red-500 order-1 w-[630px] self-stretch lg:order-none lg:w-auto lg:col-span-2 lg:col-start-2 lg:row-start-2`}
          >
            <div className="cta-card-text-wrapper flex w-full flex-col items-center gap-[6px]">
              <p className="cta-card-text w-full text-center font-sans-paragraph text-[30px] leading-[38px] font-bold text-[#f8f9fa]">
                Buat dan Kumpulkan Monster Favoritmu
              </p>
              <p className="cta-card-subtext w-full text-center font-sans-paragraph text-sm leading-5 font-semibold text-[#f8f9fa]/80">
                Degamon menyatukan seni dan kreator dalam satu platform
              </p>
            </div>
            <DegamonButton
              hierarchy="secondary-color"
              size="md"
              disabled
              trailingIcon={<ArrowUpRightIcon size={20} />}
            >
              Mulai Kumpulkan
            </DegamonButton>
          </div>
        </div>
      </div>
    </div>
  );
}
