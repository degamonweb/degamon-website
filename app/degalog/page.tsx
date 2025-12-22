"use client";

import { Suspense, useState } from "react";
import Cards from "../components/degalog/cards";
import Pagination from "../components/degalog/pagination";
import Search from "../components/degalog/search";
import Title from "../components/degalog/title";
import LoadingDemo from "../components/loading-demo";

export default function Degalog(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 4;

  return (
    <div className="degalog-main-container mt-[40px] md:mt-[40px]">
      <Title />
      <Search onSearch={setSearchTerm} />
      <Suspense key={searchTerm + currentPage} fallback={<LoadingDemo />}>
        <Cards query={searchTerm} currentPage={currentPage} />
      </Suspense>
      {/* <Pagination currentPage={currentPage} totalPages={totalPages} /> */}
    </div>
  );
}
