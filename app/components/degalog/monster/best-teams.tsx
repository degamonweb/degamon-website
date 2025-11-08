import React from "react";

export default function BestTeams() {
  return (
    <div className="best-teams flex flex-col gap-[20px] p-[40px] rounded-[24px] bg-red-600 text-white mb-[40px]">
      <div className="best-teams-top flex flex-col gap-[20px]">
        <div className="best-teams-top-title font-sans-paragraph font-bold text-2xl leading-8">
          Tim Terbaik
        </div>
        <div className="horizontal-bar w-full h-[1px] bg-white"></div>
      </div>
      <div className="best-teams-content grid grid-cols-2 gap-[20px]">
        <div className="btns flex gap-[10px] font-sans-paragraph font-medium text-xs leading-4">
          <button className="shrink-0 px-[20px] py-[10px] bg-red-400 rounded-[8px] border border-white text-white">
            1 Elemen
          </button>
          <button className="shrink-0 px-[20px] py-[10px] bg-red-400 rounded-[8px] border border-red-300 text-red-100">
            2 Elemen
          </button>
          <button className="shrink-0 px-[20px] py-[10px] bg-red-400 rounded-[8px] border border-red-300 text-red-100">
            3 Elemen
          </button>
        </div>
      </div>
    </div>
  );
}
