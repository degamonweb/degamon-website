"use client";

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
} from "@phosphor-icons/react";

const worldsElements = [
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

export default function WorldsElements() {
  {
    /* TODO: Tambahkan efek dropdown deskripsi ketika elemen di-hover */
  }
  const getCardCN = (elementName: string) => {
    return {
      bgClassName: `bg-${elementName}ElementLabel-bgColorTrasnparent/30`,
      borderClassName: `border-${elementName}Element-color`,
      textLabelClassName: `text-${elementName}Element-color`,
    };
  };

  return (
    <div className="worlds-elements-grid grid grid-cols-1 md:grid-cols-3 gap-[20px] max-w-[1100px]">
      {worldsElements.map((el, i) => {
        const Icon = el.icon;
        const cardCN = getCardCN(el.elementName);
        return (
          <div
            key={el.name}
            className={`worlds-element-card flex flex-col gap-[20px] lg:gap-[10px] p-[20px] rounded-[12px] border-[1px] ${cardCN.bgClassName} ${cardCN.borderClassName}`}>
            {/* Label */}
            <div
              className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] border-[1px] ${cardCN.bgClassName} ${cardCN.borderClassName}`}>
              <Icon
                width={16}
                height={16}
                className={`${cardCN.textLabelClassName}`}
              />
              <span
                className={`font-sans-paragraph text-xs leading-4 ${cardCN.textLabelClassName}`}>
                {el.name}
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
