"use client";

import useCountVisitors from "@/hooks/useCountVisitors";

// type RealtimeStatsProps = {
//   totalVisitors: number;
// };

export default function RealtimeStats() {
  const totalVisitors = useCountVisitors();
  console.log("totalVisitors", totalVisitors);
  const totalVisitorsStr =
    totalVisitors <= 50
      ? "50+"
      : totalVisitors > 500
        ? "500+"
        : `${totalVisitors}`;
  console.log("totalVisitorsStr", totalVisitorsStr);
  return (
    <div className="realtime-stats-section max-w-[1536px] mx-auto flex justify-center py-[40px]">
      <div className="data-overview grid md:flex grid-cols-2 md:grid-cols-none md:items-center gap-[26px] md:gap-[40px] lg:gap-[50px]">
        <div className="stats-item flex flex-col col-span-2 md:col-span-1 items-center gap-[2px]">
          <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-8 md:leading-9 text-center text-red-500">
            {totalVisitorsStr}
          </div>
          <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
            Pengunjung
          </div>
        </div>
        <div className="hidden md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
        <div className="stats-item flex flex-col items-center gap-[2px]">
          <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
            6
          </div>
          <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
            Ilustrator
          </div>
        </div>
        <div className="hidden md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
        <div className="stats-item flex flex-col items-center gap-[2px]">
          <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
            20
          </div>
          <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
            Monster
          </div>
        </div>
        <div className="hidden _md:block vertical-bar w-[1px] h-[50px] rounded-full bg-neutral-200"></div>
        <div className="stats-item hidden _flex flex-col items-center gap-[2px]">
          <div className="font-sans-headline font-bold text-[36px] md:text-[42px] lg:text-5xl leading-9 text-center text-red-500">
            0
          </div>
          <div className="font-sans-paragraph font-normal text-xs lg:text-sm leading-4 lg:leading-5 text-center text-neutral-500">
            Koleksi
          </div>
        </div>
      </div>
    </div>
  );
}
