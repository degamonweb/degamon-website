"use client";

import { Suspense, useEffect, useState } from "react";
import { SORT_OPTIONS } from "./search";
import Title from "./title";
// import { degamonData } from "@/lib/degamonData";
import { MonsterWithDetails } from "@/app/types";
import NoMonsterFound from "../home/no-monster-found";
import { elements as Element } from "@/generated/prisma/client";
import LoadingSpinner from "../loading-spinner";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { sendSearchMonsterEvent } from "@/lib/ga";
import Breadcrumb from "./breadcrumb";
import dynamic from "next/dynamic";

const Cards = dynamic(() => import("./cards"));
const Search = dynamic(() => import("./search"));

export default function DegalogMain({
  monsters,
  elements,
}: {
  monsters: MonsterWithDetails[];
  elements: Element[];
}) {
  const [filterElements, setFilterElements] = useState<string[]>([]);
  const [filterStats, setFilterStats] = useState<string[]>([]);
  const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  const defaultSortBy = ["A sampai Z"];
  const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 4;

  const withoutHiddenMonsters = monsters.filter((monster) => {
    return !hiddenMonsterNames.includes(monster.name);
  });

  const sortedDegamonData = withoutHiddenMonsters.toSorted(
    (a: MonsterWithDetails, b: MonsterWithDetails) => {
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
    },
  );

  const filteredDegamonData = sortedDegamonData.filter((degamon) => {
    const searchMatch = new RegExp(searchTerm, "i").test(degamon.name);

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
          (weakness) => weakness.name.toLowerCase() === filter.toLowerCase(),
        ),
      );

    // const statsMatch = filterStats.length === 0 || ...;

    return searchMatch && elementMatch && weaknessMatch;
  });

  useEffect(() => {
    if (searchTerm.length > 0) {
      sendSearchMonsterEvent({
        keyword: searchTerm,
        keyword_length: searchTerm.length,
        has_result: filteredDegamonData.length > 0,
      });
    }
  }, [searchTerm]);

  const searchProps = {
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
    setSearchTerm,
  };

  return (
    <main className="degalog-main-container mt-[40px] md:mt-[40px]">
      <Breadcrumb />
      <Title />
      <Search {...searchProps} />
      <Suspense key={searchTerm + currentPage} fallback={<LoadingSpinner />}>
        {filteredDegamonData.length > 0 ? (
          <Cards
            query={searchTerm}
            currentPage={currentPage}
            data={filteredDegamonData}
          />
        ) : (
          <NoMonsterFound />
        )}
      </Suspense>
      {/* <Pagination currentPage={currentPage} totalPages={totalPages} /> */}
    </main>
  );
}
