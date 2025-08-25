// chose-your-monster.tsx
"use client";

import {
  CaretDownIcon,
  PlusCircleIcon,
  FunnelSimpleIcon,
  DiamondsFourIcon,
  ChartDonutIcon,
  HeartBreakIcon,
  CompassRoseIcon,
} from "@phosphor-icons/react";

export default function ChoseYourMonster() {
  return (
    <div className="chose-your-monster flex flex-col gap-[40px] p-[30px] bg-white rounded-[12px] border border-neutral-300">
      {/* Baris Judul */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-[10px]">
          <div className="bg-red-500 text-white rounded-[4px] flex items-center justify-center w-[30px] h-[30px]">
            <CompassRoseIcon width={18} height={18} weight="fill" />
          </div>
          <div className="font-sans-paragraph text-[20px] font-semibold leading-7 text-red-500">
            Pilih monster andalanmu!
          </div>
        </div>
        <div className="font-sans-paragraph text-sm font-semibold text-red-400">
          Lihat selengkapnya
        </div>
      </div>

      {/* Baris Tombol Filter */}
      <div className="flex justify-between items-center">
        <div className="flex gap-[16px]">
          <button className="btn flex items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <DiamondsFourIcon width={24} height={24} />
            <span className="font-sans-paragraph font-semibold">Elemen</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn flex items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <ChartDonutIcon width={24} height={24} />
            <span className="font-sans-paragraph font-semibold">Statistik</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn flex items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <HeartBreakIcon width={24} height={24} />
            <span className="font-sans-paragraph font-semibold">Kelemahan</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
        <div className="">
          <button className="btn flex items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] bg-red-200 text-white">
            <FunnelSimpleIcon width={24} height={24} />
            <span className="font-sans-paragraph font-semibold">
              Urutkan Berdasarkan
            </span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}
