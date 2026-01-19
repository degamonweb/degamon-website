import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://degaverse.vercel.app";

  // Ambil data monster untuk sitemap dinamis
  const monsters = await prisma.monsters.findMany({
    select: {
      number: true,
    },
  });

  const monsterEntries: MetadataRoute.Sitemap = monsters.map((monster) => ({
    url: `${baseUrl}/degalog/${monster.number}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/degalog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    ...monsterEntries,
  ];
}
