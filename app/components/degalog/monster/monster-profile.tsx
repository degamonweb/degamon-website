import { Degamon } from "@/app/types";
import { getElementProps, getSolidElementProps } from "@/lib/elementUtils";
import { formatMonsterNumber } from "@/lib/utils";
import { MonsterElementName } from "@/types";
import { LeafIcon, LightningIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

export function WorldsElementLabel({
  icon,
  bgColorClass,
  borderColorClass,
}: {
  icon: React.ReactNode;
  bgColorClass: string;
  borderColorClass: string;
}) {
  return (
    <div
      className={`worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] ${bgColorClass} border ${borderColorClass}`}>
      {icon}
    </div>
  );
}

export default function MonsterProfile({
  tags,
  monster,
}: {
  tags: string[];
  monster: Degamon;
}) {
  const mainElement = getSolidElementProps(
    monster.mainElement as MonsterElementName
  );
  const additionalElement = getSolidElementProps(
    monster.additionalElement as MonsterElementName
  );

  return (
    <div className="flex flex-col gap-[20px] mb-[40px] md:mb-[50px]">
      <div className="monster-profile-top flex items-center gap-[10px]">
        <div className="monster-avatar-container relative w-[100px] h-[100px]">
          <div className="monster-labels-container absolute top-0 right-0 translate-x-3/4 -translate-y-1/2 z-10 flex gap-[4px] md:gap-[5px]">
            {mainElement && (
              <WorldsElementLabel
                icon={
                  <mainElement.icon
                    className={`w-[14px] md:w-[16px] h-[14px] md:h-[16px] ${mainElement.textColorClass}`}
                  />
                }
                bgColorClass={mainElement.bgColorClass}
                borderColorClass={mainElement.borderColorClass}
              />
            )}
            {additionalElement && (
              <WorldsElementLabel
                icon={
                  <additionalElement.icon
                    className={`w-[14px] md:w-[16px] h-[14px] md:h-[16px] ${additionalElement.textColorClass}`}
                  />
                }
                bgColorClass={additionalElement.bgColorClass}
                borderColorClass={additionalElement.borderColorClass}
              />
            )}
          </div>
          <Image
            src={monster.image || ""}
            alt=""
            fill
            className="monster-avatar rounded-[8px] bg-linear-to-b from-lightningElement-color to-[#95721B]"
          />
        </div>
        <div className="monster-name-tag flex items-center gap-[10px]">
          <div className="monster-name font-sans-headline font-medium text-[38px] md:text-[50px] leading-12.5 text-lightningElement-color">
            {monster.name}
          </div>
          <div className="monster-main-tag px-[10px] py-[2px] bg-lightningElement-color rounded-[4px] font-sans-paragraph font-medium text-lg leading-7 text-white">
            {formatMonsterNumber(monster.number)}
          </div>
        </div>
      </div>
      <div className="monster-tags flex flex-wrap gap-[10px]">
        {tags.map((tag, i) => (
          <div
            key={i}
            className="monster-tag px-[20px] py-[6px] rounded-[6px] bg-black/10 font-sans-paragraph font-medium text-xs leading-4 text-gray-500">
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}
