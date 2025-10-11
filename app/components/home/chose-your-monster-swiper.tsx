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
import { useEffect, useState } from "react";
import type { Swiper as TSwiper } from "swiper";
import { arrayToTwoRows } from "@/lib/arrays";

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

// FIXME: Refactor
export default function ChoseYourMonsterSwiper() {
  const [swiperInstance, setSwiperInstance] = useState<TSwiper | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(4);

  const monstersTwoRows = arrayToTwoRows(monsters);
  const maxActiveIndex = monstersTwoRows.length - slidesPerView;
  const maxActiveIndexMobile = monsters.length - slidesPerView;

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

  useEffect(() => {
    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);

    return () => {
      window.removeEventListener("resize", updateSlidesPerView);
    };
  }, []);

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
        {slidesPerView === 1 &&
          monsters.map((monster, i) => (
            <SwiperSlide key={i}>
              <div
                key={monster.id}
                className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[20px] gap-[20px] w-full">
                <div className="monster-card-image relative bg-neutral-100 aspect-square w-full">
                  <Image
                    src="/assets/lumery1.png"
                    alt={monster.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover rounded-[12px]"
                  />
                  <div className="absolute top-[10px] left-[10px] right-[10px] flex justify-between items-start">
                    {monster.label && (
                      <div className="monster-card-label font-sans-paragraph bg-red-500 text-white text-[12px] lg:text-[14px] font-medium leading-4 px-[12px] lg:px-[16px] py-[6px] lg:py-[10px] rounded-[8px]">
                        {monster.label}
                      </div>
                    )}
                    <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[4.5px] lg:py-[6px] flex items-center gap-[10px] text-[12px] lg:text-[14px] text-white cursor-pointer">
                      <HeartIcon width={14} height={14} />
                      <span className="font-sans-paragraph">
                        {monster.likes}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
                  <div className="flex justify-between items-start">
                    <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                      {monster.name}
                    </div>
                    <div className="flex gap-[5px]">
                      <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-grassElementLabel-bgColorTrasnparent/30 text-grassElement-color border border-grassElement-color">
                        <LeafIcon width={16} height={16} />
                      </div>
                      <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-lightningElementLabel-bgColorTrasnparent/30 text-lightningElement-color border border-lightningElement-color">
                        <LightningIcon width={16} height={16} />
                      </div>
                    </div>
                  </div>
                  {/* <div className="monster-card-stats flex flex-col gap-[10px]">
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
              </div> */}
                  <div className="monster-card-weaknesses">
                    <div className="flex flex-col gap-[10px]">
                      <div className="monster-card-weaknesses-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                        Kelemahan
                      </div>
                      <div className="flex gap-[10px]">
                        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-fireElementLabel-bgColorSolid">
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
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        {slidesPerView > 1 &&
          monstersTwoRows.map((monster, i) => (
            <SwiperSlide key={i}>
              <div className="flex flex-col items-center justify-center gap-[20px] rounded-2xl">
                {/* Top Card */}
                {monster?.top && (
                  <div
                    key={monster.top.id}
                    className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[20px] gap-[20px] w-full">
                    <div className="monster-card-image relative bg-neutral-100 aspect-square w-full">
                      <Image
                        src="/assets/lumery1.png"
                        alt={monster.top.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover rounded-[12px]"
                      />
                      <div className="absolute top-[10px] left-[10px] right-[10px] flex justify-between items-start">
                        {monster.top.label && (
                          <div className="monster-card-label font-sans-paragraph bg-red-500 text-white text-[12px] lg:text-[14px] font-medium leading-4 px-[12px] lg:px-[16px] py-[6px] lg:py-[10px] rounded-[8px]">
                            {monster.top.label}
                          </div>
                        )}
                        <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[4.5px] lg:py-[6px] flex items-center gap-[10px] text-[12px] lg:text-[14px] text-white cursor-pointer">
                          <HeartIcon width={14} height={14} />
                          <span className="font-sans-paragraph">
                            {monster.top.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
                      <div className="flex justify-between items-start">
                        <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                          {monster.top.name}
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
                      {/* <div className="monster-card-stats flex flex-col gap-[10px]">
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
              </div> */}
                      <div className="monster-card-weaknesses">
                        <div className="flex flex-col gap-[10px]">
                          <div className="monster-card-weaknesses-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                            Kelemahan
                          </div>
                          <div className="flex gap-[10px]">
                            <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-fireElementLabel-bgColorSolid">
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
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {/* Bottom Card */}
                {monster?.bottom && (
                  <div
                    key={monster.bottom.id}
                    className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[20px] gap-[20px] w-full">
                    <div className="monster-card-image relative bg-neutral-100 aspect-square w-full">
                      <Image
                        src="/assets/lumery1.png"
                        alt={monster.bottom.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover rounded-[12px]"
                      />
                      <div className="absolute top-[10px] left-[10px] right-[10px] flex justify-between items-start">
                        {monster.bottom.label && (
                          <div className="monster-card-label font-sans-paragraph bg-red-500 text-white text-[12px] lg:text-[14px] font-medium leading-4 px-[12px] lg:px-[16px] py-[6px] lg:py-[10px] rounded-[8px]">
                            {monster.bottom.label}
                          </div>
                        )}
                        <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[4.5px] lg:py-[6px] flex items-center gap-[10px] text-[12px] lg:text-[14px] text-white cursor-pointer">
                          <HeartIcon width={14} height={14} />
                          <span className="font-sans-paragraph">
                            {monster.bottom.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
                      <div className="flex justify-between items-start">
                        <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                          {monster.bottom.name}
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
                      {/* <div className="monster-card-stats flex flex-col gap-[10px]">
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
              </div> */}
                      <div className="monster-card-weaknesses">
                        <div className="flex flex-col gap-[10px]">
                          <div className="monster-card-weaknesses-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                            Kelemahan
                          </div>
                          <div className="flex gap-[10px]">
                            <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-fireElementLabel-bgColorSolid">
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
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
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
                {/* FIXME: Pagination dots tidak efektif untuk menampilkan banyak slide */}
                <div className="pagination-dots-wrapper flex items-center gap-[8px]">
                  {Array(
                    (slidesPerView > 1
                      ? maxActiveIndex
                      : maxActiveIndexMobile) + 1
                  )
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
                {activeIndex >=
                (slidesPerView > 1 ? maxActiveIndex : maxActiveIndexMobile) ? (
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
