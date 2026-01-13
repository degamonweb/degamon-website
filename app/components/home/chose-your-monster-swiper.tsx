"use client";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Swiper as TSwiper } from "swiper";
import { arrayToTwoRows } from "@/lib/arrays";
import Link from "next/link";
import { monsterCards } from "@/app/lib/data";
import { Degamon } from "@/app/types";
import { MonsterElementName } from "@/types";
import { formatMonsterNumber } from "@/lib/utils";
import { MonsterWithDetails } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { MonsterElement, MonsterWeaknessElement } from "../monster-element";
import { sendSelectMonsterEvent } from "@/lib/ga";

// Data monster tiruan untuk demonstrasi
const monsters = [
  { id: 1, name: "Lumery", likes: 100, label: "Segera Hadir" },
  { id: 2, name: "Lumery", likes: 100, label: "Baru" },
  { id: 3, name: "Lumery", likes: 100, label: "Baru" },
  { id: 4, name: "Lumery", likes: 100, label: null },
  { id: 5, name: "Lumery", likes: 100, label: null },
  { id: 6, name: "Lumery", likes: 100, label: null },
  { id: 7, name: "Lumery", likes: 100, label: null },
  { id: 8, name: "Lumery", likes: 100, label: null },
  { id: 9, name: "Lumery", likes: 100, label: null },
  { id: 10, name: "Lumery", likes: 100, label: null },
  { id: 11, name: "Lumery", likes: 100, label: null },
  { id: 12, name: "Lumery", likes: 100, label: null },
  { id: 13, name: "Lumery", likes: 100, label: null },
  { id: 14, name: "Lumery", likes: 100, label: null },
  { id: 15, name: "Lumery", likes: 100, label: null },
  { id: 16, name: "Lumery", likes: 100, label: null },
];

interface ChoseYourMonsterSwiperProps {
  data: MonsterWithDetails[];
}

