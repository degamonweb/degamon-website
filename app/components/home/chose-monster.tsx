"use client";

// chose-monster.tsx
import { useState } from "react";
import ChoseYourMonster, { SORT_OPTIONS } from "./chose-your-monster";
import ChoseYourMonsterSwiper from "./chose-your-monster-swiper";
import RunningText from "./running-text";
import NoMonsterFound from "./no-monster-found";
import { MonsterWithDetails } from "@/app/types";
import { elements as Element } from "@/generated/prisma/client";

// Define a type for the monster data fetched from Prisma, including all relations.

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

  // Use the monsters prop from the database instead of static data
  const sortedDegamonData = [...monsters].sort((a, b) => {
    // if (sortBy.includes("A sampai Z")) {
    //   return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
    // }
    // return b.name.toLowerCase() < a.name.toLowerCase() ? -1 : 1;

    // TODO: Ubah menjadi lebih otomatis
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
    // Updated filtering logic for the new data structure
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

    // const statsMatch = filterStats.length === 0 || ...;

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

  // console.log("Filtered Degamon Data:", filteredDegamonData);

  return (
    <>
      <section
        id="choose-monster"
        className="choose-monster-section pt-[50px] flex flex-col gap-[50px]">
        {/* Teks berjalan */}
        <RunningText bgColor="red" text="Berburu Monster, Mulai Sekarang!" />

        {/* Konten Utama */}
        <div className="content-section px-[20px] md:px-[40px]">
          <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[32px] md:gap-[40px]">
            <ChoseYourMonster {...choseYourMonsterProps} />
            {filteredDegamonData.length > 0 ? (
              <ChoseYourMonsterSwiper data={filteredDegamonData} />
            ) : (
              <NoMonsterFound />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
