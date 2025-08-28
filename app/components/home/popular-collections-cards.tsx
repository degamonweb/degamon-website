// popular-degamon-cards.tsx
"use client";

import Image from "next/image";
import {
  DropIcon,
  FireIcon,
  HeartbeatIcon,
  HeartIcon,
  LeafIcon,
  LightningIcon,
  MagicWandIcon,
  ShieldIcon,
  ShieldStarIcon,
  SwordIcon,
  WindIcon,
} from "@phosphor-icons/react";

export default function PopularCollectionsCards() {
  return (
    <div className="collection-cards-wrapper">
      <div className="collection-cards-grid-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
        {Array(3)
          .fill(null)
          .map((_, i) => (
            <div
              key={i}
              className="collection-card flex flex-col gap-[20px] p-[20px] rounded-[16px] bg-white drop-shadow-xl">
              <div className="collection-card-top flex justify-between">
                {/* Profile */}
                <div className="profile items-center flex gap-[10px]">
                  <Image
                    src="/assets/nasywa-avatar.png"
                    width={60}
                    height={60}
                    alt=""
                    className="rounded-[8px] shrink-0"
                  />
                  <div className="profile-details flex flex-col gap-[2px]">
                    <div className="profile-collection-name font-sans-paragraph font-semibold text-[20px] leading-7 text-black">
                      Sketch Collection
                    </div>
                    <div className="profile-name font-sans-paragraph font-normal text-xs leading-4 text-neutral-500">
                      Nasywa Ramadhani Y.
                    </div>
                  </div>
                </div>
                {/* Like button */}
                <div className="pt-[6px]">
                  <div className="monster-card-like-btn bg-blue-500 rounded-[4px] px-[12px] py-[6px] flex items-center gap-[4px] text-[14px] text-white cursor-pointer">
                    <HeartIcon width={14} height={14} />
                    <span className="font-sans-paragraph text-xs leading-4">
                      100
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
                    objectFit="cover"
                    objectPosition="center"
                    className="rounded-[12px]"
                  />
                </div>
                <div className="grid grid-rows-2 gap-[10px]">
                  <div className="grid grid-cols-2 gap-[10px]">
                    <div className="relative h-full">
                      <Image
                        src="/assets/collection-card2.png"
                        alt=""
                        fill
                        objectFit="cover"
                        objectPosition="center"
                        className="rounded-[12px]"
                      />
                    </div>
                    <div className="relative h-full">
                      <Image
                        src="/assets/collection-card3.png"
                        alt=""
                        fill
                        objectFit="cover"
                        objectPosition="center"
                        className="rounded-[12px]"
                      />
                    </div>
                  </div>
                  <div className="relative h-full">
                    <Image
                      src="/assets/collection-card4.png"
                      alt=""
                      fill
                      objectFit="cover"
                      objectPosition="center"
                      className="rounded-[12px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
