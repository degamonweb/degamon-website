"use client";

import { Swiper, SwiperClass, SwiperRef, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import Image from "next/image";
import useWindowSize from "@/hooks/useWindowSize";
import { monsterCards } from "@/app/lib/data";
import HoloCard from "./holo-card";
import NoMonsterFound from "./no-monster-found";
import { MonsterWithDetails } from "@/app/types";
import { hiddenMonsterNames } from "@/lib/degamonData";
import { useEffect, useState } from "react";

export default function OverviewCardsSwiper({
  monsters,
}: {
  monsters: MonsterWithDetails[];
}) {
  // const { width } = useWindowSize();
  // const slidesPerView = width && width >= 768 ? 3 : 1;
  const initialSlideIndex = 3;
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex);
  const hiddenMonsters: MonsterWithDetails[] = [];

  // useEffect(() => {
  //   console.log("slideIndex", slideIndex);
  // }, [slideIndex]);

  const withoutHiddenMonsters = monsters.filter((monster) => {
    if (!hiddenMonsterNames.includes(monster.name)) {
      return true;
    }
    hiddenMonsters.push(monster);
    return false;
  });

  const sortedWithoutHiddenMonsters = withoutHiddenMonsters.toSorted((a, b) => {
    return parseInt(b.number) - parseInt(a.number);
  });

  const sortedMonsters: MonsterWithDetails[] = [
    ...hiddenMonsters,
    ...sortedWithoutHiddenMonsters,
  ];

  const handleSlideChange = (swiper: SwiperClass): void => {
    setSlideIndex(swiper.activeIndex);
  };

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
            onSlideChange={handleSlideChange}
            modules={[EffectCoverflow, Pagination]}
            className="swiper_container overview-cards-swiper">
            {sortedMonsters.map((monster, i) => (
              <SwiperSlide
                key={i}
                className="flex items-center justify-center rounded-2xl">
                <Image
                  src={monster.cardImage ?? ""}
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
