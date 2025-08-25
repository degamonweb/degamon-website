// chose-your-monster.tsx
"use client";

import {
  CaretDownIcon,
  ChartDonutIcon,
  CompassRoseIcon,
  DiamondsFourIcon,
  FunnelSimpleIcon,
  HeartBreakIcon,
} from "@phosphor-icons/react";

export default function ChoseYourMonster() {
  return (
    <div className="chose-your-monster">
      <div className="flex justify-between">
        <div className="flex gap-[10px]">
          <div className="p-[6px] w-[30px] h-[30px]">
            <CompassRoseIcon width={18} height={18} weight="fill" />
          </div>
          <div className="">Pilih monster andalanmu!</div>
        </div>
        <div className="">Lihat selengkapnya</div>
      </div>
      <div className="flex justify-between">
        <div className="flex gap-[16px]">
          <button className="btn">
            <DiamondsFourIcon width={24} height={24} />
            <span>Elemen</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn">
            <ChartDonutIcon width={24} height={24} />
            <span>Statistik</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
          <button className="btn">
            <HeartBreakIcon width={24} height={24} />
            <span>Kelemahan</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
        <div className="">
          <button className="btn">
            <FunnelSimpleIcon width={24} height={24} />
            <span>Urutkan Berdasarkan</span>
            <CaretDownIcon width={16} height={16} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}
