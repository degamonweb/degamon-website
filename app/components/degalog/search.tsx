"use client";

import {
  CaretDownIcon,
  ChartDonutIcon,
  DiamondsFourIcon,
  FunnelSimpleIcon,
  HeartBreakIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";

export default function Search() {
  return (
    <div className="search-filter-container flex flex-col gap-[10px] mb-[40px]">
      {/* Kolom searchbar */}
      <div className="searchbar-container flex gap-[10px]">
        <div className="searchbar flex w-full p-[14px] gap-[12px] border border-red-500 rounded-[8px]">
          <MagnifyingGlassIcon className="w-[32px] h-[32px] text-red-500" />
          <input
            type="text"
            placeholder="Temukan Monster Favoritmu..."
            className="w-full text-red-500 outline-0"
          />
        </div>
        <button className="btn flex items-center px-[16px] py-[10px] rounded-[8px] bg-red-500 text-white">
          <FunnelSimpleIcon className="w-[25px] h-[25px]" />
        </button>
      </div>
      {/* Kolom Tombol Filter */}
      <div className="flex justify-between items-center gap-[10px] flex-wrap sm:flex-nowrap">
        <div className="grid grid-cols-[auto_1px_auto_1px_auto] w-full gap-[10px] lg:gap-[16px]">
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <DiamondsFourIcon className="hidden w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="font-sans-paragraph font-medium text-xs leading-4">
              Elemen
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] bg-red-500"></div>
          </div>
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <ChartDonutIcon className="hidden w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="font-sans-paragraph font-medium text-xs leading-4">
              Statistik
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] bg-red-500"></div>
          </div>
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <HeartBreakIcon className="hidden w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="font-sans-paragraph font-medium text-xs leading-4">
              Kelemahan
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className=" hidden verical-bar-container items-center">
            <div className="vertical-bar w-[1px] h-[30px] bg-red-500"></div>
          </div>
        </div>
        <div className="hidden">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
