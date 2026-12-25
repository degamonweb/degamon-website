import type { MonsterWithDetails } from "@/app/types";
import { getDefaultElementProps } from "@/lib/elementUtils";
import { capitalize } from "@/lib/utils";
import { MonsterElementName } from "@/types";
import { ELEMENT_LABELS, type ElementKey } from "../../ui/degamon-badge";

type MonsterDetailsProps = {
  monster: MonsterWithDetails;
};

export default function MonsterDetails({ monster }: MonsterDetailsProps) {
  const elementsValue = [monster.element, monster.additionalElement]
    .filter((element) => !!element)
    .map((element) => ELEMENT_LABELS[element.name as ElementKey])
    .join(", ");

  const weaknessesValue = monster.weaknesses
    .map((weakness) => ELEMENT_LABELS[weakness.name as ElementKey])
    .join(", ");

  const fallbackValue = "(Tidak Diketahui)";

  const tableLeft = [
    { attr: "Nama Monster", value: monster.name },
    { attr: "Elemen", value: elementsValue },
    { attr: "Kategori", value: capitalize(monster.category ?? fallbackValue) },
    {
      attr: "Berat",
      value: monster.weight ? `${monster.weight} Kg` : fallbackValue,
    },
    {
      attr: "Tinggi",
      value: monster.height ? `${monster.height} Cm` : fallbackValue,
    },
  ];

  const tableRight = [
    { attr: "Jenis Kelamin", value: fallbackValue },
    { attr: "Kelemahan", value: weaknessesValue },
    { attr: "Region", value: capitalize(monster.region ?? fallbackValue) },
    { attr: "Creator", value: monster.creator.name },
    {
      attr: "Dirilis pada Versi",
      value: monster.releaseVersion ?? fallbackValue,
    },
  ];

  const mainTheme = getDefaultElementProps(
    monster.element.name as MonsterElementName
  );
  const bgColorClass = mainTheme?.bgColorClass || "bg-gray-200";
  const textColorClass = mainTheme?.textColorClass || "text-black";

  return (
    <div
      className={`monster-details flex flex-col gap-[20px] p-[20px] md:p-[40px] rounded-[24px] ${bgColorClass} text-white mb-[40px] md:mb-[50px]`}>
      <div className="monster-details-top flex flex-col gap-[20px]">
        <div className="monster-details-top-title font-sans-paragraph font-bold text-2xl leading-8">
          Rincian
        </div>
        <div className="horizontal-bar w-full h-[1px] bg-white"></div>
      </div>
      <div className="monster-details-content flex flex-wrap flex-col md:flex-row md:justify-between gap-[20px]">
        <div className="monster-details-left flex flex-col gap-[20px] lg:gap-[24px] w-full md:w-fit">
          {tableLeft.map((row, i) => (
            <div key={i} className="flex justify-between gap-[20px]">
              <div
                className={`w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-bold text-xs md:text-base leading-4 md:leading-6 text-white`}>
                {row.attr}
              </div>
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
        <div className="monster-details-right flex flex-col gap-[20px] lg:gap-[24px] w-full md:w-fit">
          {tableRight.map((row, i) => (
            <div key={i} className="flex justify-between gap-[20px]">
              <div
                className={`w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-bold text-xs md:text-base leading-4 md:leading-6 text-white`}>
                {row.attr}
              </div>
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
