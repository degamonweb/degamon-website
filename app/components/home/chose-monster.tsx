"use client";

// chose-monster.tsx
import { useState } from "react";
import ChoseYourMonster from "./chose-your-monster";
import ChoseYourMonsterSwiper from "./chose-your-monster-swiper";
import RunningText from "./running-text";
import { degamonData } from "@/lib/degamonData";
import { Degamon } from "@/app/types";

export default function ChoseMonster() {
  const [filterElements, setFilterElements] = useState<string[]>([]);
  const [filterStats, setFilterStats] = useState<string[]>([]);
  const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  const defaultSortBy = ["A sampai Z"];
  const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);

  const sortedDegamonData = degamonData.sort((a: Degamon, b: Degamon) => {
    if (sortBy.includes("A sampai Z")) {
      return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
    }
    return b.name.toLowerCase() < a.name.toLowerCase() ? -1 : 1;
  });

  const filteredDegamonData = sortedDegamonData.filter((degamon) => {
    const elementMatch =
      filterElements.length === 0 ||
      filterElements.some((filter) => {
        console.log("filter", filter);
        console.log("degamon.mainElement", degamon.mainElement);
        console.log("degamon.additionalElement", degamon.additionalElement);
        // BUG: Perbedaan bahasa membuat filter tidak berfungsi dengan benar
        return (
          degamon.mainElement.toLowerCase() === filter.toLowerCase() ||
          degamon.additionalElement?.toLowerCase() === filter.toLowerCase()
        );
      });

    const weaknessMatch =
      filterWeakness.length === 0 ||
      filterWeakness.some((filter) =>
        degamon.weaknessElement.some(
          (weakness) => weakness.toLowerCase() === filter.toLowerCase()
        )
      );

    // const statsMatch = filterStats.length === 0 || ...;

    return elementMatch && weaknessMatch;
  });

  const choseYourMonsterProps = {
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
            <ChoseYourMonsterSwiper data={filteredDegamonData} />
          </div>
        </div>
      </section>
    </>
  );
}
