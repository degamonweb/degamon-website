"use client";

import {
  CaretDownIcon,
  ChartDonutIcon,
  DiamondsFourIcon,
  FunnelSimpleIcon,
  HeartBreakIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";
import { useDebouncedCallback } from "use-debounce";
import FilterDropdown from "./filter-dropdown";
import { useState } from "react";

// --- DATA STATIS ---
const ELEMENTS = ["Api", "Air", "Tumbuhan", "Tanah", "Kegelapan", "Listrik"];
const STATS = [
  "HP",
  "Serangan",
  "Serangan Spesial",
  "Bertahan",
  "Bertahan Spesial",
  "Kecepatan",
];
const WEAKNESSES = ["Api", "Air", "Tumbuhan", "Tanah", "Kegelapan", "Listrik"];
const SORT_OPTIONS = ["A sampai Z", "Z sampai A"];

export default function Search({
  onSearch,
}: {
  onSearch: (searchTerm: string) => void;
}) {
  // State untuk menyimpan pilihan user
  const [filterElements, setFilterElements] = useState<string[]>([]);
  const [filterStats, setFilterStats] = useState<string[]>([]);
  const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  const defaultSortBy = ["A sampai Z"];
  const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);

  const handleSearch = useDebouncedCallback((searchTerm: string) => {
    onSearch(searchTerm);
  }, 400);

  return (
    <div className="search-filter-container flex flex-col gap-[10px] md:gap-[20px] mb-[40px]">
      {/* Kolom searchbar */}
      <div className="searchbar-container flex gap-[10px]">
        <div className="searchbar flex items-center w-full p-[14px] md:p-[20px] gap-[12px] md:gap-[16px] border border-red-500 rounded-[8px]">
          <MagnifyingGlassIcon className="shrink-0 w-[24px] md:w-[32px] h-[24px] md:h-[32px] text-red-500" />
          <input
            type="text"
            placeholder="Temukan Monster Favoritmu..."
            className="w-full text-red-500 outline-0 font-sans-paragraph font-medium text-sm md:text-lg leading-5 md:leading-7"
            onChange={(e) => handleSearch(e.target.value)}
          />
          {/* Kolom Tombol Filter Desktop */}
          <div className="hidden lg:flex justify-between gap-[10px] md:gap-[16px] flex-wrap sm:flex-nowrap">
            <div className="grid grid-cols-[auto_1px_auto_1px_auto] md:grid-cols-[auto_1px_auto_1px_auto_1px] w-full gap-[10px] lg:gap-[16px]">
              {/* Dropdown 1: Elemen */}
              <FilterDropdown
                label="Elemen"
                options={ELEMENTS}
                icon={
                  <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={filterElements}
                onChange={setFilterElements}
              />

              <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>

              {/* Dropdown 2: Statistik */}
              <FilterDropdown
                label="Statistik"
                options={STATS}
                icon={
                  <ChartDonutIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={filterStats}
                onChange={setFilterStats}
              />

              <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>

              {/* Dropdown 3: Kelemahan */}
              <FilterDropdown
                label="Kelemahan"
                options={WEAKNESSES}
                icon={
                  <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={filterWeakness}
                onChange={setFilterWeakness}
              />

              <div className="verical-bar-container hidden md:flex md:items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>
            </div>
            <div className="hidden md:flex">
              <FilterDropdown
                label="Urutkan Berdasarkan"
                options={SORT_OPTIONS}
                align="right"
                isSort={true}
                icon={
                  <FunnelSimpleIcon className="shrink-0 w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={sortBy}
                defaultSelected={defaultSortBy}
                onChange={setSortBy}
              />
            </div>
          </div>
        </div>
        {/* Tombol filter mobile */}
        <FilterDropdown
          label="Urutkan Berdasarkan"
          options={SORT_OPTIONS}
          align="right"
          isSort={true}
          icon={
            <FunnelSimpleIcon className="shrink-0 w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
          }
          selected={sortBy}
          defaultSelected={defaultSortBy}
          onChange={setSortBy}
          className="relative flex md:hidden"
        />
      </div>
      {/* Kolom Tombol Filter Mobile dan Tablet */}
      <div className="flex lg:hidden justify-between gap-[10px] md:gap-[16px] flex-wrap sm:flex-nowrap">
        <div className="grid grid-cols-[auto_1px_auto_1px_auto] md:grid-cols-[auto_1px_auto_1px_auto_1px] w-full gap-[10px] lg:gap-[16px]">
          {/* Dropdown 1: Elemen */}
          <FilterDropdown
            label="Elemen"
            options={ELEMENTS}
            icon={
              <DiamondsFourIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={filterElements}
            onChange={setFilterElements}
          />

          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>

          {/* Dropdown 2: Statistik */}
          <FilterDropdown
            label="Statistik"
            options={STATS}
            icon={
              <ChartDonutIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={filterStats}
            onChange={setFilterStats}
          />

          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>

          {/* Dropdown 3: Kelemahan */}
          <FilterDropdown
            label="Kelemahan"
            options={WEAKNESSES}
            icon={
              <HeartBreakIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={filterWeakness}
            onChange={setFilterWeakness}
          />
          <div className="verical-bar-container hidden md:flex md:items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>
        </div>
        <div className="hidden md:flex">
          <FilterDropdown
            label="Urutkan Berdasarkan"
            options={SORT_OPTIONS}
            align="right"
            isSort={true}
            icon={
              <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={sortBy}
            defaultSelected={defaultSortBy}
            onChange={setSortBy}
            className="relative flex"
          />
        </div>
      </div>
    </div>
  );
}
