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
        <CaretRightIcon
          weight="bold"
          className="md:hidden w-[18px] h-[18px] text-red-500"
        />
      </div>

      {/* Baris Tombol Filter */}
      <div className="flex justify-between items-center">
        <div className="flex gap-[10px] lg:gap-[16px]">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            {/* FIXME: Refactor icon */}
            <DiamondsFourIcon
              width={20}
              height={20}
              className="md:block lg:hidden"
            />
            <DiamondsFourIcon
              width={24}
              height={24}
              className="hidden lg:block"
            />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Elemen
            </span>
            <CaretDownIcon
              width={14}
              height={14}
              weight="bold"
              className="lg:hidden"
            />
            <CaretDownIcon
              width={16}
              height={16}
              weight="bold"
              className="hidden lg:block"
            />
          </button>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <ChartDonutIcon width={20} height={20} className="lg:hidden" />
            <ChartDonutIcon
              width={24}
              height={24}
              className="hidden lg:block"
            />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Statistik
            </span>
            <CaretDownIcon
              width={14}
              height={14}
              weight="bold"
              className="lg:hidden"
            />
            <CaretDownIcon
              width={16}
              height={16}
              weight="bold"
              className="hidden lg:block"
            />
          </button>
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <HeartBreakIcon width={20} height={20} className="lg:hidden" />
            <HeartBreakIcon
              width={24}
              height={24}
              className="hidden lg:block"
            />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Kelemahan
            </span>
            <CaretDownIcon
              width={14}
              height={14}
              weight="bold"
              className="lg:hidden"
            />
            <CaretDownIcon
              width={16}
              height={16}
              weight="bold"
              className="hidden lg:block"
            />
          </button>
        </div>
        <div className="">
          <button className="btn flex items-center gap-[5px] md:gap-[10px] px-[10px] md:px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <FunnelSimpleIcon width={20} height={20} className="lg:hidden" />
            <FunnelSimpleIcon
              width={24}
              height={24}
              className="hidden lg:block"
            />
            <span className="hidden md:inline font-sans-paragraph font-semibold">
              Urutkan Berdasarkan
            </span>
            <CaretDownIcon
              width={14}
              height={14}
              weight="bold"
              className="lg:hidden"
            />
            <CaretDownIcon
              width={16}
              height={16}
              weight="bold"
              className="hidden lg:block"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
