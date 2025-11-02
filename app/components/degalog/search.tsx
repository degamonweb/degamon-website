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
    <div className="search-filter-container flex flex-col gap-[10px] md:gap-[20px] mb-[40px]">
      {/* Kolom searchbar */}
      <div className="searchbar-container flex gap-[10px]">
        <div className="searchbar flex items-center w-full p-[14px] md:p-[20px] gap-[12px] md:gap-[16px] border border-red-500 rounded-[8px]">
          <MagnifyingGlassIcon className="shrink-0 w-[24px] md:w-[32px] h-[24px] md:h-[32px] text-red-500" />
          <input
            type="text"
            placeholder="Temukan Monster Favoritmu..."
            className="w-full text-red-500 outline-0 font-sans-paragraph font-medium text-sm md:text-lg leading-5 md:leading-7"
          />
          {/* Kolom Tombol Filter Desktop */}
          <div className="hidden lg:flex justify-between gap-[10px] md:gap-[16px] flex-wrap sm:flex-nowrap">
            <div className="grid grid-cols-[auto_1px_auto_1px_auto] md:grid-cols-[auto_1px_auto_1px_auto_1px] w-full gap-[10px] lg:gap-[16px]">
              <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
                <div className="flex items-center gap-[10px]">
                  <DiamondsFourIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                  <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                    Elemen
                  </span>
                </div>
                <CaretDownIcon
                  weight="bold"
                  className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
                />
              </button>
              <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>
              <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
                <div className="flex items-center gap-[10px]">
                  <ChartDonutIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                  <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                    Statistik
                  </span>
                </div>
                <CaretDownIcon
                  weight="bold"
                  className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
                />
              </button>
              <div className="verical-bar-container flex items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>
              <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
                <div className="flex items-center gap-[10px]">
                  <HeartBreakIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
                  <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                    Kelemahan
                  </span>
                </div>
                <CaretDownIcon
                  weight="bold"
                  className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
                />
              </button>
              <div className="verical-bar-container hidden md:flex md:items-center">
                <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
              </div>
            </div>
            <div className="hidden md:flex">
              <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[12px] py-[10px] rounded-[8px] bg-red-500 text-white">
                <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
              </button>
            </div>
          </div>
        </div>
        <button className="btn flex md:hidden items-center px-[16px] py-[10px] rounded-[8px] bg-red-500 text-white">
          <FunnelSimpleIcon className="w-[25px] h-[25px]" />
        </button>
      </div>
      {/* Kolom Tombol Filter Mobile dan Tablet */}
      <div className="flex lg:hidden justify-between gap-[10px] md:gap-[16px] flex-wrap sm:flex-nowrap">
        <div className="grid grid-cols-[auto_1px_auto_1px_auto] md:grid-cols-[auto_1px_auto_1px_auto_1px] w-full gap-[10px] lg:gap-[16px]">
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <div className="flex items-center gap-[10px]">
              <DiamondsFourIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
              <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                Elemen
              </span>
            </div>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <div className="flex items-center gap-[10px]">
              <ChartDonutIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
              <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                Statistik
              </span>
            </div>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="verical-bar-container flex items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>
          <button className="btn flex items-center justify-between gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <div className="flex items-center gap-[10px]">
              <HeartBreakIcon className="hidden md:block w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
              <span className="font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6">
                Kelemahan
              </span>
            </div>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <div className="verical-bar-container hidden md:flex md:items-center">
            <div className="vertical-bar w-[1px] h-[30px] md:h-full bg-red-500"></div>
          </div>
        </div>
        <div className="hidden md:flex">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[12px] py-[10px] rounded-[8px] bg-red-500 text-white">
            <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
