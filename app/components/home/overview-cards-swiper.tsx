"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Virtual } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/virtual";

import HoloCard from "./holo-card";
import NoMonsterFound from "./no-monster-found";
import { MonsterRarity, MonsterWithDetails } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";

export default function OverviewCardsSwiper({
  monsters,
}: {
  monsters: MonsterWithDetails[];
}) {
  // const { width } = useWindowSize();
  // const slidesPerView = width && width >= 768 ? 3 : 1;
  const initialSlideIndex = 0;
  const hiddenMonsters: MonsterWithDetails[] = [];

  const withoutHiddenMonsters = monsters.filter((monster) => {
    if (!hiddenMonsterNames.includes(monster.name)) {
      return true;
    }
    hiddenMonsters.push(monster);
    return false;
  });

  const sortedWithoutHiddenMonsters = withoutHiddenMonsters.toSorted((a, b) => {
    return parseInt(a.number) - parseInt(b.number);
  });

  const sortedMonsters: MonsterWithDetails[] = [
    ...hiddenMonsters,
    ...sortedWithoutHiddenMonsters,
  ];

  return (
    <div className="w-full py-10 flex justify-center overflow-hidden">
      <div className="w-[250%] md:w-full">
        {monsters.length > 0 ? (
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={3}
            initialSlide={initialSlideIndex}
            spaceBetween={50}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 200,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={{
              el: ".swiper-pagination",
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 1,
            }}
            modules={[EffectCoverflow, Pagination, Virtual]}
            virtual
            className="swiper_container overview-cards-swiper">
            {sortedMonsters.map((monster, i) => (
              <SwiperSlide
                key={monster.id || i}
                virtualIndex={i}
                className="flex items-center justify-center rounded-2xl">
                <HoloCard
                  src={monster.cardImage ?? ""}
                  rarity={monster.rarity as MonsterRarity}
                  width={300}
                  height={300}
                  alt={monster.name}
                  className="w-full h-auto"
                />
              </SwiperSlide>
            ))}
            <div className="slider-controller pt-10">
              <div className="swiper-pagination"></div>
            </div>
          </Swiper>
        ) : (
          <NoMonsterFound />
        )}
      </div>
    </div>
  );
}
