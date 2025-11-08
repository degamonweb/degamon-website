export default function MonsterDetails() {
  const tableLeft = [
    { attr: "Nama Monster", value: "Lumery" },
    { attr: "Elemen", value: "Listrik, Tumbuhan" },
    { attr: "Kategori", value: "Burung" },
    { attr: "Berat", value: "20kg" },
    { attr: "Tinggi", value: "132cm" },
  ];

  const tableRight = [
    { attr: "Jenis Kelamin", value: "Tidak Diketahui" },
    { attr: "Kelemahan", value: "Api, Air" },
    { attr: "Total Evolusi", value: "3" },
    { attr: "Ilustrator", value: "Nasywa" },
    { attr: "Dirilis pada Versi", value: "1.0" },
  ];

  return (
    <div className="monster-details flex flex-col gap-[20px] p-[20px] rounded-[24px] bg-red-600 text-white mb-[40px]">
      <div className="monster-details-top flex flex-col gap-[20px]">
        <div className="monster-details-top-title font-sans-paragraph font-bold text-2xl leading-8">
          Rincian
        </div>
        <div className="horizontal-bar w-full h-[1px] bg-white"></div>
      </div>
      <div className="monster-details-content flex flex-col gap-[20px]">
        <div className="monster-details-left flex flex-col gap-[20px]">
          {tableLeft.map((row, i) => (
            <div key={i} className="flex gap-[20px]">
              <div className="w-[200px] font-sans-paragraph font-bold text-xs leading-4 text-red-200">
                {row.attr}
              </div>
              <div className="font-sans-paragraph font-medium text-xs leading-4 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
        <div className="monster-details-right flex flex-col gap-[20px]">
          {tableRight.map((row, i) => (
            <div key={i} className="flex gap-[20px]">
              <div className="w-[200px] font-sans-paragraph font-bold text-xs leading-4 text-red-200">
                {row.attr}
              </div>
              <div className="font-sans-paragraph font-medium text-xs leading-4 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
