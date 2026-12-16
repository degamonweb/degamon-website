"use client";

import { elements } from "@/generated/prisma/browser";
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
    name: "Petir",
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
    name: "Alam",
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
    name: "Metal",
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

// Full class names so Tailwind can see them.
const boxStyles: Record<ElementName, { tag: string; fold: string }> = {
  fire: { tag: "bg-fireElement-color", fold: "bg-[#9a2f14]" },
  lightning: { tag: "bg-lightningElement-color", fold: "bg-[#b78600]" },
  water: { tag: "bg-waterElement-color", fold: "bg-[#0f5aa6]" },
  ground: { tag: "bg-groundElement-color", fold: "bg-[#432d26]" },
  darkness: { tag: "bg-darknessElement-color", fold: "bg-[#2c0c54]" },
  steel: { tag: "bg-steelElement-color", fold: "bg-[#3b4d55]" },
  grass: { tag: "bg-grassElement-color", fold: "bg-[#276029]" },
  psychic: { tag: "bg-psychicElement-color", fold: "bg-[#6c2c77]" },
  colorless: { tag: "bg-colorlessElement-color", fold: "bg-[#4a4a4a]" },
};

export default function WorldsElements({ elements }: { elements: elements[] }) {
  return (
    <div className="worlds-elements-grid grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full max-w-[1099px]">
      {elementOrder.map((name) => {
        const meta = worldsElements.find((w) => w.elementName === name)!;
        const Icon = meta.icon;
        const style = boxStyles[name];
        const description =
          elements.find((el) => el.name.toLowerCase() === name)?.description ||
          meta.description;
        return (
          <div
            key={name}
            className="worlds-element-card relative flex flex-col gap-[10px] rounded-[12px] bg-[#f8f9fa] px-[20px] pt-[60px] pb-[20px] shadow-[0_1px_3px_#0000001a,0_1px_2px_#0000000f]">
            {/* Ribbon label */}
            <span
              aria-hidden="true"
              className={`absolute left-[-9px] top-[40px] h-[10px] w-[9px] ${style.fold} [clip-path:polygon(0_0,100%_0,100%_100%)]`}
              style={{ top: 40 }}
            />
            <span
              className={`absolute left-[-9px] top-[16px] flex h-[24px] items-center gap-[4px] rounded-[4px] pl-[29px] pr-[10px] pt-[0px] font-label text-base leading-6 uppercase text-white ${style.tag}`}
              style={{ paddingLeft: 29 }}>
              <Icon size={16} weight="fill" className="shrink-0" />
              {meta.name}
            </span>
            <p className="font-sans-paragraph text-sm leading-5 text-neutral-500">
              {description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
