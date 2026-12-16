import NewsCards from "./news-cards";
import RunningText from "./running-text";

export default function News() {
  return (
    <section className="news-section flex flex-col pt-[50px] gap-[50px]">
      {/* Teks berjalan */}
      <RunningText
        bgColor="red"
        pixel
        text="Pantau Artikel Resmi dari Kami"
        textRepeatCount={6}
      />

      {/* Konten Utama */}
      <div className="content-section px-[20px] md:px-[40px]">
        <div className="content-subsection max-w-[1536px] mx-auto flex flex-col gap-[40px]">
          <NewsCards />
        </div>
      </div>
    </section>
  );
}
