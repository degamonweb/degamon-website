"use client";

import { elements } from "@/generated/prisma/browser";
import { MonsterElementName } from "@/types";
import { capitalize } from "@mui/material";
import {
  CircleDashedIcon,
  DropIcon,
  EyeIcon,
  FireIcon,
  GearSixIcon,
  LeafIcon,
  LightningIcon,
  MoonStarsIcon,
  MountainsIcon,
  type Icon,
} from "@phosphor-icons/react";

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
  icon: Icon;
};

const worldsElements: WorldElement[] = [
  {
    name: "Api",
    elementName: "fire",
    description:
      "Elemen yang mewakili semangat, keberanian, dan kekuatan yang meledak-ledak. Mereka yang memiliki elemen ini tak kenal takut menghadapi tantangan.",
    icon: FireIcon,
  },
  {
    name: "Tanah",
    elementName: "ground",
    description:
      "Kokoh dan stabil. Elemen tanah menghadirkan kekuatan fisik luar biasa dan daya tahan terhadap berbagai tekanan.",
    icon: MountainsIcon,
  },
  {
    name: "Air",
    elementName: "water",
    description:
      "Tenang namun kuat, elemen air melambangkan fleksibilitas dan ketahanan. Cocok untuk karakter yang luwes dan cerdik menghadapi rintangan.",
    icon: DropIcon,
  },
  {
    name: "Listrik",
    elementName: "lightning",
    description:
      "Cepat, gesit, dan tak terduga. Elemen listrik membawa energi luar biasa dan refleks tajam yang sulit ditandingi.",
    icon: LightningIcon,
  },
  {
    name: "Netral",
    elementName: "colorless",
    description:
      "Unik dan tak terikat satu kekuatan. Elemen netral melambangkan potensi bebas, adaptif, dan kreatif dalam strategi.",
    icon: CircleDashedIcon,
  },
  {
    name: "Tumbuhan",
    elementName: "grass",
    description:
      "Simbol pertumbuhan dan keseimbangan alam. Elemen daun erat dengan pemulihan, strategi, dan ketahanan jangka panjang.",
    icon: LeafIcon,
  },
  {
    name: "Kegelapan",
    elementName: "darkness",
    description:
      "Misterius dan penuh rahasia. Elemen ini bermain dalam bayangan dan ilusi untuk mengecoh lawan dengan cerdas.",
    icon: MoonStarsIcon,
  },
  {
    name: "Baja",
    elementName: "steel",
    description:
      "Keras dan dingin, elemen baja memberikan perlindungan kuat dan serangan tajam penuh presisi.",
    icon: GearSixIcon,
  },
  {
    name: "Psikis",
    elementName: "psychic",
    description:
      "Didorong oleh kekuatan pikiran dan perasaan. Elemen psikis unggul dalam serangan mental dan pengaruh terhadap musuh.",
    icon: EyeIcon,
  },
];

const cardTWStyles = {
  fire: {
    bgColor: `bg-fireElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-fireElement-color`,
    textColor: `text-fireElement-color`,
    hover: {
      bgColor: `hover:bg-fireElementLabel-bgColorSolid`,
    },
  },
  ground: {
    bgColor: `bg-groundElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-groundElement-color`,
    textColor: `text-groundElement-color`,
    hover: {
      bgColor: `hover:bg-groundElementLabel-bgColorSolid`,
    },
  },
  water: {
    bgColor: `bg-waterElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-waterElement-color`,
    textColor: `text-waterElement-color`,
    hover: {
      bgColor: `hover:bg-waterElementLabel-bgColorSolid`,
    },
  },
  lightning: {
    bgColor: `bg-lightningElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-lightningElement-color`,
    textColor: `text-lightningElement-color`,
    hover: {
      bgColor: `hover:bg-lightningElementLabel-bgColorSolid`,
    },
  },
  colorless: {
    bgColor: `bg-colorlessElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-colorlessElement-color`,
    textColor: `text-colorlessElement-color`,
    hover: {
      bgColor: `hover:bg-colorlessElementLabel-bgColorSolid`,
    },
  },
  grass: {
    bgColor: `bg-grassElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-grassElement-color`,
    textColor: `text-grassElement-color`,
    hover: {
      bgColor: `hover:bg-grassElementLabel-bgColorSolid`,
    },
  },
  darkness: {
    bgColor: `bg-darknessElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-darknessElement-color`,
    textColor: `text-darknessElement-color`,
    hover: {
      bgColor: `hover:bg-darknessElementLabel-bgColorSolid`,
    },
  },
  steel: {
    bgColor: `bg-steelElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-steelElement-color`,
    textColor: `text-steelElement-color`,
    hover: {
      bgColor: `hover:bg-steelElementLabel-bgColorSolid`,
    },
  },
  psychic: {
    bgColor: `bg-psychicElementLabel-bgColorTrasnparent/30`,
    borderColor: `border-psychicElement-color`,
    textColor: `text-psychicElement-color`,
    hover: {
      bgColor: `hover:bg-psychicElementLabel-bgColorSolid`,
    },
  },
};

export default function WorldsElements({ elements }: { elements: elements[] }) {
  {
    /* TODO: Tambahkan efek dropdown deskripsi ketika elemen di-hover */
  }

  return (
    <div className="worlds-elements-grid grid grid-cols-1 md:grid-cols-3 gap-[20px] max-w-[1100px]">
      {elements.map((el) => {
        const Icon = worldsElements.find((worldEl) => {
          console.log("worldEl", "el", worldEl, el);
          return worldEl.elementName.toLowerCase() === el.name.toLowerCase();
        })?.icon;
        console.log("Icon", Icon);
        const twStyle = cardTWStyles[el.name as MonsterElementName];
        return (
          <div
            key={el.name}
            className={`worlds-element-card flex flex-col gap-[20px] lg:gap-[10px] p-[20px] rounded-[12px] border-[1px] transition-colors ${twStyle.bgColor} ${twStyle.borderColor} ${twStyle.hover.bgColor}`}>
            {/* Label */}
            <div
              className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] border-[1px] ${twStyle.bgColor} ${twStyle.borderColor}`}>
              {Icon && (
                <Icon
                  width={16}
                  height={16}
                  className={`${twStyle.textColor}`}
                />
              )}
              <span
                className={`font-sans-paragraph text-xs leading-4 ${twStyle.textColor}`}>
                {capitalize(el.indonesian_name)}
              </span>
            </div>
            {/* Description */}
            <div className="worlds-element-description font-sans-paragraph font-normal text-sm leading-5 text-neutral-500">
              {el.description}
            </div>
          </div>
        );
      })}
    </div>
  );
}
