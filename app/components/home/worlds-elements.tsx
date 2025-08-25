"use client";
// TODO: Ubah menjadi server component

import type { WorldsElementType } from "@/app/types";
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
  SmileyIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

const worldsElements: WorldsElementType[] = [
  {
    name: "Api",
    description:
      "Elemen yang mewakili semangat, keberanian, dan kekuatan yang meledak-ledak. Mereka yang memiliki elemen ini tak kenal takut menghadapi tantangan.",
    bgClassName: "bg-fireElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-fireElement-color",
    textLabelClassName: "text-fireElement-color",
    icon: FireIcon,
  },
  {
    name: "Tanah",
    description:
      "Kokoh dan stabil. Elemen tanah menghadirkan kekuatan fisik luar biasa dan daya tahan terhadap berbagai tekanan.",
    bgClassName: "bg-groundElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-groundElement-color",
    textLabelClassName: "text-groundElement-color",
    icon: MountainsIcon,
  },
  {
    name: "Air",
    description:
      "Tenang namun kuat, elemen air melambangkan fleksibilitas dan ketahanan. Cocok untuk karakter yang luwes dan cerdik menghadapi rintangan.",
    bgClassName: "bg-waterElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-waterElement-color",
    textLabelClassName: "text-waterElement-color",
    icon: DropIcon,
  },
  {
    name: "Listrik",
    description:
      "Cepat, gesit, dan tak terduga. Elemen listrik membawa energi luar biasa dan refleks tajam yang sulit ditandingi.",
    bgClassName: "bg-lightningElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-lightningElement-color",
    textLabelClassName: "text-lightningElement-color",
    icon: LightningIcon,
  },
  {
    name: "Netral",
    description:
      "Unik dan tak terikat satu kekuatan. Elemen netral melambangkan potensi bebas, adaptif, dan kreatif dalam strategi.",
    bgClassName: "bg-colorlessElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-colorlessElement-color",
    textLabelClassName: "text-colorlessElement-color",
    icon: CircleDashedIcon,
  },
  {
    name: "Tumbuhan",
    description:
      "Simbol pertumbuhan dan keseimbangan alam. Elemen daun erat dengan pemulihan, strategi, dan ketahanan jangka panjang.",
    bgClassName: "bg-grassElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-grassElement-color",
    textLabelClassName: "text-grassElement-color",
    icon: LeafIcon,
  },
  {
    name: "Kegelapan",
    description:
      "Misterius dan penuh rahasia. Elemen ini bermain dalam bayangan dan ilusi untuk mengecoh lawan dengan cerdas.",
    bgClassName: "bg-darknessElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-darknessElement-color",
    textLabelClassName: "text-darknessElement-color",
    icon: MoonStarsIcon,
  },
  {
    name: "Baja",
    description:
      "Keras dan dingin, elemen baja memberikan perlindungan kuat dan serangan tajam penuh presisi.",
    bgClassName: "bg-steelElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-steelElement-color",
    textLabelClassName: "text-steelElement-color",
    icon: GearSixIcon,
  },
  {
    name: "Psikis",
    description:
      "Didorong oleh kekuatan pikiran dan perasaan. Elemen psikis unggul dalam serangan mental dan pengaruh terhadap musuh.",
    bgClassName: "bg-psychicElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-psychicElement-color",
    textLabelClassName: "text-psychicElement-color",
    icon: EyeIcon,
  },
  {
    name: "Lucu",
    description:
      "Di balik gayanya yang konyol, elemen lucu sering mengejutkan lawan dengan gerakan tak terduga dan taktis.",
    bgClassName: "bg-funnyElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-funnyElement-color",
    textLabelClassName: "text-funnyElement-color",
    icon: SmileyIcon,
  },
  {
    name: "",
    description: "",
    bgClassName: "",
    borderClassName: "",
    textLabelClassName: "",
    icon: SmileyIcon,
  },
  {
    name: "Berbahaya",
    description:
      "Elemen liar yang sulit dikendalikan. Penuh risiko tapi menyimpan kekuatan yang sangat destruktif jika digunakan dengan tepat.",
    bgClassName: "bg-dangerousElementLabel-bgColorTrasnparent/30",
    borderClassName: "border-dangerousElement-color",
    textLabelClassName: "text-dangerousElement-color",
    icon: WarningCircleIcon,
  },
];

export default function WorldsElements() {
  return (
    <div className="worlds-elements-grid grid grid-cols-3 gap-[20px] max-w-[1100px]">
      {worldsElements.map(
        (
          {
            name,
            description,
            bgClassName,
            borderClassName,
            textLabelClassName,
            icon: Icon,
          },
          i
        ) => {
          if (!name) {
            return <div key={i} />;
          }
          return (
            <div
              key={name}
              className={`worlds-element-card flex flex-col gap-[10px] p-[20px] rounded-[12px] ${bgClassName} border-[1px] ${borderClassName}`}>
              {/* Label */}
              <div
                className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] ${bgClassName} border-[1px] ${borderClassName}`}>
                <Icon
                  width={16}
                  height={16}
                  className={`${textLabelClassName}`}
                />
                <span
                  className={`font-sans-paragraph text-xs leading-4 ${textLabelClassName}`}>
                  {name}
                </span>
              </div>
              {/* Description */}
              <div className="worlds-element-description font-sans-paragraph font-normal text-sm leading-5 text-neutral-500">
                {description}
              </div>
            </div>
          );
        }
      )}
    </div>
  );
}
