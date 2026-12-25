"use client";

import { useEffect, useId, useRef } from "react";
import {
  AbyssElementIcon,
  FlameElementIcon,
  FlashElementIcon,
  GeoElementIcon,
  LiquidElementIcon,
  MetalElementIcon,
  MindElementIcon,
  NatureElementIcon,
  NeutralElementIcon,
  type ElementIconProps,
} from "../ui/element-icons";

type ElementName =
  | "fire"
  | "ground"
  | "water"
  | "lightning"
  | "colorless"
  | "grass"
  | "darkness"
  | "steel"
  | "psychic";

type WorldElement = {
  name: string;
  elementName: ElementName;
  description: string;
  icon: (props: ElementIconProps) => React.JSX.Element;
};

// Teks & ikon mengikuti Figma (khusus Beranda; deskripsi di database tidak dipakai).
const worldsElements: WorldElement[] = [
  {
    name: "Flame",
    elementName: "fire",
    description:
      "Mewakili semangat, keberanian, dan ledakan tenaga. Pas untuk Degamon yang agresif dan tak kenal gentar menghadapi tekanan.",
    icon: FlameElementIcon,
  },
  {
    name: "Geo",
    elementName: "ground",
    description:
      "Kokoh dan stabil seperti fondasi bumi. Elemen ini menghadirkan kekuatan fisik luar biasa serta daya tahan tinggi untuk menahan berbagai tekanan di arena.",
    icon: GeoElementIcon,
  },
  {
    name: "Liquid",
    elementName: "water",
    description:
      "Tenang di permukaan namun menyimpan tekanan kuat. Melambangkan fleksibilitas dan ketahanan—cocok untuk karakter luwes yang cerdik menembus celah.",
    icon: LiquidElementIcon,
  },
  {
    name: "Flash",
    elementName: "lightning",
    description:
      "Cepat, gesit, dan tak terduga. Elemen Flash membawa energi luar biasa dan refleks tajam yang sulit ditandingi.",
    icon: FlashElementIcon,
  },
  {
    name: "Neutral",
    elementName: "colorless",
    description:
      "Unik dan tak terikat satu kutub kekuatan. Melambangkan potensi bebas, adaptif, serta ruang kreativitas terluas dalam menyusun strategi.",
    icon: NeutralElementIcon,
  },
  {
    name: "Nature",
    elementName: "grass",
    description:
      "Simbol alam dan keseimbangan ekosistem Sindri. Erat dengan pemulihan, pengaturan ritme, serta ketahanan jangka panjang.",
    icon: NatureElementIcon,
  },
  {
    name: "Abyss",
    elementName: "darkness",
    description:
      "Misterius dan sarat rahasia dari kedalaman. Elemen ini bermain di bayangan dan ilusi untuk mengecoh lawan dengan strategi yang licin.",
    icon: AbyssElementIcon,
  },
  {
    name: "Metal",
    elementName: "steel",
    description:
      "Keras, dingin, dan terukur. Memberikan lapisan perlindungan solid sekaligus serangan tajam penuh presisi.",
    icon: MetalElementIcon,
  },
  {
    name: "Mind",
    elementName: "psychic",
    description:
      "Didorong oleh kekuatan pikiran dan perasaan yang terasah. Unggul dalam serangan mental, pembacaan gerak, serta memengaruhi konsentrasi lawan.",
    icon: MindElementIcon,
  },
];

const elementOrder: ElementName[] = [
  "fire",
  "lightning",
  "water",
  "ground",
  "darkness",
  "steel",
  "grass",
  "psychic",
  "colorless",
];

// Full class names so Tailwind can see them. `fold` is the mid colour of the
// ribbon's folded tail gradient (Figma: tag colour -> darker -> near black).
const boxStyles: Record<ElementName, { text: string; fold: string }> = {
  fire: { text: "text-fireElement-color", fold: "#b53518" },
  lightning: { text: "text-lightningElement-color", fold: "#b78600" },
  water: { text: "text-waterElement-color", fold: "#0f5aa6" },
  ground: { text: "text-groundElement-color", fold: "#432d26" },
  darkness: { text: "text-darknessElement-color", fold: "#2c0c54" },
  steel: { text: "text-steelElement-color", fold: "#3b4d55" },
  grass: { text: "text-grassElement-color", fold: "#276029" },
  psychic: { text: "text-psychicElement-color", fold: "#6c2c77" },
  colorless: { text: "text-colorlessElement-color", fold: "#4a4a4a" },
};

