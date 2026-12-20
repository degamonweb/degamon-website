import { Prisma } from "@/generated/prisma/client";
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

export type MonsterElementName =
  | "fire"
  | "water"
  | "grass"
  | "lightning"
  | "darkness"
  | "psychic"
  | "colorless"
  | "steel"
  | "ground";

export type MonsterIndoElementName =
  | "api"
  | "air"
  | "tumbuhan"
  | "petir"
  | "kegelapan"
  | "psikis"
  | "netral"
  | "baja"
  | "tanah";

export interface Degamon {
  number: number;
  image?: string;
  cardImage?: string;
  name: string;
  mainElement: MonsterElementName;
  additionalElement: MonsterElementName | null;
  category: string;
  region: string;
  weight: string;
  height: string;
  weaknessElement: MonsterElementName[];
  creator: string;
  releaseVersion: number;
  description: string;
}

export type MonsterWithDetails = Prisma.monstersGetPayload<{
  include: {
    element: true;
    additionalElement: true;
    weaknesses: true;
    creator: true;
    illustrator: true;
  };
}>;

/**
 * Data monster untuk Beranda: sama seperti MonsterWithDetails, tetapi pencipta
 * dan ilustrator hanya membawa nama (mengecilkan payload hidrasi halaman).
 */
export type HomeMonster = Prisma.monstersGetPayload<{
  include: {
    element: true;
    additionalElement: true;
    weaknesses: true;
    creator: { select: { name: true } };
    illustrator: { select: { name: true } };
  };
}>;

export type MonsterRarity = "common" | "rare" | "limited";
export type ViewHomeSection =
  | "hero"
  | "overview"
  | "monster_list"
  | "degamon_world"
  | "cta";
export type MonsterFilterType = "element" | "weakness" | "sort";
export type PageName = "home" | "degalog" | "detail";
export type CTAButtonType =
  | "get_info"
  | "explore_monster"
  | "join_whatsapp"
  | "start_create"
  | "start_collect";
export type EngangeMonsterActionName = "like" | "bookmark" | "share";
