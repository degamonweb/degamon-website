import prisma from "@/lib/prisma";
import { MonsterCard } from "@/types";
import { MonsterWithDetails } from "../types";
import { cache } from "react";

/* export const monsterCards: MonsterCard[] = [
  {
    id: "033",
    image: "/assets/monster-cards/secret-card-1.png",
    name: "Ashfang",
    elements: ["fire", "darkness"],
    description: "",
    creator: "Titho",
    illustrator: "Titho",
  },
  {
    id: "092",
    image: "/assets/monster-cards/secret-card-2.png",
    name: "Dungkel",
    elements: ["lightning", "darkness"],
    description: "",
    creator: "Alfero",
    illustrator: "Alfero",
  },
  {
    id: "175",
    image: "/assets/monster-cards/secret-card-3.png",
    name: "Lyndragar",
    elements: ["colorless", "psychic"],
    description: "",
    creator: "Dhafa",
    illustrator: "Dhafa",
  },
  {
    id: "109",
    image: "/assets/monster-cards/secret-card-4.png",
    name: "Geburah",
    elements: ["grass"],
    description: "",
    creator: "Sheva Dannendra W",
    illustrator: "Sheva Dannendra W",
  },
  {
    id: "008",
    image: "/assets/monster-cards/008 Abyssaurus.webp",
    name: "Abyssaurus",
    elements: ["darkness", "lightning"],
    description: "",
    creator: "Heris",
    illustrator: "Heris",
  },
  {
    id: "011",
    image: "/assets/monster-cards/011 Aemond.webp",
    name: "Aemond",
    elements: ["colorless", "lightning"],
    description: "",
    creator: "FARIZQI",
    illustrator: "FARIZQI",
  },
  {
    id: "019",
    image: "/assets/monster-cards/019 Aisnix.webp",
    name: "Aisnix",
    elements: ["darkness", "water"],
    description: "",
    creator: "Tika",
    illustrator: "Tika",
  },
  {
    id: "027",
    image: "/assets/monster-cards/027 Aquos.webp",
    name: "Aquos",
    elements: ["water", "lightning"],
    description: "",
    creator: "Kei",
    illustrator: "Kei",
  },
  {
    id: "126",
    image: "/assets/monster-cards/126 Hiraeth.webp",
    name: "Hiraeth",
    elements: ["fire"],
    description: "",
    creator: "Moerby",
    illustrator: "Moerby",
  },
  {
    id: "170",
    image: "/assets/monster-cards/170 Lupearth.webp",
    name: "Lupearth",
    elements: ["ground"],
    description: "",
    creator: "Periwinkle",
    illustrator: "Periwinkle",
  },
  {
    id: "180",
    image: "/assets/monster-cards/180 Metal.webp",
    name: "Metal",
    elements: ["psychic", "steel"],
    description: "",
    creator: "Bower",
    illustrator: "Bower",
  },
  // {
  //   id: "207",
  //   image: "/assets/monster-cards/207 Pavostryke.webp",
  //   name: "Pavostryke",
  //   elements: ["steel"],
  //   description: "",
  //   creator: "RizkyNova",
  //   illustrator: "RizkyNova",
  // },
  {
    id: "222",
    image: "/assets/monster-cards/222 Repphira.webp",
    name: "Repphira",
    elements: ["fire"],
    description: "",
    creator: "APIP",
    illustrator: "APIP",
  },
  {
    id: "224",
    image: "/assets/monster-cards/224 Rogypie.webp",
    name: "Rogypie",
    elements: ["darkness", "grass"],
    description: "",
    creator: "Samuel",
    illustrator: "Samuel",
  },
  {
    id: "234",
    image: "/assets/monster-cards/234 Serpenthorn.webp",
    name: "Serpenthorn",
    elements: ["ground", "lightning"],
    description: "",
    creator: "Naeun",
    illustrator: "Naeun",
  },
  {
    id: "259",
    image: "/assets/monster-cards/259 Terrasteel.webp",
    name: "Terrasteel",
    elements: ["steel"],
    description: "",
    creator: "Rafreza",
    illustrator: "Rafreza",
  },
  {
    id: "270",
    image: "/assets/monster-cards/270 Varoddax.webp",
    name: "Varoddax",
    elements: ["grass", "ground"],
    description: "",
    creator: "Ali",
    illustrator: "Ali",
  },
  {
    id: "280",
    image: "/assets/monster-cards/280 Voltazura.webp",
    name: "Voltazura",
    elements: ["ground", "lightning"],
    description: "",
    creator: "Akmal",
    illustrator: "Akmal",
  },
  {
    id: "286",
    image: "/assets/monster-cards/286 Yoopi.webp",
    name: "Yoopi",
    elements: ["psychic", "water"],
    description: "",
    creator: "Massat",
    illustrator: "Massat",
  },
  {
    id: "283",
    image: "/assets/monster-cards/Woltiez-283.webp",
    name: "Woltiez",
    elements: ["colorless", "steel"],
    description: "",
    creator: "Woltiez",
    illustrator: "Woltiez",
  },
]; */

export const monsterCards: MonsterCard[] = [];

export const getAllMonstersWithDetails = cache(async () => {
  try {
    const monsters = await prisma.monsters.findMany({
      include: {
        element: true,
        additionalElement: true,
        weaknesses: true,
        creator: true,
        illustrator: true,
      },
    });
    return monsters;
  } catch (error) {
    console.error("getAllMonstersWithDetails error:", error);
    return [] as MonsterWithDetails[];
  }
});

export const getMonsterWithDetails = cache(
  async (number: string /* slug: string */) => {
    try {
      const monsterDetail = await prisma.monsters.findFirst({
        where: { number /* slug */ },
        include: {
          element: true,
          additionalElement: true,
          weaknesses: true,
          creator: true,
          illustrator: true,
        },
      });
      return monsterDetail;
    } catch (error) {
      console.error("getAllMonstersWithDetails error:", error);
      return null;
    }
  },
);