/** Ribbon label shape from Figma: rounded tag with a folded, shaded tail. */
function RibbonLabel({
  style,
  children,
}: {
  style: { text: string; fold: string };
  children: React.ReactNode;
}) {
  const gradientId = `ribbon-fold-${useId()}`;
  return (
    <span
      className={`ribbon-label absolute z-[1] left-[-9px] top-[13px] flex h-[45px] min-w-[93px] ${style.text}`}
    >
      <svg
        aria-hidden="true"
        width="16"
        height="45"
        viewBox="0 0 16 45"
        fill="none"
        className="absolute left-0 top-0 block overflow-visible"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="9"
            y1="28.5"
            x2="12.2744"
            y2="35.7765"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="0.5" stopColor={style.fold} />
            <stop offset="1" stopColor="#1d0701" />
          </linearGradient>
          <clipPath id={`${gradientId}-clip`}>
            <path d="M7.74373 4.32714C8.488 1.76357 10.8364 0 13.5058 0H16V31H15C11.6863 31 9 33.6863 9 37V45L1.47604 33.2961C0.538256 31.8373 0.27752 30.0441 0.761035 28.3787L7.74373 4.32714Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${gradientId}-clip)`}>
          <rect width="16" height="45" fill="currentColor" />
          <path d="M0 31H15.5L9 45L0 31Z" fill={`url(#${gradientId})`} />
        </g>
      </svg>
      <span
        aria-hidden="true"
        className="absolute left-[15px] right-0 top-0 h-[31px] rounded-r-[6px] bg-current"
      />
      <span className="relative flex h-[24px] items-center gap-[4px] self-start pl-[29px] pr-[10px] mt-[3px] font-label text-base leading-6 uppercase text-[#f8f9fa]">
        {children}
      </span>
    </span>
  );
}

// Vertical offset between stacked rows: the ribbon of every covered row stays
// visible (Figma "overviewElementSection" mobile: one ribbon every 60px).
const STACK_STEP = 60;
const STACK_BASE = 16;
const STACK_MIN_SCALE = 0.955;

/**
 * Mobile/tablet (<1024px): the cards are `position: sticky` (CSS) in rows - 1
 * card per row on mobile, 2 on tablet - and each row is covered by the next
 * one. Here the covered row shrinks slightly as the next row slides
 * over it (same effect as codecuy.my.id). Only transform/opacity change.
 */
function useStackedCards() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>(".worlds-element-card"),
    );
    const stacked = window.matchMedia("(max-width: 1023px)");
    const tablet = window.matchMedia("(min-width: 768px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    const clear = () => {
      for (const c of cards) {
        c.style.removeProperty("scale");
      }
    };
    const apply = () => {
      frame = 0;
      if (!stacked.matches || reduce.matches) {
        clear();
        return;
      }
      const cols = tablet.matches ? 2 : 1;
      const rows = Math.ceil(cards.length / cols);
      // Read all rects first, write styles after.
      const rects = cards.map((c) => c.getBoundingClientRect());
      for (let r = 0; r < rows; r++) {
        let p = 0;
        if (r < rows - 1) {
          const card = rects[r * cols];
          const next = rects[(r + 1) * cols];
          const stickTop = STACK_BASE + r * STACK_STEP;
          // 0 while the next row is still below this one, 1 once it sits on its
          // own stick position (STACK_STEP lower).
          const travel = card.height - STACK_STEP;
          p =
            travel > 0
              ? Math.min(
                  1,
                  Math.max(0, (stickTop + card.height - next.top) / travel),
                )
              : 0;
        }
        for (
          let i = r * cols;
          i < Math.min(cards.length, (r + 1) * cols);
          i++
        ) {
          cards[i].style.scale = String(1 - (1 - STACK_MIN_SCALE) * p);
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    stacked.addEventListener("change", schedule);
    tablet.addEventListener("change", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      stacked.removeEventListener("change", schedule);
      tablet.removeEventListener("change", schedule);
      reduce.removeEventListener("change", schedule);
      clear();
    };
  }, []);

  return gridRef;
}

export default function WorldsElements() {
  const gridRef = useStackedCards();
  return (
    <div
      ref={gridRef}
      className="worlds-elements-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] w-full max-w-[1099px]"
    >
      {elementOrder.map((name, index) => {
        const meta = worldsElements.find((w) => w.elementName === name)!;
        const Icon = meta.icon;
        const style = boxStyles[name];
        return (
          <div
            key={name}
            style={
              {
                "--r1": index,
                "--r2": Math.floor(index / 2),
              } as React.CSSProperties
            }
            className="worlds-element-card relative flex flex-col gap-[10px] origin-top max-lg:sticky max-lg:top-[calc(16px+var(--row)*60px)] [--row:var(--r1)] md:[--row:var(--r2)] rounded-[12px] bg-[#f8f9fa] px-[20px] pt-[60px] pb-[20px] shadow-[0_1px_3px_#0000001a,0_1px_2px_#0000000f]"
          >
            <RibbonLabel style={style}>
              <Icon size={16} className="shrink-0" />
              {meta.name}
            </RibbonLabel>
            <p className="font-sans-paragraph text-sm leading-5 text-neutral-500">
              {meta.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
