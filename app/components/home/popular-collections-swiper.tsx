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
  HeartIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import type { Swiper as TSwiper } from "swiper";

// Data monster tiruan untuk demonstrasi
const collections = [
  {
    id: 1,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 2,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 3,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 4,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 5,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 6,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
  {
    id: 7,
    name: "Sketch Collection",
    owner: "Nasywa Ramadhani Y.",
    likes: 100,
  },
];

export default function PopularCollectionsSwiper({
  period,
}: {
  period: "season" | "month";
}) {
  const [swiperInstance, setSwiperInstance] = useState<TSwiper | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slidesPerView = 3;
  const maxActiveIndex = collections.length - slidesPerView;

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
        {collections.map((collection, i) => (
          <SwiperSlide key={i}>
            <div className="collection-card flex flex-col gap-[20px] p-[20px] rounded-[16px] bg-white shadow-card">
              <div className="collection-card-top flex justify-between">
                {/* Profile */}
                <div className="profile items-center flex gap-[10px]">
                  <Image
                    src="/assets/nasywa-avatar.png"
                    width={60}
                    height={60}
                    alt=""
                    sizes="60px"
                    className="rounded-[8px] shrink-0"
                  />
                  <div className="profile-details flex flex-col gap-[2px]">
                    <div className="profile-collection-name font-sans-paragraph font-semibold text-[20px] leading-7 text-black">
                      {collection.name}
                    </div>
                    <div className="profile-name font-sans-paragraph font-normal text-xs leading-4 text-neutral-500">
                      {collection.owner}
                    </div>
                  </div>
                </div>
                {/* Like button */}
                <div className="pt-[6px]">
                  <div className="monster-card-like-btn bg-blue-500 rounded-[4px] px-[12px] py-[6px] flex items-center gap-[4px] text-[14px] text-white cursor-pointer">
                    <HeartIcon width={14} height={14} />
                    <span className="font-sans-paragraph text-xs leading-4">
                      {collection.likes}
                    </span>
                  </div>
                </div>
              </div>
              <div className="collection-card-bottom aspect-[346.67/216.67] grid grid-cols-2 gap-[10px]">
                <div className="relative h-full flex">
                  <Image
                    src="/assets/collection-card1.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    className="image-cover image-center rounded-[12px]"
                  />
                </div>
                <div className="grid grid-rows-2 gap-[10px]">
                  <div className="grid grid-cols-2 gap-[10px]">
                    <div className="relative h-full">
                      <Image
                        src="/assets/collection-card2.png"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        className="image-cover image-center rounded-[12px]"
                      />
                    </div>
                    <div className="relative h-full">
                      <Image
                        src="/assets/collection-card3.png"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        className="image-cover image-center rounded-[12px]"
                      />
                    </div>
                  </div>
                  <div className="relative h-full">
                    <Image
                      src="/assets/collection-card4.png"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="image-cover image-center rounded-[12px]"
                    />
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
