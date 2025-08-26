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

// Data monster tiruan untuk demonstrasi
const monsters = [
  { id: 1, name: "Lumery", likes: 100 },
  { id: 2, name: "Lumery", likes: 96 },
  { id: 3, name: "Lumery", likes: 80 },
];

export default function PopularDegamonCards() {
  return (
    <div className="monster-cards-wrapper">
      <div className="monster-cards-grid-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
        {monsters.map((monster) => (
          <div
            key={monster.id}
            // FIXME: Perbaiki shadow
            className="monster-card bg-white rounded-[16px] overflow-hidden flex flex-col group p-[16px] gap-[16px] border border-neutral-200 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="monster-card-image relative bg-neutral-100 aspect-square w-full rounded-[12px] overflow-hidden">
              <Image
                src="/assets/lumery2.png"
                alt={monster.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-[12px] right-[12px] flex items-start">
                <div className="monster-card-like-btn ml-auto bg-white/10 backdrop-blur-sm border border-neutral-200 rounded-[8px] px-[12px] py-[6px] flex items-center gap-[10px] text-[14px] text-white cursor-pointer">
                  <HeartIcon width={14} height={14} />
                  <span className="font-sans-paragraph">100</span>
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
        ))}
      </div>
    </div>
  );
}
