// Buatkan komponen filter dropdown khusus untuk tampilan mobile. Saat tombol filter/sortir diklik, komponen akan muncul dari bawah ke atas secara smooth. Tampilan komponennya seperti gambar yang saya cantumkan.

// chose-your-monster.tsx
"use client";

import { useState } from "react";
import {
  FunnelSimpleIcon,
  DiamondsFourIcon,
  ChartDonutIcon,
  HeartBreakIcon,
  CompassRoseIcon,
} from "@phosphor-icons/react";
import FilterDropdown from "./filter-dropdown";
import { MonsterElementName } from "@/types";
import Link from "next/link";

// --- DATA STATIS ---
const ELEMENTS = [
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
const WEAKNESSES = [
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
const SORT_OPTIONS = ["A sampai Z", "Z sampai A"];

const elementsDictionary: { [key: string]: MonsterElementName } = {
  api: "fire",
  air: "water",
  tumbuhan: "grass",
  tanah: "ground",
  kegelapan: "darkness",
  listrik: "lightning",
  netral: "colorless",
  baja: "steel",
  psikis: "psychic",
};

type ChoseYourMonsterProps = {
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

  const handleFilterElementsChange = (selected: string[]) => {
    const translated = selected.map(
      (item) => elementsDictionary[item.toLowerCase()]
    );
    props.setFilterElements(translated);
  };

  const handleFilterWeaknessChange = (selected: string[]) => {
    const translated = selected.map(
      (item) => elementsDictionary[item.toLowerCase()]
    );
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
          className="hidden md:block font-sans-paragraph text-sm font-semibold text-red-500 cursor-pointer hover:underline">
          Lihat selengkapnya
        </Link>
      </div>

      {/* Baris Tombol Filter */}
      <div className="flex justify-between items-center gap-[10px] flex-wrap relative z-10">
        <div className="flex gap-[10px] lg:gap-[16px] flex-wrap">
          {/* Dropdown 1: Elemen */}
          <FilterDropdown
            label="Elemen"
            options={ELEMENTS}
            icon={
              <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={props.filterElements}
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
            label="Kelemahan"
            options={WEAKNESSES}
            icon={
              <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            }
            selected={props.filterWeakness}
            onChange={handleFilterWeaknessChange}
          />
        </div>

        {/* Dropdown 4: Urutkan (Align Right & Mode Radio) */}
        <div className="">
          <FilterDropdown
            label="Urutkan Berdasarkan"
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
