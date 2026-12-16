"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MonsterWithDetails } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { sendSelectMonsterEvent } from "@/lib/ga";
import HomeMonsterCard from "./home-monster-card";
import HomePagination from "./home-pagination";

interface ChoseYourMonsterSwiperProps {
  data: MonsterWithDetails[];
}

/** Monster grid (4x2 on desktop) with pagination. */
export default function ChoseYourMonsterSwiper(
  props: ChoseYourMonsterSwiperProps,
) {
  const [columns, setColumns] = useState(4);
  const [page, setPage] = useState(0);
  const pageSize = columns === 1 ? 3 : 2 * columns;
  const visibleMonsters = props.data.filter(
    (monster) => !hiddenMonsterNames.includes(monster.name),
  );
  const totalPages = Math.max(1, Math.ceil(visibleMonsters.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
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

  const handleCardClick = (monster: MonsterWithDetails) => {
    sendSelectMonsterEvent({
      monster_number: monster.number,
      monster_name: monster.name,
      source: "home",
    });
  };

  return (
    <div className="w-full flex flex-col gap-[40px]">
      <div className="monster-cards grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[20px]">
        {pageData.map((monster) => (
          <HomeMonsterCard
            key={monster.slug}
            monster={monster}
            onSelect={handleCardClick}
          />
        ))}
      </div>
      <HomePagination
        page={currentPage}
        totalPages={totalPages}
        onChange={setPage}
      />
      <div className="md:hidden view-more-wrapper flex justify-center">
        <Link
          href="/degalog"
          className="view-more-btn px-[16px] py-[10px] rounded-[8px] bg-red-500 text-white font-sans-paragraph font-semibold text-sm leading-5 hover:bg-red-600 active:scale-95 transition-all duration-300">
          Lihat Selengkapnya
        </Link>
      </div>
    </div>
  );
}
