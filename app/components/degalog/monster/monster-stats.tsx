export default function MonsterStats() {
  const stats = [
    { name: "HP", value: 8000, maxValue: 10000 },
    { name: "Kecepatan", value: 600, maxValue: 10000 },
    { name: "Serangan", value: 1200, maxValue: 10000 },
    { name: "Serangan Khusus", value: 600, maxValue: 10000 },
    { name: "Pertahanan", value: 400, maxValue: 10000 },
    { name: "Pertahanan Khusus", value: 260, maxValue: 10000 },
  ];

  return (
    <div className="monster-stats flex flex-col gap-[20px] p-[20px] md:p-[40px] rounded-[24px] bg-red-600 text-white mb-[40px] md:mb-[50px]">
      <div className="monster-stats-top flex flex-col gap-[20px]">
        <div className="monster-stats-top-title font-sans-paragraph font-bold text-2xl leading-8">
          Statistik
        </div>
        <div className="horizontal-bar w-full h-[1px] bg-white"></div>
      </div>
      <div className="monster-stats-content grid grid-cols-2 md:grid-cols-6 gap-[20px]">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="monster-stats-card flex flex-col md:justify-between gap-[30px] p-[10px] md:p-[8px] rounded-[8px] bg-red-400 border border-red-300">
            <div className="monster-stats-text-name font-sans-paragraph font-semibold text-xs leading-4 text-red-100">
              {stat.name}
            </div>
            <div className="monster-stats-text flex flex-col md:justify-between gap-[10px] md:gap-[5px] px-[2px]">
              <div className="monster-stats-text-value font-sans-paragraph font-bold text-xl leading-7">
                {stat.value}
              </div>
              <div className="monster-stats-bar w-full h-[8px] bg-red-200 rounded-full">
                <div className="monster-stats-fluid w-3/4 h-full bg-red-50 rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
