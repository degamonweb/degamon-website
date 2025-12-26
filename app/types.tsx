import type { Icon } from "@phosphor-icons/react";

export type WorldsElementType = {
  name: string;
  description: string;
  icon: Icon;
  bgClassName: string;
  borderClassName: string;
  textLabelClassName: string;
};

export type DegamonWorldCardType = {
  icon: Icon;
  title: string;
  label: string;
  isDisabled: boolean;
};

export interface Degamon {
  number: number;
  image?: string;
  cardImage?: string;
  name: string;
  mainElement: string;
  additionalElement: string;
  category: string;
  region: string;
  weight: string;
  height: string;
  weaknessElement: string[];
  creator: string;
  releaseVersion: number;
  description: string;
}

export type MonsterElementName =
  | "fire"
  | "water"
  | "grass"
  | "lightning"
  | "darkness"
  | "psychic"
  | "colorless"
  | "steel"
  | "ground"
  | "";
