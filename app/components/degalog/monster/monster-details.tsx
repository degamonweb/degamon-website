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
    <div className="monster-details">
      <div className="monster-details-top">
        <div className="">Rincian</div>
        <div className="horizontal-bar"></div>
      </div>
      <div className="monster-details-content">
        <div className="monster-details-left">
          <table className="">
            {tableLeft.map((row, i) => (
              <tr key={i} className="">
                <td className="">{row.attr}</td>
                <td className="">{row.value}</td>
              </tr>
            ))}
          </table>
        </div>
        <div className="monster-details-right">
          <table className="">
            {tableRight.map((row, i) => (
              <tr key={i} className="">
                <td className="">{row.attr}</td>
                <td className="">{row.value}</td>
              </tr>
            ))}
          </table>
        </div>
        <div className="monster-details-right"></div>
      </div>
    </div>
  );
}
