"use client";

import {
  FunnelSimpleIcon,
  DiamondsFourIcon,
  HeartBreakIcon,
  CompassRoseIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";
import { DegamonButton } from "../ui/degamon-button";
import FilterDropdown from "./filter-dropdown";
import Link from "next/link";
import { elements as Element } from "@/generated/prisma/client";
import {
  reverseTranslateElementName,
  translateElementName,
} from "@/lib/elementUtils";
import { ELEMENT_LABELS, type ElementKey } from "../ui/degamon-badge";

export const SORT_OPTIONS = [
  "A sampai Z",
  "Z sampai A",
  "Angka Terendah",
  "Angka Tertinggi",
]; // TODO: Variabel yang sama juga didefinisikan di file lain, pindahkan ke atas

type ChoseYourMonsterProps = {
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
};

export default function ChoseYourMonster(props: ChoseYourMonsterProps) {
  // Beranda memakai nama elemen dari desain (Flame, Liquid, ...); nilai filter
  // tetap diterjemahkan ke nama di database.
  const elements = props.elements.map((element) => ({
    ...element,
    indonesian_name:
      ELEMENT_LABELS[element.name as ElementKey]?.toLowerCase() ??
      element.indonesian_name,
  }));
  const elementLabels = elements.map((element) => element.indonesian_name);

  const indoFilterElements = props.filterElements
    .map((elementName) =>
      reverseTranslateElementName(elementName, elements),
    )
    .filter((s) => s !== null);

  const indoFilterWeakness = props.filterWeakness
    .map((elementName) =>
      reverseTranslateElementName(elementName, elements),
    )
    .filter((s) => s !== null);

  const handleFilterElementsChange = (selected: string[]) => {
    const translated = selected
      .map((item) => translateElementName(item.toLowerCase(), elements))
      .filter((item) => item !== null);
    props.setFilterElements(translated);
  };

  const handleFilterWeaknessChange = (selected: string[]) => {
    const translated = selected
      .map((item) => translateElementName(item.toLowerCase(), elements))
      .filter((item) => item !== null);
    props.setFilterWeakness(translated);
  };

  return (
    <div className="chose-your-monster flex flex-col gap-[20px] md:gap-[40px] p-[20px] md:p-[30px] bg-[#f8f9fa] rounded-[12px] border border-neutral-300">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[10px]">
          <div className="bg-red-500 text-white rounded-[4px] hidden md:flex items-center justify-center w-[30px] h-[30px]">
            <CompassRoseIcon width={18} height={18} weight="fill" />
          </div>
          <h2 className="font-sans-paragraph text-[18px] lg:text-[20px] font-semibold leading-7 text-red-500">
            Pilih monster andalanmu!
          </h2>
        </div>
        <DegamonButton
          asChild
          hierarchy="link-color"
          size="sm"
          className="hidden md:inline-flex border-transparent bg-transparent shadow-none hover:border-transparent hover:bg-red-50 group">
          <Link href="/degalog">
            Lihat Selengkapnya
            <CaretRightIcon
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </DegamonButton>
      </div>

      <div className="flex justify-between items-center gap-[10px] flex-wrap relative z-10">
        <div className="flex gap-[10px] lg:gap-[16px] flex-wrap">
          <FilterDropdown
            key={`home-filter-element-${props.filterElements.join()}`}
            label="Elemen"
            filterType="element"
            options={elementLabels}
            elements={elements}
            icon={
              <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={indoFilterElements}
            onChange={handleFilterElementsChange}
          />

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

          {/* Dropdown 3: Kelemahan */}
          <FilterDropdown
            key={`home-filter-weakness-${props.filterWeakness.join()}`}
            label="Kelemahan"
            filterType="weakness"
            options={elementLabels}
            elements={elements}
            icon={
              <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={indoFilterWeakness}
            onChange={handleFilterWeaknessChange}
          />
        </div>

        <div className="">
          <FilterDropdown
            key={`home-sort-${props.sortBy.join()}`}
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
          />
        </div>
      </div>
    </div>
  );
}
