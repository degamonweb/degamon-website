"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { MonsterWithDetails } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { sendSelectMonsterEvent } from "@/lib/ga";
import HomeMonsterCard from "./home-monster-card";
import HomePagination from "./home-pagination";

interface ChoseYourMonsterSwiperProps {
  data: MonsterWithDetails[];
}

const SLIDER_COLUMNS = 4;
const SLIDER_STEP = 2;

/**
 * Monster grid (4x2 on desktop) with pagination. Desktop is a column-wise
 * slider (cards fill each 2-row column top to bottom) that moves 2 columns per
 * step; tablet/mobile page through whole grids with a fade/slide.
 */
export default function ChoseYourMonsterSwiper(
  props: ChoseYourMonsterSwiperProps,
) {
  const [columns, setColumns] = useState(4);
  const [page, setPage] = useState(0);
  const pageSize = columns === 1 ? 3 : 2 * columns;
  const visibleMonsters = props.data.filter(
    (monster) => !hiddenMonsterNames.includes(monster.name),
  );
  const slider = columns === SLIDER_COLUMNS;
  // Desktop slider: first visible column of each step (last step is clamped so
  // the final screen always shows a full set of columns).
  const totalColumns = Math.ceil(visibleMonsters.length / 2);
  const maxStart = Math.max(0, totalColumns - SLIDER_COLUMNS);
  const starts: number[] = [];
  for (let c = 0; c < maxStart; c += SLIDER_STEP) starts.push(c);
  starts.push(maxStart);
  const totalPages = slider
    ? starts.length
    : Math.max(1, Math.ceil(visibleMonsters.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const gridRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  /** Direction (1 = next, -1 = prev) of a page change that still has to animate in. */
  const enterDir = useRef<1 | -1 | 0>(0);
  const pageData = visibleMonsters.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize,
  );

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setColumns(w < 768 ? 1 : w < 1024 ? 3 : 4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // New page is in the DOM: slide/fade it in from the direction of travel.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const dir = enterDir.current;
    if (!grid || !dir) return;
    enterDir.current = 0;
    tweenRef.current?.kill();
    tweenRef.current = gsap.fromTo(
      grid,
      { opacity: 0, x: 40 * dir },
      {
        opacity: 1,
        x: 0,
        duration: 0.35,
        ease: "power2.out",
        clearProps: "transform,opacity",
        onComplete: () => {
          grid.style.minHeight = "";
        },
      },
    );
  }, [currentPage]);

  useEffect(() => () => void tweenRef.current?.kill(), []);

  // Fade the current page out toward the travel direction, then swap pages.
  const changePage = (next: number) => {
    const grid = gridRef.current;
    const target = Math.min(Math.max(next, 0), totalPages - 1);
    if (target === currentPage) return;
    if (slider) {
      setPage(target); // CSS transition on the track does the motion
      return;
    }
    if (!grid) return;
    const dir = target > currentPage ? 1 : -1;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPage(target);
      return;
    }
    tweenRef.current?.kill();
    // Hold the height so the pagination below doesn't jump on shorter pages.
    grid.style.minHeight = `${grid.offsetHeight}px`;
    tweenRef.current = gsap.to(grid, {
      opacity: 0,
      x: -40 * dir,
      duration: 0.2,
      ease: "power1.in",
      onComplete: () => {
        enterDir.current = dir;
        setPage(target);
      },
    });
  };

  const handleCardClick = (monster: MonsterWithDetails) => {
    sendSelectMonsterEvent({
      monster_number: monster.number,
      monster_name: monster.name,
      source: "home",
    });
  };

  const firstColumn = slider ? starts[currentPage] : 0;

  return (
    <div className="w-full flex flex-col gap-[40px]">
      {slider ? (
        // Padding gives room for card shadows / hover lift inside the clip.
        <div className="monster-cards-viewport -mx-[8px] -my-[8px] overflow-hidden p-[8px]">
          <div
            className="monster-cards grid grid-flow-col grid-rows-2 auto-cols-[calc((100%-60px)/4)] gap-[20px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(calc(${firstColumn} * -1 * ((100% - 60px) / 4 + 20px)))`,
            }}
          >
            {visibleMonsters.map((monster, i) => {
              const col = Math.floor(i / 2);
              const shown =
                col >= firstColumn && col < firstColumn + SLIDER_COLUMNS;
              return (
                <div key={monster.slug} inert={!shown} className="min-w-0">
                  <HomeMonsterCard
                    monster={monster}
                    onSelect={handleCardClick}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="monster-cards grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[20px] will-change-[transform,opacity]"
        >
          {pageData.map((monster) => (
            <HomeMonsterCard
              key={monster.slug}
              monster={monster}
              onSelect={handleCardClick}
            />
          ))}
        </div>
      )}
      <HomePagination
        page={currentPage}
        totalPages={totalPages}
        onChange={changePage}
      />
      <div className="md:hidden view-more-wrapper flex justify-center">
        <Link
          href="/degalog"
          className="view-more-btn px-[16px] py-[10px] rounded-[8px] bg-red-500 text-white font-sans-paragraph font-semibold text-sm leading-5 hover:bg-red-600 active:scale-95 transition-all duration-300"
        >
          Lihat Selengkapnya
        </Link>
      </div>
    </div>
  );
}
