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
    <div className="monster-details flex flex-col gap-[20px] p-[20px] md:p-[40px] rounded-[24px] bg-red-600 text-white mb-[40px] md:mb-[50px]">
      <div className="monster-details-top flex flex-col gap-[20px]">
        <div className="monster-details-top-title font-sans-paragraph font-bold text-2xl leading-8">
          Rincian
        </div>
        <div className="horizontal-bar w-full h-[1px] bg-white"></div>
      </div>
      <div className="monster-details-content flex flex-wrap flex-col md:flex-row md:justify-between gap-[20px]">
        <div className="monster-details-left flex flex-col gap-[20px] lg:gap-[24px] w-full md:w-fit">
          {tableLeft.map((row, i) => (
            <div key={i} className="flex justify-between gap-[20px]">
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-bold text-xs md:text-base leading-4 md:leading-6 text-red-200">
                {row.attr}
              </div>
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
        <div className="monster-details-right flex flex-col gap-[20px] lg:gap-[24px] w-full md:w-fit">
          {tableRight.map((row, i) => (
            <div key={i} className="flex justify-between gap-[20px]">
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-bold text-xs md:text-base leading-4 md:leading-6 text-red-200">
                {row.attr}
              </div>
              <div className="w-[200px] md:w-[150px] lg:w-[200px] font-sans-paragraph font-medium text-xs md:text-base leading-4 md:leading-6 text-white">
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
