import { StarFourIcon } from "@phosphor-icons/react/dist/ssr";
import NewsCards from "./news-cards";
import RunningText from "./running-text";

export default function News() {
  return (
    <section className="news-section flex flex-col pt-[50px] gap-[50px]">
      {/* Teks berjalan */}
      <RunningText
        bgColor="red"
        text="Jangan Lewatkan Berita Penting dari Degamon Official"
        textRepeatCount={6}
      />

      {/* Konten Utama */}
      <div className="content-section px-[20px] md:px-[40px]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <NewsCards />
          <div className="view-more-wrapper flex justify-center">
            <button className="view-more-btn px-[18px] py-[10px] rounded-[6px] bg-red-500 text-white font-sans-paragraph font-medium text-[14px] leading-5">
              Lihat Selengkapnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
