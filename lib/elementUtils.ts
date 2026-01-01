import {
  DropIcon,
  FireIcon,
  LeafIcon,
  LightningIcon,
  MoonStarsIcon, // For Darkness
  SparkleIcon, // For Psychic
  CirclesFourIcon, // For Colorless
  GearSixIcon, // For Steel
  MountainsIcon, // For Ground
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { MonsterElementName } from "@/types";
import { elements as Element } from "@/generated/prisma/client";
import { MonsterIndoElementName } from "@/app/types";

interface ElementProps {
  icon: Icon;
  bgColorClass: string;
  textColorClass: string;
  borderColorClass: string;
  label?: string; // Optional label for display
}

// FIXME: Satukan semua fungsi menjadi satu kesatuan
export const getElementProps = (
  elementName: MonsterElementName
): ElementProps | null => {
  const normalizedElement = elementName.toLowerCase().trim();

  switch (normalizedElement) {
    case "fire":
      return {
        icon: FireIcon,
        bgColorClass: "bg-fireElementLabel-bgColorTrasnparent",
        textColorClass: "text-fireElement-color",
        borderColorClass: "border-fireElement-color",
        label: "Api",
      };
    case "water":
      return {
        icon: DropIcon,
        bgColorClass: "bg-waterElementLabel-bgColorTrasnparent",
        textColorClass: "text-waterElement-color",
        borderColorClass: "border-waterElement-color",
        label: "Air",
      };
    case "grass":
      return {
        icon: LeafIcon,
        bgColorClass: "bg-grassElementLabel-bgColorTrasnparent",
        textColorClass: "text-grassElement-color",
        borderColorClass: "border-grassElement-color",
        label: "Rumput",
      };
    case "lightning":
      return {
        icon: LightningIcon,
        bgColorClass: "bg-lightningElementLabel-bgColorTrasnparent",
        textColorClass: "text-lightningElement-color",
        borderColorClass: "border-lightningElement-color",
        label: "Listrik",
      };
    case "darkness":
      return {
        icon: MoonStarsIcon,
        bgColorClass: "bg-darknessElementLabel-bgColorTrasnparent",
        textColorClass: "text-darknessElement-color",
        borderColorClass: "border-darknessElement-color",
        label: "Kegelapan",
      };
    case "psychic":
      return {
        icon: SparkleIcon,
        bgColorClass: "bg-psychicElementLabel-bgColorTrasnparent",
        textColorClass: "text-psychicElement-color",
        borderColorClass: "border-psychicElement-color",
        label: "Psikis",
      };
    case "colorless":
      return {
        icon: CirclesFourIcon,
        bgColorClass: "bg-colorlessElementLabel-bgColorTrasnparent",
        textColorClass: "text-colorlessElement-color",
        borderColorClass: "border-colorlessElement-color",
        label: "Tanpa Warna",
      };
    case "steel":
      return {
        icon: GearSixIcon,
        bgColorClass: "bg-steelElementLabel-bgColorTrasnparent",
        textColorClass: "text-steelElement-color",
        borderColorClass: "border-steelElement-color",
        label: "Baja",
      };
    case "ground":
      return {
        icon: MountainsIcon,
        bgColorClass: "bg-groundElementLabel-bgColorTrasnparent",
        textColorClass: "text-groundElement-color",
        borderColorClass: "border-groundElement-color",
        label: "Tanah",
      };
    default:
      return null;
  }
};

export const getSolidElementProps = (
  elementName: MonsterElementName | null
): ElementProps | null => {
  const normalizedElement = elementName?.toLowerCase().trim();

  switch (normalizedElement) {
    case "fire":
      return {
        icon: FireIcon,
        bgColorClass: "bg-fireElementLabel-bgColorSolid",
        textColorClass: "text-fireElement-color",
        borderColorClass: "border-fireElement-color",
        label: "Api",
      };
    case "water":
      return {
        icon: DropIcon,
        bgColorClass: "bg-waterElementLabel-bgColorSolid",
        textColorClass: "text-waterElement-color",
        borderColorClass: "border-waterElement-color",
        label: "Air",
      };
    case "grass":
      return {
        icon: LeafIcon,
        bgColorClass: "bg-grassElementLabel-bgColorSolid",
        textColorClass: "text-grassElement-color",
        borderColorClass: "border-grassElement-color",
        label: "Rumput",
      };
    case "lightning":
      return {
        icon: LightningIcon,
        bgColorClass: "bg-lightningElementLabel-bgColorSolid",
        textColorClass: "text-lightningElement-color",
        borderColorClass: "border-lightningElement-color",
        label: "Listrik",
      };
    case "darkness":
      return {
        icon: MoonStarsIcon,
        bgColorClass: "bg-darknessElementLabel-bgColorSolid",
        textColorClass: "text-darknessElement-color",
        borderColorClass: "border-darknessElement-color",
        label: "Kegelapan",
      };
    case "psychic":
      return {
        icon: SparkleIcon,
        bgColorClass: "bg-psychicElementLabel-bgColorSolid",
        textColorClass: "text-psychicElement-color",
        borderColorClass: "border-psychicElement-color",
        label: "Psikis",
      };
    case "colorless":
      return {
        icon: CirclesFourIcon,
        bgColorClass: "bg-colorlessElementLabel-bgColorSolid",
        textColorClass: "text-colorlessElement-color",
        borderColorClass: "border-colorlessElement-color",
        label: "Tanpa Warna",
      };
    case "steel":
      return {
        icon: GearSixIcon,
        bgColorClass: "bg-steelElementLabel-bgColorSolid",
        textColorClass: "text-steelElement-color",
        borderColorClass: "border-steelElement-color",
        label: "Baja",
      };
    case "ground":
      return {
        icon: MountainsIcon,
        bgColorClass: "bg-groundElementLabel-bgColorSolid",
        textColorClass: "text-groundElement-color",
        borderColorClass: "border-groundElement-color",
        label: "Tanah",
      };
    default:
      return null;
  }
};

export const getDefaultElementProps = (
  elementName: MonsterElementName
): ElementProps | null => {
  const normalizedElement = elementName.toLowerCase().trim();

  switch (normalizedElement) {
    case "fire":
      return {
        icon: FireIcon,
        bgColorClass: "bg-fireElement-color",
        textColorClass: "text-fireElement-color",
        borderColorClass: "border-fireElement-color",
        label: "Api",
      };
    case "water":
      return {
        icon: DropIcon,
        bgColorClass: "bg-waterElement-color",
        textColorClass: "text-waterElement-color",
        borderColorClass: "border-waterElement-color",
        label: "Air",
      };
    case "grass":
      return {
        icon: LeafIcon,
        bgColorClass: "bg-grassElement-color",
        textColorClass: "text-grassElement-color",
        borderColorClass: "border-grassElement-color",
        label: "Rumput",
      };
    case "lightning":
      return {
        icon: LightningIcon,
        bgColorClass: "bg-lightningElement-color",
        textColorClass: "text-lightningElement-color",
        borderColorClass: "border-lightningElement-color",
        label: "Listrik",
      };
    case "darkness":
      return {
        icon: MoonStarsIcon,
        bgColorClass: "bg-darknessElement-color",
        textColorClass: "text-darknessElement-color",
        borderColorClass: "border-darknessElement-color",
        label: "Kegelapan",
      };
    case "psychic":
      return {
        icon: SparkleIcon,
        bgColorClass: "bg-psychicElement-color",
        textColorClass: "text-psychicElement-color",
        borderColorClass: "border-psychicElement-color",
        label: "Psikis",
      };
    case "colorless":
      return {
        icon: CirclesFourIcon,
        bgColorClass: "bg-colorlessElement-color",
        textColorClass: "text-colorlessElement-color",
        borderColorClass: "border-colorlessElement-color",
        label: "Tanpa Warna",
      };
    case "steel":
      return {
        icon: GearSixIcon,
        bgColorClass: "bg-steelElement-color",
        textColorClass: "text-steelElement-color",
        borderColorClass: "border-steelElement-color",
        label: "Baja",
      };
    case "ground":
      return {
        icon: MountainsIcon,
        bgColorClass: "bg-groundElement-color",
        textColorClass: "text-groundElement-color",
        borderColorClass: "border-groundElement-color",
        label: "Tanah",
      };
    default:
      return null;
  }
};

export const elementsDictionary: { [key: string]: MonsterElementName } = {
  api: "fire",
  air: "water",
  tumbuhan: "grass",
  tanah: "ground",
  kegelapan: "darkness",
  listrik: "lightning",
  netral: "colorless",
  baja: "steel",
  psikis: "psychic",
};

export const reverseElementsDictionary: { [key: string]: string } = {
  fire: "api",
  water: "air",
  grass: "tumbuhan",
  ground: "tanah",
  darkness: "kegelapan",
  lightning: "listrik",
  colorless: "netral",
  steel: "baja",
  psychic: "psikis",
};

export const translateElementName = (
  indoElementName: string,
  elements: Element[] | undefined
) => {
  const found = elements?.find((element) => {
    return element.indonesian_name === indoElementName.toLowerCase();
  });

  if (!found) {
    console.log("translateElementName: Element not found");
    return null;
  }

  return found.name;
};

export const reverseTranslateElementName = (
  elementName: string,
  elements: Element[] | undefined
) => {
  // console.log("reverseTranslateElementName elementName", elementName);
  const found = elements?.find((element) => {
    return element.name === elementName.toLowerCase();
  });

  if (!found) {
    console.log("reverseTranslateElementName: Element not found");
    return null;
  }

  return found.indonesian_name;
};
