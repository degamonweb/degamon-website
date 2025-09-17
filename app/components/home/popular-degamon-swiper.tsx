"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DropIcon,
  FireIcon,
  HeartIcon,
  LeafIcon,
  LightningIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import type { Swiper as TSwiper } from "swiper";

// Data monster tiruan untuk demonstrasi
const monsters = [
  { id: 1, name: "Lumery", likes: 100 },
  { id: 2, name: "Lumery", likes: 96 },
  { id: 3, name: "Lumery", likes: 90 },
  { id: 4, name: "Lumery", likes: 88 },
  { id: 5, name: "Lumery", likes: 49 },
  { id: 6, name: "Lumery", likes: 99 },
  { id: 7, name: "Lumery", likes: 69 },
];

export default function PopularDegamonSwiper({
  period,
}: {
  period: "season" | "month";
}) {
  const [swiperInstance, setSwiperInstance] = useState<TSwiper | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slidesPerView = 3;
  const maxActiveIndex = monsters.length - slidesPerView;

  const handleSwiperDidLoad = (swiper: TSwiper) => {
    setSwiperInstance(swiper);
  };

  const handleSlideChange = (swiper: TSwiper) => {
    setActiveIndex(swiper.activeIndex);
  };

  const handlePrev = () => {
    if (swiperInstance) swiperInstance.slidePrev();
  };

  const handleNext = () => {
    if (swiperInstance) swiperInstance.slideNext();
  };

  const handleBulletClick = (index: number) => {
    if (swiperInstance) swiperInstance.slideTo(index);
  };

  return (
    <div className="w-full py-10">
      <Swiper
        effect={"slide"}
        grabCursor={true}
        slidesPerView={slidesPerView}
        spaceBetween={20}
        onSwiper={handleSwiperDidLoad}
        onSlideChange={handleSlideChange}
        className="swiper_container">
        {monsters.map((monster, i) => (
          <SwiperSlide key={i}>
            <div
              key={monster.id}
              className="monster-card bg-white rounded-[16px] overflow-hidden flex flex-col group p-[16px] gap-[16px] shadow-card">
              <div className="monster-card-image relative bg-neutral-100 aspect-square w-full rounded-[12px] overflow-hidden">
                <Image
                  src="/assets/lumery2.png"
                  alt={monster.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-[12px] right-[12px] flex items-start">
                  <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[6px] flex items-center gap-[10px] text-[14px] text-white cursor-pointer">
                    <HeartIcon width={14} height={14} />
                    <span className="font-sans-paragraph">{monster.likes}</span>
                  </div>
                </div>
              </div>
              <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
                <div className="flex justify-between items-start">
                  <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                    {monster.name}
                  </div>
                  <div className="flex gap-[5px]">
                    {/* <LeafIcon width={16} height={16} weight="fill" />
                                <LightningIcon width={16} height={16} weight="fill" /> */}
                    <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-grassElementLabel-bgColorTrasnparent/30 text-grassElement-color border border-grassElement-color">
                      <LeafIcon width={16} height={16} />
                    </div>
                    <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-lightningElementLabel-bgColorTrasnparent/30 text-lightningElement-color border border-lightningElement-color">
                      <LightningIcon width={16} height={16} />
                    </div>
                  </div>
                </div>
                <div className="monster-card-illustrator">
                  <div className="flex flex-col">
                    <div className="monster-card-illustrator-title font-sans-paragraph text-[12px] leading-4 text-neutral-500">
                      Illustrator
                    </div>
                    <div className="monster-card-illustrator-name font-sans-paragraph text-[14px] leading-5 font-medium text-black">
                      Nasywa Ramadhani Y.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="chose-your-monster-slider-controller pt-10">
          {swiperInstance && (
            <div className="custom-swiper-pagination">
              <div className="flex items-center justify-center gap-[20px]">
                {activeIndex <= 0 ? (
                  <button
                    disabled
                    className={`pagination-left-btn text-red-300 cursor-not-allowed`}>
                    <ArrowLeftIcon width={24} height={24} weight="bold" />
                  </button>
                ) : (
                  <button
                    onClick={handlePrev}
                    className={`pagination-left-btn text-red-500 cursor-pointer`}>
                    <ArrowLeftIcon width={24} height={24} weight="bold" />
                  </button>
                )}
                <div className="pagination-dots-wrapper flex items-center gap-[8px]">
                  {Array(maxActiveIndex + 1)
                    .fill(null)
                    .map((_, i) =>
                      activeIndex === i ? (
                        <div
                          key={i}
                          onClick={() => handleBulletClick(i)}
                          className={`pagination-dot w-5 h-5 rounded-full border border-red-500 flex items-center justify-center p-[5px] cursor-pointer`}>
                          <div
                            className={`pagination-dot-core w-full h-full rounded-full bg-red-500 border border-red-500`}></div>
                        </div>
                      ) : (
                        <div
                          key={i}
                          onClick={() => handleBulletClick(i)}
                          className="pagination-dot w-5 h-5 rounded-full flex items-center justify-center p-[5px] cursor-pointer">
                          <div
                            className={`pagination-dot-core w-full h-full rounded-full border border-red-500`}></div>
                        </div>
                      )
                    )}
                </div>
                {activeIndex >= maxActiveIndex ? (
                  <button
                    disabled
                    className={`pagination-right-btn text-red-300 cursor-not-allowed`}>
                    <ArrowRightIcon width={24} height={24} weight="bold" />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className={`pagination-right-btn text-red-500 cursor-pointer`}>
                    <ArrowRightIcon width={24} height={24} weight="bold" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </Swiper>
    </div>
  );
}
