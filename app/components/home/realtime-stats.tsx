"use client";

import useCountVisitors from "@/hooks/useCountVisitors";

// Pengikut & pameran belum punya sumber data; nilai ini mengikuti desain Figma.
const FOLLOWERS_COUNT = 248;
const EXHIBITIONS_COUNT = "3x";
const MONSTERS_COUNT = 20;

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="stats-item flex flex-col items-center justify-center text-center">
      <div className="font-pixel-headline text-[38px] md:text-[48px] leading-[44px] md:leading-[60px] tracking-[-0.02em] text-red-500">
        {value}
      </div>
      <div className="mt-[6px] md:mt-0 font-label text-xs md:text-sm leading-4 md:leading-5 uppercase text-neutral-500">
        {label}
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="vertical-bar w-px h-[51px] shrink-0 bg-neutral-200" />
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
    <div className="realtime-stats-section max-w-[1536px] mx-auto flex justify-center px-[16px] py-[12px] lg:py-[24px]">
      <div className="data-overview flex flex-wrap items-center justify-center gap-[clamp(10px,3.8vw,24px)] md:flex-nowrap md:gap-[50px]">
        <StatItem value={totalVisitorsStr} label="Pengunjung" />
        <Divider />
        <StatItem value={EXHIBITIONS_COUNT} label="Mengikuti Pameran" />
        <Divider />
        <StatItem value={`${MONSTERS_COUNT}`} label="Monster" />
        <Divider />
        <StatItem value={`${FOLLOWERS_COUNT}`} label="Pengikut" />
      </div>
    </div>
  );
}
