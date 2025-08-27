import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";
import PopularSeasonIllustrator from "./popular-season-illustrator";
import PopularMonthIllustrator from "./popular-month-illustrators";

export default function PopularIllustrators() {
  return (
    <section className="popular-illustrators-section bg-neutral-50 py-[50px] flex flex-col gap-[50px]">
      {/* Bagian Running Text Merah di Atas */}
      <div className="running-text-section bg-red-500 text-white overflow-hidden whitespace-nowrap relative py-[20px]">
        <div className="animate-marquee flex items-center gap-[30px]">
          {/* Mengulang konten agar animasi berjalan mulus */}
          {Array(10)
            .fill(null)
            .map((_, i) => (
              <div key={i} className="flex items-center gap-[30px]">
                <StarFourIcon width={32} height={32} weight="fill" />
                <span className="font-sans-paragraph text-[20px] leading-7 font-semibold">
                  Ilustrator Terpopuler Saat Ini!
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Konten Utama */}
      <div className="content-section px-[40px]">
        <div className="content-subsection container mx-auto flex flex-col gap-[40px]">
          <PopularSeasonIllustrator />
          <PopularMonthIllustrator />
        </div>
      </div>
    </section>
  );
}
