"use client";

import useCountVisitors from "@/hooks/useCountVisitors";

// Pengikut belum punya sumber data; nilai ini mengikuti desain Figma.
const FOLLOWERS_COUNT = 241;
const ILLUSTRATORS_COUNT = 6;
const MONSTERS_COUNT = 20;

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="stats-item flex flex-col items-center justify-center text-center">
      <div className="font-pixel-headline text-[36px] md:text-[48px] leading-[44px] md:leading-[60px] tracking-[-0.02em] text-red-500">
        {value}
      </div>
      <div className="font-label text-sm leading-5 uppercase text-neutral-500">
        {label}
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="hidden md:block vertical-bar w-px h-[51px] bg-neutral-200" />
  );
}

export default function RealtimeStats() {
  const totalVisitors = useCountVisitors();
  const totalVisitorsStr =
    totalVisitors <= 50
      ? "50+"
      : totalVisitors > 500
        ? "500+"
        : `${totalVisitors}`;

  return (
    <div className="realtime-stats-section max-w-[1536px] mx-auto flex justify-center py-[12px] md:py-[24px]">
      <div className="data-overview grid grid-cols-2 gap-x-[30px] gap-y-[20px] md:flex md:items-center md:gap-[50px]">
        <StatItem value={totalVisitorsStr} label="Pengunjung" />
        <Divider />
        <StatItem value={`${ILLUSTRATORS_COUNT}`} label="Illustrator" />
        <Divider />
        <StatItem value={`${MONSTERS_COUNT}`} label="Monster" />
        <Divider />
        <StatItem value={`${FOLLOWERS_COUNT}`} label="Pengikut" />
      </div>
    </div>
  );
}
