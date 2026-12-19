"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { DegamonButton } from "../ui/degamon-button";

// The gray side boxes bleed past the page edge (clipped by the wrapper) so they read as cut off.
const decorative =
  "hidden md:block rounded-[16px] bg-gradient-to-b from-neutral-200/0 to-neutral-200";
const bleedLeft = "md:-ml-[max(80px,calc((100vw-1536px)/2+80px))]";
const bleedRight = "md:-mr-[max(80px,calc((100vw-1536px)/2+80px))]";
const card =
  "flex shrink-0 flex-col items-center justify-center gap-[20px] rounded-[16px] px-[12px] py-[20px] md:px-[12px] md:py-[20px] lg:p-[30px] md:shrink shadow-[0_10px_15px_-3px_#0000001a,0_4px_6px_-2px_#0000000d]";

const MOBILE_QUERY = "(max-width: 767px)";

/**
 * Mobile: the card row is wider than the screen and slides sideways as the page
 * is scrolled (Figma: "Horizontal Content Scroll Triggered"). With reduced
 * motion it falls back to a native horizontal scroller. md+: static grid.
 */
function useScrollLinkedRow() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [native, setNative] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setNative(reduce.matches);

    let frame = 0;
    const apply = () => {
      frame = 0;
      if (!mobile.matches || reduce.matches) {
        track.style.transform = "";
        return;
      }
      const maxShift = Math.max(
        0,
        track.scrollWidth + track.offsetLeft - wrap.clientWidth,
      );
      const vh = window.innerHeight;
      const top = wrap.getBoundingClientRect().top;
      // 0 once the row's top reaches 65% of the screen height, 1 when it is near
      // the top of the screen (10%), so the slide only ends with the cards up high.
      const start = vh * 0.65;
      const end = vh * 0.1;
      const p = Math.min(1, Math.max(0, (start - top) / (start - end)));
      track.style.transform = `translate3d(${-p * maxShift}px,0,0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onReduce = () => {
      setNative(reduce.matches);
      schedule();
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", onReduce);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return { wrapRef, trackRef, native };
}

export default function CTACards() {
  const { wrapRef, trackRef, native } = useScrollLinkedRow();
  return (
    <div className="cta-cards-section-bleed w-full overflow-x-clip">
      <div
        ref={wrapRef}
        className={`cta-cards-section-inner max-w-[1536px] mx-auto pl-[16px] md:px-0 py-[20px] ${
          native ? "max-md:overflow-x-auto" : ""
        }`}>
        <div
          ref={trackRef}
          className="cta-cards-grid flex w-max gap-[20px] pr-[16px] will-change-transform md:grid md:w-auto md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)] lg:grid-cols-4 md:pr-0 md:will-change-auto">
          <div
            className={`${decorative} ${bleedLeft} md:col-start-1 md:row-start-1 md:h-auto md:min-h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedLeft} md:col-start-1 md:row-start-2`}
          />
          <div
            className={`${decorative} ${bleedRight} md:col-start-4 md:row-start-1 md:h-auto md:min-h-[216px]`}
          />
          <div
            className={`${decorative} ${bleedRight} md:col-start-4 md:row-start-2`}
          />

          <div
            className={`${card} bg-black order-3 w-[305px] h-[216px] md:order-none md:w-auto md:col-start-2 md:row-start-1 md:h-auto md:min-h-[216px]`}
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
            className={`${card} bg-blue-500 order-2 w-[305px] h-[216px] md:order-none md:w-auto md:col-start-3 md:row-start-1 md:h-auto md:min-h-[216px]`}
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
            className={`${card} bg-red-500 order-1 w-[630px] self-stretch md:order-none md:w-auto md:col-span-2 md:col-start-2 md:row-start-2`}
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
