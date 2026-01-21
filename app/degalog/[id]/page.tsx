import { hiddenMonsterNames } from "@/lib/degamonData";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
// import { Metadata } from "next";
import MonsterMain from "@/app/components/degalog/monster/monster-main";
import { BASE_URL } from "@/lib/env";
import {
  getAllMonstersWithDetails,
  getMonsterWithDetails,
} from "@/app/lib/data";

// export const metadata: Metadata = {
//   title: "Detail Monster - Degamon",
//   description: "Halaman Detail Monster Degamon",
// };

// export const metadata: Metadata = {
//   title: "Beranda",
//   description:
//     "Selamat datang di Degamon. Mulai petualanganmu, cari monster favoritmu di Degalog, dan temukan berbagai ilustrasi menarik dari komunitas.",
//   alternates: {
//     canonical: "/",
//   },
// };

type Props = {
  params: Promise<{ id: string }>;
};

// export async function generateMetadata({ params }: Props) {
//   const { id } = await params;
//   const monster = await prisma.monsters.findFirst({
//     where: { number: id },
//     include: {
//       element: true,
//       additionalElement: true,
//       creator: true,
//       illustrator: true,
//     },
//   });

//   return {
//     title: monster?.name,
//     description: monster?.description,
//     alternates: { canonical: `${BASE_URL}/degalog/${id}` },
//     openGraph: {
//       title: monster?.name,
//       images: [
//         {
//           url: BASE_URL + (monster?.artsImage ?? ""),
//           width: 1200,
//           height: 1200,
//           alt: monster?.name ?? "",
//         },
//       ],
//     },
//     keywords: [
//       "degalog",
//       "monster",
//       "pokemon",
//       "tcg",
//       monster?.number,
//       monster?.name,
//       monster?.element.indonesian_name,
//       monster?.additionalElement?.indonesian_name,
//     ],
//     authors: [
//       { name: monster?.creator.name },
//       { name: monster?.illustrator.name },
//     ],
//     creator: monster?.creator.name,
//     publisher: "Degamon",
//     formatDetection: {
//       email: false,
//       address: false,
//       telephone: false,
//     },
//   };
// }

export async function generateStaticParams() {
  const monsters = await getAllMonstersWithDetails();

  return monsters.map((monster) => ({
    slug: monster.slug,
  }));
}

export default async function Page({ params }: Props) {
  // const monster

  // const getMonsterDetail = (id: string): Degamon | undefined => {
  //   const monsterNumber = parseInt(id);
  //   const monster = degamonData.find(
  //     (monster) => monster.number === monsterNumber
  //   );
  //   return monster;
  // };

  const { id } = await params;
  const monsterDetail = await getMonsterWithDetails(id);

  if (!monsterDetail) {
    notFound();
  }

  const isHiddenMonster = hiddenMonsterNames.includes(monsterDetail.name);

  if (isHiddenMonster) {
    notFound();
  }

  const tags = [id, monsterDetail.element.indonesian_name];

  if (monsterDetail.additionalElement) {
    tags.push(monsterDetail.additionalElement.indonesian_name);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: monsterDetail.name,
    description: monsterDetail.description,
    image: BASE_URL + monsterDetail.artsImage,
    author: [
      {
        "@type": "Person",
        name: monsterDetail.creator.name,
      },
      {
        "@type": "Person",
        name: monsterDetail.illustrator.name,
      },
    ],
    keywords: `degalog, monster, pokemon, tcg, ${monsterDetail.number}, ${
      monsterDetail.name
    }, ${monsterDetail.element.indonesian_name}${
      monsterDetail.additionalElement
        ? `, ${monsterDetail.additionalElement.indonesian_name}`
        : ""
    }`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MonsterMain monster={monsterDetail} tags={tags} />
    </>
  );
}
