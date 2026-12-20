"use client";

import {
  ArchiveIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  BookOpenTextIcon,
  CalendarStarIcon,
  CompassRoseIcon,
  GameControllerIcon,
  MedalIcon,
  SketchLogoIcon,
  StorefrontIcon,
  SwordIcon,
} from "@phosphor-icons/react";
import type { DegamonWorldCardType } from "@/app/types";
import useWindowSize from "@/hooks/useWindowSize";
import { useLayoutEffect, useRef, useState } from "react";
import { DegamonButton } from "../ui/degamon-button";

const cards: DegamonWorldCardType[] = [
  {
    icon: BookOpenTextIcon,
    title: "Cerita Degamon",
    label: "Baru",
    isDisabled: false,
  },
  {
    icon: ArchiveIcon,
    title: "Koleksi Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SketchLogoIcon,
    title: "Kelangkaan Barang",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CompassRoseIcon,
    title: "Habitat Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: SwordIcon,
    title: "Arena Degamon",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: CalendarStarIcon,
    title: "Event Series",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: StorefrontIcon,
    title: "Perdagangan",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: GameControllerIcon,
    title: "Degamon Minigames",
    label: "Segera Hadir",
    isDisabled: true,
  },
  {
    icon: MedalIcon,
    title: "Lencana",
    label: "Segera Hadir",
    isDisabled: true,
  },
];

export default function DegamonWorldCards() {
  const { width } = useWindowSize();
  const [isSeeAll, setIsSeeAll] = useState(false);

  const buttonWrapRef = useRef<HTMLDivElement>(null);
  const anchorTop = useRef<number | null>(null);
  const firstRender = useRef(true);

  const handleSeeMore = () => {
    // Simpan posisi tombol di layar agar bisa dijaga setelah layout berubah.
    anchorTop.current =
      buttonWrapRef.current?.getBoundingClientRect().top ?? null;
    setIsSeeAll(!isSeeAll);
  };

  // Setelah tinggi grup berubah (pin dihitung ulang), jaga tombol tetap di posisi layar semula.
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const before = anchorTop.current;
    anchorTop.current = null;
    if (before === null) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const after = buttonWrapRef.current?.getBoundingClientRect().top;
        if (after === undefined) return;
        const diff = after - before;
        if (Math.abs(diff) > 1) window.scrollBy(0, diff);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isSeeAll]);

  return (
    <section className="degamon-world-cards flex flex-col gap-[24px] md:gap-[30px]">
      <div className="degamon-world-cards-grid-wrapper grid grid-cols-1 md:grid-cols-3 gap-[20px] md:gap-[40px]">
        {width &&
          cards.map((card, i) => {
            const Icon = card.icon;
            const bg = card.isDisabled ? "bg-red-200" : "bg-red-500";
            const text = card.isDisabled ? "text-red-200" : "text-red-500";
            const displayClassName =
              width < 768 && !isSeeAll && i >= 3 ? "hidden" : "flex";

            return (
              <div
                key={card.title}
                className={`degamon-world-card relative ${displayClassName} items-center h-[90px] px-[30px] md:px-[clamp(20px,3.2vw,30px)] rounded-[12px] bg-[#f8f9fa] border border-neutral-300`}>
                <div className="flex min-w-0 flex-1 items-center gap-[20px] md:gap-[clamp(12px,1.6vw,20px)]">
                  <div
                    className={`degamon-world-card-icon size-[30px] shrink-0 flex justify-center items-center rounded-[4px] ${bg}`}>
                    <Icon
                      width={18}
                      height={18}
                      weight="fill"
                      className="text-white"
                    />
                  </div>
                  <div
                    className={`degamon-world-card-text font-sans-paragraph font-semibold text-[20px] leading-7 ${text}`}>
                    {card.title}
                  </div>
                </div>
                <div
                  className={`absolute -top-[10.67px] -right-[10.67px] w-fit px-[10px] py-[8px] rounded-[4px] ${bg} font-sans-paragraph font-semibold text-xs leading-3 text-[#f8f9fa]`}>
                  {card.label}
                </div>
              </div>
            );
          })}
      </div>
      <div ref={buttonWrapRef} className="md:hidden view-more-wrapper flex justify-center">
        <DegamonButton
          type="button"
          onClick={handleSeeMore}
          hierarchy="primary"
          size="card"
          trailingIcon={
            isSeeAll ? (
              <ArrowUpIcon size={20} />
            ) : (
              <ArrowDownIcon size={20} />
            )
          }>
          {isSeeAll ? "Lihat Lebih Sedikit" : "Penasaran? Lihat yang lain"}
        </DegamonButton>
      </div>
    </section>
  );
}
