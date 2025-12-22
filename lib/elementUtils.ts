import {
  DropIcon,
  FireIcon,
  LeafIcon,
  LightningIcon,
  Icon, // Icon type for consistency
  MoonStarsIcon, // For Darkness
  SparkleIcon, // For Psychic
  CirclesFourIcon, // For Colorless
  GearSixIcon, // For Steel
  MountainsIcon, // For Ground
} from "@phosphor-icons/react";

interface ElementProps {
  icon: Icon;
  bgColorClass: string;
  textColorClass: string;
  borderColorClass: string;
  label?: string; // Optional label for display
}

export const getElementProps = (elementName: string): ElementProps | null => {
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
    case "phychic": // Handle common typo from degamonData
      return {
        icon: SparkleIcon,
        bgColorClass: "bg-psychicElementLabel-bgColorTrasnparent",
        textColorClass: "text-psychicElement-color",
        borderColorClass: "border-psychicElement-color",
        label: "Psikis",
      };
    case "colorless":
    case "colorles": // Handle common typo from degamonData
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
