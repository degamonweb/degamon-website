import prisma from "@/lib/prisma";

export async function GET() {
  const siteStats = await prisma.site_stats.findFirst({ where: { id: 1 } });

  if (!siteStats) {
    console.error("GET /api/total-visitors not found!");
    return Response.json(null);
  }

  return Response.json({
    ...siteStats,
    total_visits: Number(siteStats.total_visits),
  });
}

// Update total visitors count
export async function POST() {
  const updated = await prisma.site_stats.update({
    where: { id: 1 },
    data: { total_visits: { increment: 1 } },
  });
  return Response.json({
    ...updated,
    total_visits: Number(updated.total_visits),
  });
}
