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
    <div>
      {/* Kolom searchbar */}
      <div className="searchbar-container">
        <MagnifyingGlassIcon className="w-[32px] h-[32px]" />
        <input type="text" placeholder="Temukan Monster Favoritmu..." />
      </div>
      {/* Kolom Tombol Filter */}
      <div className="flex justify-between items-center gap-[10px] flex-wrap sm:flex-nowrap">
        <div className="flex gap-[10px] lg:gap-[16px]">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Elemen
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="vertical-bar bg-red-500"></div>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <ChartDonutIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Statistik
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="vertical-bar bg-red-500"></div>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Kelemahan
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="vertical-bar bg-red-500"></div>
        </div>
        <div className="">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
