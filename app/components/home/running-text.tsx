"use client";

import { useEffect, useRef } from "react";
import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";

/** Horizontal shift (px) per px of page scroll. */
const SCROLL_SPEED = 0.25;

export default function RunningText({
  bgColor,
  text,
  textRepeatCount = 10,
  pixel = false,
}: {
  bgColor: "red" | "blue";
  text: string;
  textRepeatCount?: number;
  /** Jersey 10 uppercase style from the redesign. */
  pixel?: boolean;
}) {
  const bgClassName = bgColor === "red" ? "bg-red-500" : "bg-blue-500";
  const trackRef = useRef<HTMLDivElement>(null);

  // Scroll-linked marquee: scrolling down moves the text right, scrolling up
  // moves it left. The items are identical, so wrapping by one item's width
  // makes the loop seamless in both directions.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let period = 0;
    let frame = 0;
    const measure = () => {
      const [a, b] = [track.children[0], track.children[1]] as HTMLElement[];
      period = a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const apply = () => {
      frame = 0;
      if (!period || reduceMotion.matches) return;
      const offset = (window.scrollY * SCROLL_SPEED) % period;
      track.style.transform = `translate3d(${offset - period}px,0,0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    apply();
    document.fonts?.ready.then(onResize);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <div
      className={`running-text-section ${bgClassName} text-white overflow-hidden whitespace-nowrap relative py-[20px]`}>
      <div
        ref={trackRef}
        className="w-fit flex items-center gap-[30px] will-change-transform"
        style={{ transform: "translate3d(-100px,0,0)" }}>
        {Array(textRepeatCount)
          .fill(null)
          .map((_, i) => (
            <div key={i} className="flex items-center gap-[30px]">
              <StarFourIcon
                weight="fill"
                className="w-[26px] lg:w-[32px] h-[26px] lg:h-[32px]"
              />
              <span
                className={
                  pixel
                    ? "font-pixel-headline text-[30px] leading-[38px] uppercase"
                    : "font-sans-paragraph text-[20px] leading-7 font-semibold"
                }>
                {text}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
