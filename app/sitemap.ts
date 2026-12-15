import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";

// Halaman informasi statis (legal dan catatan rilis).
const infoPages = [
  "/kebijakan-privasi",
  "/syarat-ketentuan",
  "/lisensi-aset",
  "/catatan-rilis",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://degaverse.vercel.app";

  // Ambil data monster untuk sitemap dinamis
  const monsters = await prisma.monsters.findMany({
    select: {
      slug: true,
    },
  });

  const monsterEntries: MetadataRoute.Sitemap = monsters.map((monster) => ({
    url: `${baseUrl}/degalog/${monster.slug}`,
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
    ...infoPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
    ...monsterEntries,
  ];
}
