import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";
import DegamonWorldCards from "./degamon-world-cards";

export default function FindDegamonWorld() {
  return (
    <section className="find-degamon-world-section pt-[50px] flex flex-col gap-[50px]">
      {/* Bagian Running Text Merah di Atas */}
      <div className="running-text-section bg-blue-500 text-white overflow-hidden whitespace-nowrap relative py-[20px]">
        <div className="animate-marquee flex items-center gap-[30px]">
          {/* Mengulang konten agar animasi berjalan mulus */}
          {Array(10)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="flex items-center gap-[30px]">
                <StarFourIcon
                  width={26}
                  height={26}
                  weight="fill"
                  className="lg:hidden"
                />
                <StarFourIcon
                  width={32}
                  height={32}
                  weight="fill"
                  className="hidden lg:block"
                />
                <span className="font-sans-paragraph text-[20px] leading-7 font-semibold">
                  Temukan Dunia Degamon: Koleksi, Bertarung, Menang! Login untuk
                  Memulai.
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Konten Utama */}
      <div className="content-section px-[40px]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <DegamonWorldCards />
        </div>
      </div>
    </section>
  );
}
