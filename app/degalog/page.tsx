"use client";

import { Suspense, useState } from "react";
import Cards from "../components/degalog/cards";
import Pagination from "../components/degalog/pagination";
import Search from "../components/degalog/search";
import Title from "../components/degalog/title";
import LoadingDemo from "../components/loading-demo";
import { degamonData } from "@/lib/degamonData";
import { Degamon } from "../types";
import NoMonsterFound from "../components/home/no-monster-found";

export default function Degalog(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const [filterElements, setFilterElements] = useState<string[]>([]);
  const [filterStats, setFilterStats] = useState<string[]>([]);
  const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  const defaultSortBy = ["A sampai Z"];
  const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 4;

  const sortedDegamonData = degamonData.sort((a: Degamon, b: Degamon) => {
    if (sortBy.includes("A sampai Z")) {
      return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1;
    }
    return b.name.toLowerCase() < a.name.toLowerCase() ? -1 : 1;
  });

  const filteredDegamonData = sortedDegamonData.filter((degamon) => {
    const searchMatch = new RegExp(searchTerm, "i").test(degamon.name);

    const elementMatch =
      filterElements.length === 0 ||
      filterElements.some((filter) => {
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

    return searchMatch && elementMatch && weaknessMatch;
  });

  const searchProps = {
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
    <div className="degalog-main-container mt-[40px] md:mt-[40px]">
      <Title />
      <Search {...searchProps} />
      <Suspense key={searchTerm + currentPage} fallback={<LoadingDemo />}>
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
    </div>
  );
}