export default function ChoseYourMonsterSwiper(
  props: ChoseYourMonsterSwiperProps
) {
  const [slidesPerView, setSlidesPerView] = useState(4);
  const maxPreviewCard = slidesPerView === 1 ? 3 : 2 * slidesPerView;
  const withoutHiddenMonsters = props.data.filter((monster) => {
    return !hiddenMonsterNames.includes(monster.name);
  });
  const previewData = withoutHiddenMonsters.slice(0, maxPreviewCard);

  const updateSlidesPerView = () => {
    const windowWidth = window.innerWidth;

    if (windowWidth < 768) {
      setSlidesPerView(1);
    } else if (windowWidth < 1024) {
      setSlidesPerView(3);
    } else {
      setSlidesPerView(4);
    }
  };

  const handleCardClick = (monster: MonsterWithDetails) => {
    sendSelectMonsterEvent({
      monster_number: monster.number,
      monster_name: monster.name,
      source: "home",
    });
  };

  useEffect(() => {
    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);

    return () => {
      window.removeEventListener("resize", updateSlidesPerView);
    };
  }, []);

  return (
    <div className="w-full flex flex-col gap-[30px]">
      <div className="monster-cards grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[24px]">
        {previewData.map((monster, i) => {
          return (
            <Link
              href={`/degalog/${monster.number}`}
              key={monster.number}
              className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[20px] gap-[20px] w-full hover:scale-105 transition-transform">
              <div
                className="monster-card-image relative bg-neutral-100 aspect-square w-full flex items-start justify-center rounded-[12px] overflow-hidden"
                onClick={() => handleCardClick(monster)}>
                <Image
                  src={monster.artsImage ?? ""}
                  alt={monster.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover rounded-[12px] transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-[10px] left-[10px] right-[10px] flex justify-between items-start">
                  {/* {monster.label && (
                    <div className="monster-card-label font-sans-paragraph bg-red-500 text-white text-[12px] lg:text-[14px] font-medium leading-4 px-[12px] lg:px-[16px] py-[6px] lg:py-[10px] rounded-[8px]">
                      {monster.label}
                    </div>
                  )} */}
                  {/* <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[4.5px] lg:py-[6px] flex items-center gap-[10px] text-[12px] lg:text-[14px] text-white cursor-pointer">
                    <HeartIcon width={14} height={14} />
                    <span className="font-sans-paragraph">{monster.likes}</span>
                  </div> */}
                </div>
              </div>
              <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
                <div className="flex justify-between items-start">
                  <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                    {monster.name}
                  </div>
                  <div className="flex justify-end gap-[5px]">
                    {/* <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-grassElementLabel-bgColorTrasnparent/30 text-grassElement-color border border-grassElement-color">
                      <LeafIcon width={16} height={16} />
                    </div>
                    <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-lightningElementLabel-bgColorTrasnparent/30 text-lightningElement-color border border-lightningElement-color">
                      <LightningIcon width={16} height={16} />
                    </div> */}
                    <MonsterElement
                      // elementName={monster.element.name as MonsterElementName}
                      element={monster.element}
                    />
                    {monster.additionalElement && (
                      <MonsterElement
                        // elementName={
                        //   monster.additionalElement.name as MonsterElementName
                        // }
                        element={monster.additionalElement}
                      />
                    )}
                  </div>
                </div>
                <div className="monster-card-weaknesses">
                  <div className="flex flex-col gap-[10px]">
                    <div className="monster-card-weaknesses-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                      Kelemahan
                    </div>
                    <div className="flex gap-[10px] flex-wrap">
                      {monster.weaknesses.length > 0 ? (
                        monster.weaknesses.map((weakness, i) => (
                          <MonsterWeaknessElement
                            key={i}
                            // elementName={weakness.name as MonsterElementName}
                            element={weakness}
                          />
                        ))
                      ) : (
                        <div className="text-neutral-500 texpt-xs">
                          Tidak ada kelemahan
                        </div>
                      )}
                    </div>
                  </div>
                  {/* <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-fireElementLabel-bgColorSolid">
                        <FireIcon
                          width={16}
                          height={16}
                          className="text-fireElement-color"
                        />
                        <span className="font-sans-paragraph text-xs leading-4 text-fireElement-color font-medium">
                          Api
                        </span>
                      </div>
                      <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-waterElementLabel-bgColorSolid">
                        <DropIcon
                          width={16}
                          height={16}
                          className="text-waterElement-color"
                        />
                        <span className="font-sans-paragraph text-xs leading-4 text-waterElement-color font-medium">
                          Air
                        </span>
                      </div> */}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="md:hidden view-more-wrapper flex justify-center">
        <Link
          href="/degalog"
          className="view-more-btn px-[16px] md:px-[18px] py-[10px] rounded-[6px] bg-red-500 text-white font-sans-paragraph font-medium text-xs md:text-[14px] leading-4 md:leading-5 hover:bg-red-700 active:scale-95 transition-all duration-300">
          Lihat Selengkapnya
        </Link>
      </div>
    </div>
  );
}

/* <div className="monster-card-stats flex flex-col gap-[10px]">
                <div className="monster-card-stats-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                  Statistik
                </div>
                <div className="monster-card-stats-grid-wrappers grid grid-cols-3 gap-[5px]">
                  {[
                    { Icon: HeartbeatIcon, value: "2500" },
                    { Icon: SwordIcon, value: "2500" },
                    { Icon: MagicWandIcon, value: "100%" },
                    { Icon: WindIcon, value: "2500" },
                    { Icon: ShieldIcon, value: "2500" },
                    { Icon: ShieldStarIcon, value: "120%" },
                  ].map(({ Icon, value }, i) => (
                    <div
                      key={i}
                      className="monster-card-stats-item flex items-center gap-[4px] text-neutral-500">
                      <Icon width={16} height={16} weight="fill" />
                      <span className="font-sans-paragraph text-xs leading-5  font-medium">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div> */
