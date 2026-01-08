"use client";

import {
  ArchiveIcon,
  BookOpenTextIcon,
  CalendarCheckIcon,
  CompassRoseIcon,
  GameControllerIcon,
  MedalIcon,
  SketchLogoIcon,
  StorefrontIcon,
  SwordIcon,
} from "@phosphor-icons/react";
import type { DegamonWorldCardType } from "@/app/types";
import useWindowSize from "@/hooks/useWindowSize";
import { useState } from "react";

const cards: DegamonWorldCardType[] = [
  {
    icon: BookOpenTextIcon,
    title: "Cerita Degamon",
    label: "Fitur Terbaru",
    isDisabled: false,
  },
  {
    icon: ArchiveIcon,
    title: "Koleksi Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SketchLogoIcon,
    title: "Kelangkaan Barang",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CompassRoseIcon,
    title: "Habitat Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SwordIcon,
    title: "Arena Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CalendarCheckIcon,
    title: "Event Series",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: StorefrontIcon,
    title: "Perdagangan",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: GameControllerIcon,
    title: "Minigame Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: MedalIcon,
    title: "Lencana",
    label: "Segera Hadir",
    isDisabled: true,
  },
];

export default function DegamonWorldCards() {
  const { width } = useWindowSize();
  const [isSeeAll, setIsSeeAll] = useState(false);

  const handleSeeMore = () => {
    setIsSeeAll(!isSeeAll);
  };

  return (
    <section className="degamon-world-cards flex flex-col gap-[30px]">
      <div className="degamon-world-cards-grid-wrapper grid grid-cols-1 md:grid-cols-3 gap-[24px] md:gap-[40px]">
        {width &&
          cards.map((card, i) => {
            const Icon = card.icon;
            const bgBlue = card.isDisabled ? "bg-blue-200" : "bg-blue-500";
            const textBlue = card.isDisabled
              ? "text-blue-200"
              : "text-blue-500";
            const displayClassName =
              width < 768 && !isSeeAll && i >= 3 ? "hidden" : "flex";

            return (
              <div
                key={card.title}
                className={`degamon-world-card relative ${displayClassName} items-center h-[90px] px-[30px] rounded-[12px] bg-white border border-neutral-300`}>
                <div
                  className={`absolute top-0 right-0 translate-x-3 -translate-y-2.5 w-fit px-[10px] py-[8px] rounded-[4px] ${bgBlue} font-sans-paragraph font-semibold text-xs leading-3 text-white`}>
                  {card.label}
                </div>
                <div className="flex items-center gap-[14px] lg:gap-[20px]">
                  <div
                    className={`degamon-world-card-icon w-[30px] h-[30px] flex justify-center items-center rounded-[4px] ${bgBlue}`}>
                    <Icon
                      width={16}
                      height={16}
                      weight="fill"
                      className="text-white lg:hidden"
                    />
                    <Icon
                      width={18}
                      height={18}
                      weight="fill"
                      className="text-white hidden lg:block"
                    />
                  </div>
                  <div
                    className={`degamon-world-card-text font-sans-paragraph font-semibold text-[18px] lg:text-[20px] leading-7 ${textBlue}`}>
                    {card.title}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
      <div className="md:hidden view-more-wrapper flex justify-center">
        <button
          onClick={handleSeeMore}
          className="view-more-btn px-[16px] md:px-[18px] py-[10px] rounded-[6px] bg-blue-500 text-white font-sans-paragraph font-medium text-xs md:text-[14px] leading-4 md:leading-5 hover:bg-blue-700 active:scale-95 transition-all duration-300">
          {isSeeAll ? "Lihat Lebih Sedikit" : "Lihat Selengkapnya"}
        </button>
      </div>
    </section>
  );
}
