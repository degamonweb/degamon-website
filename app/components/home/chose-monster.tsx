"use client";

import { useState } from "react";
import ChoseYourMonster, { SORT_OPTIONS } from "./chose-your-monster";
import RunningText from "./running-text";
import NoMonsterFound from "./no-monster-found";
import { MonsterWithDetails } from "@/app/types";
import { elements as Element } from "@/generated/prisma/client";
import dynamic from "next/dynamic";

const ChoseYourMonsterSwiper = dynamic(
  () => import("./chose-your-monster-swiper"),
  {
    loading: () => <div className="w-full h-[450px] bg-neutral-200 animate-pulse rounded-lg"></div>,
  }
);

interface ChoseMonsterProps {
  monsters: MonsterWithDetails[];
  elements: Element[];
}

export default function ChoseMonster({
  monsters,
  elements,
}: ChoseMonsterProps) {
  const [filterElements, setFilterElements] = useState<string[]>([]);
  const [filterStats, setFilterStats] = useState<string[]>([]);
  const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  const defaultSortBy = ["A sampai Z"];
  const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);

  const sortedDegamonData = [...monsters].sort((a, b) => {
    switch (sortBy[0]) {
      case SORT_OPTIONS[0]:
        return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
      case SORT_OPTIONS[1]:
        return b.name.toLowerCase() < a.name.toLowerCase() ? -1 : 1;
      case SORT_OPTIONS[2]:
        return parseInt(a.number) - parseInt(b.number);
      case SORT_OPTIONS[3]:
        return parseInt(b.number) - parseInt(a.number);
      default:
        return 0;
    }
  });

  const filteredDegamonData = sortedDegamonData.filter((degamon) => {
    const elementMatch =
      filterElements.length === 0 ||
      filterElements.some((filter) => {
        return (
          degamon.element.name.toLowerCase() === filter.toLowerCase() ||
          degamon.additionalElement?.name.toLowerCase() === filter.toLowerCase()
        );
      });

    const weaknessMatch =
      filterWeakness.length === 0 ||
      filterWeakness.some((filter) =>
        degamon.weaknesses.some(
          (weakness) => weakness.name.toLowerCase() === filter.toLowerCase()
        )
      );

    return elementMatch && weaknessMatch;
  });

  const choseYourMonsterProps = {
    elements,
    filterElements,
    filterStats,
    filterWeakness,
    defaultSortBy,
    sortBy,
    setFilterElements,
    setFilterStats,
    setFilterWeakness,
    setSortBy,
  };

  return (
    <>
      <RunningText
        bgColor="blue"
        pixel
        text="Yuk, Temukan Monster di DegaLog!"
      />

      <div className="content-section px-[16px] md:px-[clamp(24px,4.2vw,40px)]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[32px] md:gap-[40px]">
          <ChoseYourMonster {...choseYourMonsterProps} />
          {filteredDegamonData.length > 0 ? (
            <ChoseYourMonsterSwiper data={filteredDegamonData} />
          ) : (
            <NoMonsterFound />
          )}
        </div>
      </div>
    </>
  );
}
