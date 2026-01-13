"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HeartIcon, LeafIcon, LightningIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { MonsterElementName } from "@/types";
import { Degamon, MonsterWithDetails } from "@/app/types";
import { degamonData } from "@/lib/degamonData";
import { formatMonsterNumber } from "@/lib/utils";
import { MonsterElement, MonsterWeaknessElement } from "../monster-element";
import { sendSelectMonsterEvent } from "@/lib/ga";

// Data monster tiruan untuk demonstrasi
// const monsters = [
//   { id: 1, name: "Lumery1", likes: 100, label: "Segera Hadir", tag: "#0001" },
//   { id: 2, name: "Lumery2", likes: 100, label: "Baru", tag: "#0001" },
//   { id: 3, name: "Lumery3", likes: 100, label: "Baru", tag: "#0001" },
//   { id: 4, name: "Lumery4", likes: 100, label: null, tag: "#0001" },
//   { id: 5, name: "Lumery5", likes: 100, label: null, tag: "#0001" },
//   { id: 6, name: "Lumery6", likes: 100, label: null, tag: "#0001" },
//   { id: 7, name: "Lumery7", likes: 100, label: null, tag: "#0001" },
//   { id: 8, name: "Lumery8", likes: 100, label: null, tag: "#0001" },
//   { id: 9, name: "Lumery9", likes: 100, label: null, tag: "#0001" },
//   { id: 10, name: "Lumery10", likes: 100, label: null, tag: "#0001" },
//   { id: 11, name: "Lumery11", likes: 100, label: null, tag: "#0001" },
//   { id: 12, name: "Lumery12", likes: 100, label: null, tag: "#0001" },
//   { id: 13, name: "Lumery13", likes: 100, label: null, tag: "#0001" },
//   { id: 14, name: "Lumery14", likes: 100, label: null, tag: "#0001" },
//   { id: 15, name: "Lumery15", likes: 100, label: null, tag: "#0001" },
//   { id: 16, name: "Lumery16", likes: 100, label: null, tag: "#0001" },
// ];

type CardsProps = {
  query: string;
  currentPage: number;
  data: MonsterWithDetails[];
};

export default function Cards({ query, currentPage, data }: CardsProps) {
  const maxPreviewCard = 8;

  // console.log("data", data);

  // const filteredMonsters = query
  //   ? monsters.filter((monster) => {
  //       return monster.name.includes(query);
  //     })
  //   : monsters;

  // const formatMonsterNumber = (num: number) => String(num).padStart(4, "0");

  const handleCardClick = (monster: MonsterWithDetails) => {
    sendSelectMonsterEvent({
      monster_number: monster.number,
      monster_name: monster.name,
      source: "degalog",
    });
  };

  return (
    <div className="w-full flex flex-col gap-[30px]">
      <div className="monster-cards grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-[24px]">
        {data.map((monster, i) => {
          const monsterNumber = monster.number;
          return (
            <Link
              href={`/degalog/${monsterNumber}`}
              key={monsterNumber}
              className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[20px] gap-[20px] w-full hover:scale-105 active:scale-95 transition-all duration-300"
              onClick={() => handleCardClick(monster)}>
              <div className="monster-card-image relative bg-neutral-100 aspect-square w-full flex items-start justify-center rounded-[12px] overflow-hidden">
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
                      {monster.weaknesses.map((weakness, i) => (
                        <MonsterWeaknessElement
                          key={i}
                          // elementName={weakness.name as MonsterElementName}
                          element={weakness}
                        />
                      ))}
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
      {/* <div className="md:hidden view-more-wrapper flex justify-center">
            <button className="view-more-btn px-[16px] md:px-[18px] py-[10px] rounded-[6px] bg-red-500 text-white font-sans-paragraph font-medium text-xs md:text-[14px] leading-4 md:leading-5">
              Lihat Selengkapnya
            </button>
          </div> */}
    </div>
  );
}
