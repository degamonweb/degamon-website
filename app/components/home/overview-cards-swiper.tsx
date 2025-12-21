"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import Image from "next/image";
import useWindowSize from "@/hooks/useWindowSize";
import { MonsterCard } from "@/types";

const monsterCards: MonsterCard[] = [
  {
    id: "008",
    image: "/assets/monster-cards/008 Abyssaurus.webp",
    name: "Abyssaurus",
    elements: ["darkness", "lightning"],
    description: "",
    creator: "Heris",
    illustrator: "Heris",
  },
  {
    id: "011",
    image: "/assets/monster-cards/011 Aemond.webp",
    name: "Aemond",
    elements: ["colorless", "lightning"],
    description: "",
    creator: "FARIZQI",
    illustrator: "FARIZQI",
  },
  {
    id: "019",
    image: "/assets/monster-cards/019 Aisnix.webp",
    name: "Aisnix",
    elements: ["darkness", "water"],
    description: "",
    creator: "Tika",
    illustrator: "Tika",
  },
  // lanjutkan
];

export default function OverviewCardsSwiper() {
  // const { width } = useWindowSize();
  // const slidesPerView = width && width >= 768 ? 3 : 1;

  return (
    <div className="w-full py-10 flex justify-center overflow-hidden">
      <div className="w-[250%] md:w-full">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={3}
          initialSlide={0}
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
          modules={[EffectCoverflow, Pagination]}
          className="swiper_container overview-cards-swiper">
          {monsterCards.map((card, i) => (
            <SwiperSlide
              key={i}
              className="flex items-center justify-center rounded-2xl">
              <Image
                src={card.image}
                width={300}
                height={300}
                alt=""
                className="w-full h-auto"
              />
            </SwiperSlide>
          ))}
          <div className="slider-controller pt-10">
            <div className="swiper-pagination"></div>
          </div>
        </Swiper>
      </div>
    </div>
  );
}
