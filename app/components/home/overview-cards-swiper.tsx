"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import cardImage from "./koalidra-card.png";
import Image from "next/image";

export default function OverviewCardsSwiper() {
  return (
    <div className="w-full py-10">
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        initialSlide={7}
        coverflowEffect={{
          rotate: 0,
          stretch: -20,
          depth: 100,
          modifier: 2.5,
        }}
        pagination={{
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: true,
          dynamicMainBullets: 1,
        }}
        modules={[EffectCoverflow, Pagination]}
        className="swiper_container">
        {Array(15)
          .fill(null)
          .map((_, i) => (
            <SwiperSlide
              key={i}
              className="bg-red-200 flex items-center justify-center text-white text-xl font-bold rounded-2xl">
              <Image src={cardImage} alt="" className="mx-auto w-full h-auto" />
            </SwiperSlide>
          ))}

        <div className="slider-controller pt-10">
          <div className="swiper-pagination"></div>
        </div>
      </Swiper>
    </div>
  );
}
