import {
  CircleDashedIcon,
  CompassRoseIcon,
  DropIcon,
  EyeIcon,
  FireIcon,
  GearSixIcon,
  HeartIcon,
  LeafIcon,
  LightningIcon,
  MoonStarsIcon,
  MountainsIcon,
} from "@phosphor-icons/react";
import { MonsterElementName } from "@/types";
import { elements as Element } from "@/generated/prisma/client";
import { capitalize } from "@/lib/utils";

export function MonsterElement({ element }: { element: Element }) {
  switch (element.name) {
    case "grass":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-grassElementLabel-bgColorTrasnparent/30 text-grassElement-color border border-grassElement-color">
          <LeafIcon width={16} height={16} />
        </div>
      );
    case "lightning":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-lightningElementLabel-bgColorTrasnparent/30 text-lightningElement-color border border-lightningElement-color">
          <LightningIcon width={16} height={16} />
        </div>
      );
    case "colorless":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-colorlessElementLabel-bgColorTrasnparent/30 text-colorlessElement-color border border-colorlessElement-color">
          <CircleDashedIcon width={16} height={16} />
        </div>
      );
    case "water":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-waterElementLabel-bgColorTrasnparent/30 text-waterElement-color border border-waterElement-color">
          <DropIcon width={16} height={16} />
        </div>
      );
    case "darkness":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-darknessElementLabel-bgColorTrasnparent/30 text-darknessElement-color border border-darknessElement-color">
          <MoonStarsIcon width={16} height={16} />
        </div>
      );
    case "fire":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-fireElementLabel-bgColorTrasnparent/30 text-fireElement-color border border-fireElement-color">
          <FireIcon width={16} height={16} />
        </div>
      );

    case "ground":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-groundElementLabel-bgColorTrasnparent/30 text-groundElement-color border border-groundElement-color">
          <MountainsIcon width={16} height={16} />
        </div>
      );
    case "psychic":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-psychicElementLabel-bgColorTrasnparent/30 text-psychicElement-color border border-psychicElement-color">
          <EyeIcon width={16} height={16} />
        </div>
      );
    case "steel":
      return (
        <div className="complete-label-element w-6 h-6 rounded-[4px] flex items-center justify-center bg-steelElementLabel-bgColorTrasnparent/30 text-steelElement-color border border-steelElement-color">
          <GearSixIcon width={16} height={16} />
        </div>
      );
    default:
      return <div className="complete-label-element w-6 h-6"></div>;
  }
}

export function MonsterWeaknessElement({ element }: { element: Element }) {
  const indonesianName = capitalize(element.indonesian_name);
  switch (element.name) {
    case "fire":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-fireElementLabel-bgColorSolid">
          <FireIcon width={16} height={16} className="text-fireElement-color" />
          <span className="font-sans-paragraph text-xs leading-4 text-fireElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "water":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-waterElementLabel-bgColorSolid">
          <DropIcon
            width={16}
            height={16}
            className="text-waterElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-waterElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "grass":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-grassElementLabel-bgColorSolid">
          <LeafIcon
            width={16}
            height={16}
            className="text-grassElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-grassElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "ground":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-groundElementLabel-bgColorSolid">
          <MountainsIcon
            width={16}
            height={16}
            className="text-groundElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-groundElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "psychic":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-psychicElementLabel-bgColorSolid">
          <EyeIcon
            width={16}
            height={16}
            className="text-psychicElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-psychicElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "steel":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-steelElementLabel-bgColorSolid">
          <GearSixIcon
            width={16}
            height={16}
            className="text-steelElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-steelElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "lightning":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-lightningElementLabel-bgColorSolid">
          <LightningIcon
            width={16}
            height={16}
            className="text-lightningElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-lightningElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "darkness":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-darknessElementLabel-bgColorSolid">
          <MoonStarsIcon
            width={16}
            height={16}
            className="text-darknessElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-darknessElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    case "colorless":
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-colorlessElementLabel-bgColorSolid">
          <CircleDashedIcon
            width={16}
            height={16}
            className="text-colorlessElement-color"
          />
          <span className="font-sans-paragraph text-xs leading-4 text-colorlessElement-color font-medium">
            {indonesianName}
          </span>
        </div>
      );
    default:
      return (
        <div className="worlds-element-label w-fit flex items-center gap-[5px] p-[10px] rounded-[6px] bg-neutral-200">
          <span className="font-sans-paragraph text-xs leading-4 text-neutral-500 font-medium">
            Tidak Diketahui
          </span>
        </div>
      );
  }
}
