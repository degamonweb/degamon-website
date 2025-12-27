export type MonsterElementName =
  | "fire"
  | "ground"
  | "water"
  | "lightning"
  | "colorless"
  | "grass"
  | "darkness"
  | "steel"
  | "psychic";

export type MonsterCard = {
  id: string;
  image: string;
  name: string;
  elements: MonsterElementName[];
  weaknesses?: MonsterElementName[];
  description?: string;
  creator: string;
  illustrator: string;
};
