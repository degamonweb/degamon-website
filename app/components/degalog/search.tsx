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
import { useEffect, useState } from "react";
import { MonsterElementName } from "@/types";
import { elements as Element } from "@/generated/prisma/client";
import {
  elementsDictionary,
  reverseTranslateElementName,
  translateElementName,
} from "@/lib/elementUtils";
import { sendSearchMonsterEvent } from "@/lib/ga";

// --- DATA STATIS ---
const ELEMENT_NAMES = [
  "Api",
  "Air",
  "Tumbuhan",
  "Tanah",
  "Kegelapan",
  "Listrik",
  "Netral",
  "Baja",
  "Psikis",
];
const STATS = [
  "HP",
  "Serangan",
  "Serangan Spesial",
  "Bertahan",
  "Bertahan Spesial",
  "Kecepatan",
];
// const WEAKNESSES = [
//   "Api",
//   "Air",
//   "Tumbuhan",
//   "Tanah",
//   "Kegelapan",
//   "Listrik",
//   "Netral",
//   "Baja",
//   "Psikis",
// ];
export const SORT_OPTIONS = [
  "A sampai Z",
  "Z sampai A",
  "Angka Terendah",
  "Angka Tertinggi",
]; // TODO: Variabel yang sama juga didefinisikan di file lain, pindahkan ke atas

// const elementsDictionary: { [key: string]: MonsterElementName } = {
//   api: "fire",
//   air: "water",
//   tumbuhan: "grass",
//   tanah: "ground",
//   kegelapan: "darkness",
//   listrik: "lightning",
//   netral: "colorless",
//   baja: "steel",
//   psikis: "psychic",
// };

type SearchProps = {
  elements: Element[];
  filterElements: string[];
  filterStats: string[];
  filterWeakness: string[];
  defaultSortBy: string[];
  sortBy: string[];
  setFilterElements: (data: string[]) => void;
  setFilterStats: (data: string[]) => void;
  setFilterWeakness: (data: string[]) => void;
  setSortBy: (data: string[]) => void;
  setSearchTerm: (searchTerm: string) => void;
};

export default function Search(props: SearchProps) {
  const indoElementNames = props.elements.map(
    (element) => element.indonesian_name
  );

  const indoFilterElements = props.filterElements
    .map((elementName) =>
      reverseTranslateElementName(elementName, props.elements)
    )
    .filter((s) => s !== null);

  const indoFilterWeakness = props.filterWeakness
    .map((elementName) =>
      reverseTranslateElementName(elementName, props.elements)
    )
    .filter((s) => s !== null);

  const handleSearch = useDebouncedCallback((searchTerm: string) => {
    props.setSearchTerm(searchTerm);
  }, 400);

  const handleFilterElementsChange = (selected: string[]) => {
    const translated = selected
      .map((item) => translateElementName(item.toLowerCase(), props.elements))
      .filter((item) => item !== null);
    props.setFilterElements(translated);
  };

  const handleFilterWeaknessChange = (selected: string[]) => {
    const translated = selected
      .map((item) => translateElementName(item.toLowerCase(), props.elements))
      .filter((item) => item !== null);
    props.setFilterWeakness(translated);
  };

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
            <div className="grid grid-cols-[auto_1px_auto] md:grid-cols-[220px_1px_220px_1px] w-full gap-[10px] lg:gap-[16px]">
              {/* Dropdown 1: Elemen */}
              <FilterDropdown
                key={`degalog-filter-element-pc-${props.filterElements.join()}`}
                label="Elemen"
                filterType="element"
                options={indoElementNames}
                elements={props.elements}
                icon={
                  <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={indoFilterElements}
                onChange={handleFilterElementsChange}
              />

              <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>

              {/* Dropdown 2: Statistik */}
              {/* <FilterDropdown
                label="Statistik"
                options={STATS}
                icon={
                  <ChartDonutIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={filterStats}
                onChange={setFilterStats}
              /> */}

              {/* <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div> */}

              {/* Dropdown 3: Kelemahan */}
              <FilterDropdown
                key={`degalog-filter-weakness-pc-${props.filterWeakness.join()}`}
                label="Kelemahan"
                filterType="weakness"
                options={indoElementNames}
                elements={props.elements}
                icon={
                  <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={indoFilterWeakness}
                onChange={handleFilterWeaknessChange}
              />

              <div className="verical-bar-container hidden md:flex md:items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>
            </div>
            <div className="hidden md:flex">
              <FilterDropdown
                key={`degalog-sort-pc-${props.sortBy.join()}`}
                label="Urutkan Berdasarkan"
                filterType="sort"
                options={SORT_OPTIONS}
                align="right"
                isSort={true}
                icon={
                  <FunnelSimpleIcon className="shrink-0 w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                }
                selected={props.sortBy}
                defaultSelected={props.defaultSortBy}
                onChange={props.setSortBy}
              />
            </div>
          </div>
        </div>
        {/* Tombol filter mobile */}
        <FilterDropdown
          key={`degalog-sort-mobile-${props.sortBy.join()}`}
          label="Urutkan Berdasarkan"
          filterType="sort"
          options={SORT_OPTIONS}
          align="right"
          isSort={true}
          icon={
            <FunnelSimpleIcon className="shrink-0 w-[24px] md:w-[20px] lg:w-[24px] h-[24px] md:h-[20px] lg:h-[24px]" />
          }
          selected={props.sortBy}
          defaultSelected={props.defaultSortBy}
          onChange={props.setSortBy}
          className="relative flex md:hidden"
        />
      </div>
      {/* Kolom Tombol Filter Mobile dan Tablet */}
      <div className="flex lg:hidden justify-between gap-[10px] md:gap-[16px] flex-wrap sm:flex-nowrap">
        <div className="grid grid-cols-[auto_1px_auto] md:grid-cols-[auto_1px_auto_1px] w-full gap-[10px] lg:gap-[16px]">
          {/* Dropdown 1: Elemen */}
          <FilterDropdown
            key={`degalog-filter-element-mobile-${props.filterElements.join()}`}
            label="Elemen"
            filterType="element"
            options={indoElementNames}
            elements={props.elements}
            icon={
              <DiamondsFourIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={indoFilterElements}
            onChange={handleFilterElementsChange}
          />

          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>

          {/* Dropdown 2: Statistik */}
          {/* <FilterDropdown
            label="Statistik"
            options={STATS}
            icon={
              <ChartDonutIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={props.filterStats}
            onChange={props.setFilterStats}
          />

          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div> */}

          {/* Dropdown 3: Kelemahan */}
          <FilterDropdown
            key={`degalog-filter-weakness-mobile-${props.filterWeakness.join()}`}
            label="Kelemahan"
            filterType="weakness"
            options={indoElementNames}
            elements={props.elements}
            icon={
              <HeartBreakIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={indoFilterWeakness}
            onChange={handleFilterWeaknessChange}
          />
          <div className="verical-bar-container hidden md:flex md:items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>
        </div>
        <div className="hidden md:flex">
          <FilterDropdown
            key={`degalog-sort-tablet-${props.sortBy.join()}`}
            label="Urutkan Berdasarkan"
            filterType="sort"
            options={SORT_OPTIONS}
            align="right"
            isSort={true}
            icon={
              <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={props.sortBy}
            defaultSelected={props.defaultSortBy}
            onChange={props.setSortBy}
            className="relative flex"
          />
        </div>
      </div>
    </div>
  );
}
