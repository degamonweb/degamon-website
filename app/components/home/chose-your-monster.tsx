// chose-your-monster.tsx
"use client";

import {
  FunnelSimpleIcon,
  DiamondsFourIcon,
  ChartDonutIcon,
  HeartBreakIcon,
  CompassRoseIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import FilterDropdown from "./filter-dropdown";
import { MonsterElementName } from "@/types";
import Link from "next/link";
import { elements as Element } from "@/generated/prisma/client";
import {
  elementsDictionary,
  reverseTranslateElementName,
  translateElementName,
} from "@/lib/elementUtils";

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

// --- KOMPONEN UTAMA ---
export default function ChoseYourMonster(props: ChoseYourMonsterProps) {
  // State untuk menyimpan pilihan user
  // const [filterElements, setFilterElements] = useState<string[]>([]);
  // const [filterStats, setFilterStats] = useState<string[]>([]);
  // const [filterWeakness, setFilterWeakness] = useState<string[]>([]);
  // const defaultSortBy = ["A sampai Z"];
  // const [sortBy, setSortBy] = useState<string[]>(defaultSortBy);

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
    <div className="chose-your-monster flex flex-col gap-[20px] md:gap-[40px] p-[20px] md:p-[30px] bg-white rounded-[12px] border border-neutral-300">
      {/* Baris Judul */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[10px]">
          <div className="bg-red-500 text-white rounded-[4px] hidden md:flex items-center justify-center w-[30px] h-[30px]">
            <CompassRoseIcon width={18} height={18} weight="fill" />
          </div>
          <div className="font-sans-paragraph text-[18px] lg:text-[20px] font-semibold leading-7 text-red-500">
            Pilih monster andalanmu!
          </div>
        </div>
        <Link
          href="/degalog"
          className="hidden md:flex md:items-center md:gap-2 font-sans-paragraph text-sm font-semibold text-red-500 cursor-pointer hover:underline active:text-red-700 transition-colors duration-300 group">
          <span>Lihat selengkapnya</span>
          <ArrowRightIcon className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1.5" />
        </Link>
      </div>

      {/* Baris Tombol Filter */}
      <div className="flex justify-between items-center gap-[10px] flex-wrap relative z-10">
        <div className="flex gap-[10px] lg:gap-[16px] flex-wrap">
          {/* Dropdown 1: Elemen */}
          <FilterDropdown
            key={`home-filter-element-${props.filterElements.join()}`}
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
            options={indoElementNames}
            elements={props.elements}
            icon={
              <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={indoFilterWeakness}
            onChange={handleFilterWeaknessChange}
          />
        </div>

        {/* Dropdown 4: Urutkan (Align Right & Mode Radio) */}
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
