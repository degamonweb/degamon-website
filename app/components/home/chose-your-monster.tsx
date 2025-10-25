// chose-your-monster.tsx
"use client";

import {
  CaretDownIcon,
  FunnelSimpleIcon,
  DiamondsFourIcon,
  ChartDonutIcon,
  HeartBreakIcon,
  CompassRoseIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";

export default function ChoseYourMonster() {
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
        <div className="hidden md:block font-sans-paragraph text-sm font-semibold text-red-400">
          Lihat selengkapnya
        </div>
      </div>

      {/* Baris Tombol Filter */}
      <div className="flex justify-between items-center gap-[10px] flex-wrap sm:flex-nowrap">
        <div className="flex gap-[10px] lg:gap-[16px]">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <DiamondsFourIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Elemen
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <ChartDonutIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Statistik
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <HeartBreakIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Kelemahan
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
        </div>
        <div className="">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <FunnelSimpleIcon className="w-[20px] lg:w-[24px] h-[20px] lg:h-[24px]" />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Urutkan Berdasarkan
            </span>
            <CaretDownIcon
              weight="bold"
              className="w-[14px] lg:w-[16px] h-[14px] lg:h-[16px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
