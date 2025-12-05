"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LeafIcon, LightningIcon } from "@phosphor-icons/react";
import Link from "next/link";

// Data monster tiruan untuk demonstrasi
const monsters = [
  { id: 1, name: "Lumery1", likes: 100, label: "Segera Hadir", tag: "#0001" },
  { id: 2, name: "Lumery2", likes: 100, label: "Baru", tag: "#0001" },
  { id: 3, name: "Lumery3", likes: 100, label: "Baru", tag: "#0001" },
  { id: 4, name: "Lumery4", likes: 100, label: null, tag: "#0001" },
  { id: 5, name: "Lumery5", likes: 100, label: null, tag: "#0001" },
  { id: 6, name: "Lumery6", likes: 100, label: null, tag: "#0001" },
  { id: 7, name: "Lumery7", likes: 100, label: null, tag: "#0001" },
  { id: 8, name: "Lumery8", likes: 100, label: null, tag: "#0001" },
  { id: 9, name: "Lumery9", likes: 100, label: null, tag: "#0001" },
  { id: 10, name: "Lumery10", likes: 100, label: null, tag: "#0001" },
  { id: 11, name: "Lumery11", likes: 100, label: null, tag: "#0001" },
  { id: 12, name: "Lumery12", likes: 100, label: null, tag: "#0001" },
  { id: 13, name: "Lumery13", likes: 100, label: null, tag: "#0001" },
  { id: 14, name: "Lumery14", likes: 100, label: null, tag: "#0001" },
  { id: 15, name: "Lumery15", likes: 100, label: null, tag: "#0001" },
  { id: 16, name: "Lumery16", likes: 100, label: null, tag: "#0001" },
];

type CardsProps = { query: string; currentPage: number };

export default function Cards({ query, currentPage }: CardsProps) {
  const maxPreviewCard = 8;

  const filteredMonsters = query
    ? monsters.filter((monster) => {
        return monster.name.includes(query);
      })
    : monsters;

  return (
    <div className="monster-cards grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px] lg:gap-[10px] mb-[30px]">
      {filteredMonsters.slice(0, maxPreviewCard).map((monster, i) => {
        const monsterId = "000" + String(i + 1);
        return (
          <Link
            href={`/degalog/${monsterId}`}
            key={monster.id}
            className="monster-card bg-white rounded-[16px] shadow-card overflow-hidden flex flex-col group p-[10px] md:p-[20px] gap-[20px] w-full hover:scale-105 transition-transform">
            <div className="monster-card-image relative bg-neutral-100 aspect-square w-full">
              <Image
                src="/assets/lumery1.png"
                alt={monster.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-[12px]"
              />
            </div>
            <div className="monster-card-details p-spacing-4 flex flex-col gap-[16px] flex-grow">
              <div className="monster-card-top-details flex flex-col gap-[5px]">
                <div className="monster-tag-label-container flex justify-between flex-wrap gap-[10px]">
                  <div className="monster-tag px-[10px] py-[4px] rounded-[4px] font-sans-paragraph text-xs leading-4 bg-black text-white">
                    {monster.tag}
                  </div>
                  {monster.label && (
                    <div className="monster-label px-[10px] py-[4px] rounded-[4px] font-sans-paragraph text-xs leading-4 bg-red-500 text-white">
                      {monster.label}
                    </div>
                  )}
                </div>
                <div className="monster-name font-sans-paragraph text-[24px] leading-8 font-bold text-black">
                  {monster.name}
                </div>
              </div>
              <div className="monster-card-element">
                <div className="flex flex-col gap-[10px]">
                  <div className="monster-card-element-title font-sans-paragraph text-xs leading-4 font-medium text-black">
                    Elemen
                  </div>
                  <div className="flex gap-[10px]">
                    <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-grassElementLabel-bgColorTrasnparent/30 border border-grassElement-color">
                      <LeafIcon className="w-[16px] h-[16px] text-grassElement-color" />
                      <span className="hidden md:inline font-sans-paragraph text-xs leading-4 text-grassElement-color font-medium">
                        Tumbuhan
                      </span>
                    </div>
                    <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-lightningElementLabel-bgColorTrasnparent/30 border border-lightningElement-color">
                      <LightningIcon className="w-[16px] h-[16px] text-lightningElement-color" />
                      <span className="hidden md:inline font-sans-paragraph text-xs leading-4 text-lightningElement-color font-medium">
                        Listrik
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
