import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";
import NewsCards from "./news-cards";

export default function News() {
  return (
    <section className="news-section flex flex-col pt-[50px] gap-[50px]">
      {/* Bagian Running Text di Atas */}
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
                  Jangan Lewatkan Berita Penting dari Degamon Official
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Konten Utama */}
      <div className="content-section px-[20px] md:px-[40px]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <NewsCards />
          <div className="view-more-wrapper flex justify-center">
            <button className="view-more-btn px-[18px] py-[10px] rounded-[6px] bg-blue-500 text-white font-sans-paragraph font-medium text-[14px] leading-5">
              Lihat Selengkapnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
